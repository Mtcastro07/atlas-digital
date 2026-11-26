// ferramentas/exportar-direcao.mjs — o caderno da direção de arte, do HTML ao PNG (dpr 2) e ao PDF, para a aprovação do
// condutor antes de qualquer código do site (producao/03-da-identidade-ao-codigo.md, seção 0;
// producao/esteira/04-direcao-de-arte.md, passos 6.1 a 6.4; producao/01-roteiro-da-sessao.md, etapa 4).
//
// O caderno não é código do site: não vai ao ar, não entra em app/ e usa só o CSS e as fontes dele. O direcao/caderno.css
// importa o app/globals.css (o Tailwind, a identidade, a escala e os tokens por função) e passa pelo mesmo
// @tailwindcss/postcss da base antes do Chrome: o @theme só existe compilado (carregado direto, o caderno perde a escala
// e as cores por função; teste de 08.11.2026). Sem dependência nova: o postcss, o @tailwindcss/postcss e o playwright já
// estão no site.
//
// Uso (na raiz do site, com o sandbox desligado: o Chrome):
//   npm run direcao [-- --pasta=direcao] [--saida=material/direcao] [--largura=1440] [--altura=900] [--densidade=2]
//   npm run direcao -- --celular          as telas do celular: 390 × 844, a densidade 3, o caderno-celular.html da pasta
//   npm run direcao -- --caderno=<nome>   outro arquivo da pasta (padrão: caderno.html; com --celular, caderno-celular.html)
//   npm run direcao -- --esbocos [--plano=E|P|C]   a folha de contato dos esboços da divergência livre (desde 10.11.2026;
//     producao/esteira/04-direcao-de-arte.md, passo 4.1): cada direcao/esbocos/esboco-NN.html, uma página solta de
//     1440 × 900, com <meta name="intencao" content="a frase de intenção"> (obrigatória), <meta name="tipo"
//     content="capa|cena"> e, se houver, <meta name="restricao" content="o tipo de capa ou o curinga do lote">, vira
//     <saida>/esbocos/esboco-NN.png (1440 × 900, densidade 1), e a folha, <saida>/esbocos.pdf, quatro por três por
//     página, cada um com o nome, o tipo, a restrição e a intenção. --plano avisa o que falta para o mínimo do plano
//     ([E] 12, [P] 18 e [C] 24 de capa, mais 6 de cena). Não precisa do caderno.css: o esboço é HTML e CSS soltos.
// Cada <section class="tela" data-tela="<nome>"> do caderno vira <saida>/<nome>@<densidade>x.png, do tamanho da tela; o
// caderno inteiro vira <saida>/<caderno>.pdf, uma tela por página (o @page e a .tela do caderno nas mesmas medidas).
// A pasta material/ fica fora do git: o caderno leva as fotos do cliente. Sai com 1 se o caderno não existe, se não tem
// tela, se há duas telas com o mesmo nome ou se uma tela não tem o tamanho da página. Desde 08.11.2026 (antes, a receita
// do 03, que o site criava).
//
// O caderno abre por um servidor local, só em 127.0.0.1, com a raiz do site, e não pelo file://: no file://, o Chrome
// trata cada arquivo como origem própria, e a conferência da escala não lê as folhas (teste de 08.11.2026: "nenhum token
// --text-*", e a conferência aprovava sem conferir). Com --servir=<porta>, o servidor fica de pé depois da exportação,
// para a conferência da escala sobre as telas (Ctrl+C para parar):
//   npm run direcao -- --servir=3620
//   node ferramentas/regua/conferir-escala.mjs --base=http://127.0.0.1:3620/direcao --pagina=/caderno.html
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import tailwind from "@tailwindcss/postcss";
import { chromium } from "playwright";
import postcss from "postcss";

const argumentos = process.argv.slice(2);
const op = (n) => argumentos.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const CELULAR = argumentos.includes("--celular");
const PASTA = path.resolve(op("pasta") ?? "direcao");
const SAIDA = path.resolve(op("saida") ?? "material/direcao");
const CADERNO = op("caderno") ?? (CELULAR ? "caderno-celular.html" : "caderno.html");
const LARGURA = Number(op("largura") ?? (CELULAR ? 390 : 1440));
const ALTURA = Number(op("altura") ?? (CELULAR ? 844 : 900));
const DENSIDADE = Number(op("densidade") ?? (CELULAR ? 3 : 2));
// --esbocos: a folha de contato da divergência livre (producao/esteira/04-direcao-de-arte.md, passo 4.1), e só ela.
if (argumentos.includes("--esbocos")) process.exit(await exportarEsbocos());
const html = path.join(PASTA, CADERNO);
const folha = path.join(PASTA, "caderno.css");
for (const [arquivo, o_que] of [[html, "o caderno"], [folha, "a folha do caderno"]]) {
  if (!existsSync(arquivo)) {
    console.error(`exportar-direcao: ${o_que} não existe (${path.relative(process.cwd(), arquivo)}). A receita: producao/03-da-identidade-ao-codigo.md, seção 0.`);
    process.exit(2);
  }
}

