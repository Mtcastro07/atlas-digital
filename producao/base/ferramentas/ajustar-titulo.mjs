// ferramentas/ajustar-titulo.mjs — a razão do título que enche a largura do contêiner (o papel display-ajuste:
// producao/esteira/05-tipografia.md, seção 6.0; a correção T14 de producao/estudos/2026-11-10-limitantes-de-design/).
// Desde 10.11.2026, com o Playwright da régua (o Chrome instalado), sem dependência nova.
//
// Abre o build servido no Chrome, mede cada linha marcada [data-papel="display-ajuste"] a 100 px na fonte da marca (a
// família, o peso, o estilo, a variação, o espaçamento em em e a caixa do próprio elemento) e calcula a razão que faz a
// linha encher o contêiner: font-size = --ajuste × 100cqi, com --ajuste = 100 ÷ a largura da linha a 100 px. A razão se
// arredonda para baixo, em quatro casas (a linha nunca passa do contêiner): sai da medida da fonte carregada, e não do olho.
//
// Uso, da raiz do site, com o build servido (nunca o next dev):
//   node ferramentas/ajustar-titulo.mjs --base=http://localhost:3100 --pagina=/ [--seletor='[data-papel="display-ajuste"]']
//     [--gravar] (grava lib/ajustes-do-titulo.ts, que o componente importa: style={{ "--ajuste": ajuste["Livre de"] }})
// Sai com 1 se a página não tiver nenhuma linha marcada.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const BASE = (opcao("base") ?? "http://localhost:3100").replace(/\/$/, "");
const PAGINAS = argumentos.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
const SELETOR = opcao("seletor") ?? '[data-papel="display-ajuste"]';
const GRAVAR = argumentos.includes("--gravar");
const ARQUIVO = path.resolve(opcao("arquivo") ?? "lib/ajustes-do-titulo.ts");
if (!PAGINAS.length) PAGINAS.push("/");

function medir(seletor) {
  const linhas = [];
  for (const el of document.querySelectorAll(seletor)) {
    const cs = getComputedStyle(el);
    const tamanho = parseFloat(cs.fontSize);
    const espaco = cs.letterSpacing === "normal" ? 0 : parseFloat(cs.letterSpacing) / tamanho; // em
    const sonda = document.createElement("span");
    sonda.textContent = el.textContent.replace(/\s+/g, " ").trim();
    Object.assign(sonda.style, {
      position: "absolute", left: "-99999px", top: "0", whiteSpace: "nowrap", display: "inline-block",
      fontFamily: cs.fontFamily, fontWeight: cs.fontWeight, fontStyle: cs.fontStyle, fontStretch: cs.fontStretch,
      fontVariationSettings: cs.fontVariationSettings, fontFeatureSettings: cs.fontFeatureSettings,
      fontKerning: cs.fontKerning, textTransform: cs.textTransform, letterSpacing: `${espaco}em`, fontSize: "100px",
    });
    document.body.append(sonda);
    const largura = sonda.getBoundingClientRect().width;
    sonda.remove();
    let caixa = el.parentElement;
    while (caixa && getComputedStyle(caixa).containerType === "normal") caixa = caixa.parentElement;
    linhas.push({ texto: sonda.textContent, larguraA100: +largura.toFixed(2), razao: Math.floor((100 / largura) * 1e4) / 1e4, temContener: !!caixa, atual: cs.getPropertyValue("--ajuste").trim() || null });
  }
  return linhas;
}

const navegador = await chromium.launch({ channel: "chrome" });
const resultado = [];
try {
  const pagina = await navegador.newPage({ viewport: { width: 1440, height: 900 } });
  for (const caminho of PAGINAS) {
    await pagina.goto(BASE + caminho, { waitUntil: "load" });
    await pagina.evaluate(() => document.fonts.ready);
    for (const l of await pagina.evaluate(medir, SELETOR)) resultado.push({ pagina: caminho, ...l });
  }
} finally {
  await navegador.close();
}
if (!resultado.length) {
  console.error(`Nenhuma linha ${SELETOR} em ${PAGINAS.join(", ")}.`);
  process.exit(1);
}
for (const l of resultado) {
  console.log(`${l.pagina} · "${l.texto}": ${l.larguraA100} px a 100 px → --ajuste: ${l.razao}${l.atual ? ` (hoje ${l.atual})` : ""}${l.temContener ? "" : " — AVISO: sem o contêiner (container-type: inline-size) acima"}`);
}
if (GRAVAR) {
  const hoje = new Date().toLocaleDateString("pt-BR");
  let antes = {};
  try {
    const texto = await readFile(ARQUIVO, "utf8");
    antes = JSON.parse(texto.slice(texto.indexOf("{"), texto.lastIndexOf("}") + 1));
  } catch {
    // o arquivo ainda não existe
  }
  for (const l of resultado) antes[l.texto] = l.razao;
  const corpo = JSON.stringify(Object.fromEntries(Object.entries(antes).sort()), null, 2);
  await mkdir(path.dirname(ARQUIVO), { recursive: true });
  await writeFile(
    ARQUIVO,
    `// ${path.relative(process.cwd(), ARQUIVO)} — GERADO por ferramentas/ajustar-titulo.mjs em ${hoje} (${PAGINAS.join(", ")}), na fonte\n` +
      `// carregada do build: a razão de cada linha do display-ajuste (05-tipografia.md, seção 6.0). Não edite à mão: meça de novo.\n` +
      `export const ajuste: Record<string, number> = ${corpo};\n`,
  );
  console.log(`Gravado em ${path.relative(process.cwd(), ARQUIVO)}.`);
}