// 0. A escala do caderno é a do site: avisa se app/escala.css não confere com app/escala.ts (o caderno a importa).
if (existsSync("app/escala.ts") && existsSync("ferramentas/gerar-escala.mjs")) {
  try {
    execFileSync(process.execPath, ["--experimental-strip-types", "--no-warnings=ExperimentalWarning", "ferramentas/gerar-escala.mjs", "--conferir"], { stdio: "pipe" });
  } catch {
    console.warn("aviso: app/escala.css não confere com app/escala.ts; o caderno sairia com a escala antiga. Rode `npm run escala` antes.");
  }
}

// 1. O CSS do caderno passa pelo Tailwind, como o do site.
const css = await postcss([tailwind({ base: PASTA })]).process(readFileSync(folha, "utf8"), { from: folha });
writeFileSync(path.join(PASTA, "caderno.compilado.css"), css.css);
mkdirSync(SAIDA, { recursive: true });

// 2. O servidor local: a raiz do site, só para leitura, só nesta máquina.
const RAIZ = process.cwd();
const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".gif": "image/gif", ".woff2": "font/woff2", ".woff": "font/woff", ".mp4": "video/mp4", ".webm": "video/webm" };
const servidor = createServer((pedido, resposta) => {
  const caminho = path.join(RAIZ, decodeURIComponent(new URL(pedido.url, "http://x").pathname));
  if (!caminho.startsWith(RAIZ + path.sep) || !existsSync(caminho) || !statSync(caminho).isFile()) {
    resposta.writeHead(404).end();
    return;
  }
  resposta.writeHead(200, { "content-type": TIPOS[path.extname(caminho).toLowerCase()] ?? "application/octet-stream", "cache-control": "no-store" });
  resposta.end(readFileSync(caminho));
});
const PORTA_FIXA = op("servir") ? Number(op("servir")) : 0;
await new Promise((pronto) => servidor.listen(PORTA_FIXA, "127.0.0.1", pronto));
const ENDERECO = `http://127.0.0.1:${servidor.address().port}/${path.relative(RAIZ, html).split(path.sep).join("/")}`;

// 3. Cada tela vira um PNG na densidade da tela Retina (a nitidez da foto e da letra se julga assim); o caderno, um PDF.
const navegador = await chromium.launch({ channel: "chrome" });
const erros = [];
const gravadas = [];
try {
  const contexto = await navegador.newContext({ viewport: { width: LARGURA, height: ALTURA }, deviceScaleFactor: DENSIDADE, reducedMotion: "reduce" });
  const pagina = await contexto.newPage();
  const falhasDeCarga = [];
  pagina.on("requestfailed", (r) => falhasDeCarga.push(r.url()));
  await pagina.goto(ENDERECO, { waitUntil: "load" });
  await pagina.evaluate(() => document.fonts.ready);
  // A tela se fotografa pela janela, rolada até o alto dela: a foto do elemento (locator.screenshot) saía com uma faixa
  // do fundo da página no pé da segunda tela em diante (teste de 08.11.2026), e o scroll-padding do site a deslocava.
  await pagina.addStyleTag({ content: "html { scroll-padding: 0 !important; scroll-behavior: auto !important; scrollbar-width: none; }" });
  for (const url of falhasDeCarga) erros.push(`o caderno não carregou ${url}`);
  const telas = await pagina.locator("section.tela[data-tela]").all();
  if (!telas.length) erros.push(`nenhuma <section class="tela" data-tela="..."> em ${CADERNO}`);
  const nomes = new Set();
  for (const tela of telas) {
    const nome = await tela.getAttribute("data-tela");
    if (!nome || nomes.has(nome)) {
      erros.push(`a tela "${nome}" ${nome ? "aparece duas vezes" : "não tem nome"}: cada data-tela é um nome só`);
      continue;
    }
    nomes.add(nome);
    const caixa = await tela.boundingBox();
    if (!caixa || Math.round(caixa.width) !== LARGURA || Math.round(caixa.height) !== ALTURA) {
      erros.push(`a tela "${nome}" mede ${caixa ? `${Math.round(caixa.width)} × ${Math.round(caixa.height)}` : "nada"}, e a página, ${LARGURA} × ${ALTURA} (a .tela e o @page do caderno.css)`);
    }
    const arquivo = path.join(SAIDA, `${nome}@${DENSIDADE}x.png`);
    const alto = await tela.evaluate((t) => t.getBoundingClientRect().top + scrollY);
    const rolou = await pagina.evaluate((y) => (scrollTo(0, y), scrollY), alto);
    await pagina.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    if (Math.abs(rolou - alto) > 0.5) await tela.screenshot({ path: arquivo }); // a última tela de um caderno curto
    else await pagina.screenshot({ path: arquivo });
    gravadas.push(arquivo);
  }
  const pdf = path.join(SAIDA, CADERNO.replace(/\.html?$/, ".pdf"));
  await pagina.pdf({ path: pdf, printBackground: true, preferCSSPageSize: true });
  const paginasDoPdf = (readFileSync(pdf, "latin1").match(/\/Type\s*\/Page\b/g) ?? []).length;
  if (telas.length && paginasDoPdf !== telas.length) erros.push(`o PDF saiu com ${paginasDoPdf} página(s) para ${telas.length} tela(s): confira o break-after e o @page do caderno.css`);
  console.log(`${gravadas.length} tela(s) em PNG a ${LARGURA} × ${ALTURA}, densidade ${DENSIDADE} (${LARGURA * DENSIDADE} × ${ALTURA * DENSIDADE} px), e ${path.relative(process.cwd(), pdf)} com ${paginasDoPdf} página(s), em ${path.relative(process.cwd(), SAIDA)}/`);
} finally {
  await navegador.close();
}
for (const e of erros) console.log(`  FALHA  ${e}`);
if (PORTA_FIXA && !erros.length) {
  const pasta = path.relative(RAIZ, PASTA).split(path.sep).join("/");
  console.log(`\nO caderno continua servido em ${ENDERECO} (Ctrl+C para parar). A escala sobre as telas:\n  node ferramentas/regua/conferir-escala.mjs --base=http://127.0.0.1:${PORTA_FIXA}/${pasta} --pagina=/${CADERNO}`);
} else {
  servidor.close();
  process.exit(erros.length ? 1 : 0);
}

/** A folha de contato dos esboços (passo 4.1): os PNG de cada esboço e o PDF, quatro por três por página. Devolve o
 *  código de saída: 1 se falta esboço, intenção ou se um esboço não abre. */
async function exportarEsbocos() {
  const pasta = path.resolve(op("pasta") ?? path.join("direcao", "esbocos"));
  const saida = path.resolve(op("saida") ?? path.join("material", "direcao"));
  const pastaDosPng = path.join(saida, "esbocos");
  const MINIMO = { E: 12, P: 18, C: 24 };
  const plano = (op("plano") ?? "").toUpperCase();
  if (!existsSync(pasta)) {
    console.error(`exportar-direcao: a pasta dos esboços não existe (${path.relative(process.cwd(), pasta) || pasta}). O passo: producao/esteira/04-direcao-de-arte.md, passo 4.1.`);
    return 2;
  }
  const arquivos = readdirSync(pasta)
    .filter((f) => /^esboco-\d+\.html?$/i.test(f))
    .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));
  if (!arquivos.length) {
    console.error(`exportar-direcao: nenhum esboco-NN.html em ${path.relative(process.cwd(), pasta)}.`);
    return 1;
  }
  mkdirSync(pastaDosPng, { recursive: true });
  // O servidor local, com a raiz do site: o esboço chama a foto real pelo caminho dela (material/fotos/...).
  const raiz = process.cwd();
  const servidorDosEsbocos = createServer((pedido, resposta) => {
    const caminho = path.join(raiz, decodeURIComponent(new URL(pedido.url, "http://x").pathname));
    if (!caminho.startsWith(raiz + path.sep) || !existsSync(caminho) || !statSync(caminho).isFile()) {
      resposta.writeHead(404).end();
      return;
    }
    const tipos = { ".html": "text/html; charset=utf-8", ".htm": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2" };
    resposta.writeHead(200, { "content-type": tipos[path.extname(caminho).toLowerCase()] ?? "application/octet-stream", "cache-control": "no-store" });
    resposta.end(readFileSync(caminho));
  });
  await new Promise((pronto) => servidorDosEsbocos.listen(0, "127.0.0.1", pronto));
  const porta = servidorDosEsbocos.address().port;
  const problemas = [];
  const esbocos = [];
  const navegador = await chromium.launch({ channel: "chrome" });
  try {
    const contexto = await navegador.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
    const pagina = await contexto.newPage();
    for (const arquivo of arquivos) {
      const relativo = path.relative(raiz, path.join(pasta, arquivo)).split(path.sep).join("/");
      if (relativo.startsWith("..")) {
        problemas.push(`${arquivo}: a pasta dos esboços fica dentro do site (a raiz do servidor)`);
        continue;
      }
      const falhas = [];
      const ouvinte = (r) => falhas.push(r.url());
      pagina.on("requestfailed", ouvinte);
      const r = await pagina.goto(`http://127.0.0.1:${porta}/${relativo}`, { waitUntil: "load" });
      await pagina.evaluate(() => document.fonts.ready);
      pagina.off("requestfailed", ouvinte);
      if (!r || !r.ok()) problemas.push(`${arquivo}: não abriu`);
      for (const u of falhas) problemas.push(`${arquivo}: não carregou ${u}`);
      const meta = await pagina.evaluate(() => {
        const ler = (n) => document.querySelector(`meta[name="${n}"]`)?.getAttribute("content")?.trim() ?? "";
        return { intencao: ler("intencao"), tipo: ler("tipo").toLowerCase(), restricao: ler("restricao") };
      });
      if (!meta.intencao) problemas.push(`${arquivo}: sem a frase de intenção (<meta name="intencao" content="...">)`);
      if (meta.tipo && !["capa", "cena"].includes(meta.tipo)) problemas.push(`${arquivo}: o tipo "${meta.tipo}" não é capa nem cena`);
      const png = path.join(pastaDosPng, arquivo.replace(/\.html?$/i, ".png"));
      await pagina.screenshot({ path: png });
      esbocos.push({ arquivo, png, ...meta, tipo: meta.tipo || "capa" });
    }

    // A folha: 4 × 3 por página de 1440 × 900, com a legenda de cada esboço.
    const escapar = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
    const porPagina = 12;
    const paginas = [];
    for (let i = 0; i < esbocos.length; i += porPagina) paginas.push(esbocos.slice(i, i + porPagina));
    const celula = (e) =>
      `<figure><img src="data:image/png;base64,${readFileSync(e.png).toString("base64")}" alt=""><figcaption><b>${escapar(e.arquivo.replace(/\.html?$/i, ""))}</b> · ${escapar(e.tipo)}${e.restricao ? ` · ${escapar(e.restricao)}` : ""}<br>${escapar(e.intencao || "SEM INTENÇÃO")}</figcaption></figure>`;
    const folha = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>
      @page { size: 1440px 900px; margin: 0; }
      * { box-sizing: border-box; margin: 0; }
      body { font: 13px/1.35 system-ui, sans-serif; color: #1a1a1a; background: #fff; }
      section { width: 1440px; height: 900px; padding: 32px 40px; display: flex; flex-direction: column; gap: 16px; break-after: page; overflow: hidden; }
      section:last-child { break-after: auto; }
      h1 { font-size: 16px; font-weight: 600; }
      .grade { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px 24px; }
      figure { display: flex; flex-direction: column; gap: 6px; }
      img { width: 100%; aspect-ratio: 1440 / 900; object-fit: cover; border: 1px solid #ccc; display: block; }
      figcaption { height: 36px; overflow: hidden; }
    </style>${paginas
      .map(
        (p, n) =>
          `<section><h1>Os esboços da divergência livre · folha ${n + 1} de ${paginas.length} · ${esbocos.length} esboço(s) (passo 4.1)</h1><div class="grade">${p.map(celula).join("")}</div></section>`,
      )
      .join("")}</html>`;
    const pdf = path.join(saida, "esbocos.pdf");
    const aba = await contexto.newPage();
    await aba.setContent(folha, { waitUntil: "load" });
    await aba.pdf({ path: pdf, printBackground: true, preferCSSPageSize: true });
    const paginasDoPdf = (readFileSync(pdf, "latin1").match(/\/Type\s*\/Page\b/g) ?? []).length;
    if (paginasDoPdf !== paginas.length) problemas.push(`a folha saiu com ${paginasDoPdf} página(s) para ${paginas.length} esperada(s)`);
    const capas = esbocos.filter((e) => e.tipo === "capa").length;
    const cenas = esbocos.length - capas;
    console.log(`${esbocos.length} esboço(s) (${capas} de capa, ${cenas} de cena) em ${path.relative(raiz, pastaDosPng)}/, e a folha de contato em ${path.relative(raiz, pdf)}, com ${paginasDoPdf} página(s).`);
    if (MINIMO[plano]) {
      if (capas < MINIMO[plano]) console.log(`  aviso: o [${plano}] pede ${MINIMO[plano]} esboços de capa; há ${capas}.`);
      if (cenas < 6) console.log(`  aviso: todo plano pede 6 esboços de cena-chave; há ${cenas}.`);
    }
  } finally {
    await navegador.close();
    servidorDosEsbocos.close();
  }
  for (const p of problemas) console.log(`  FALHA  ${p}`);
  return problemas.length ? 1 : 0;
}
