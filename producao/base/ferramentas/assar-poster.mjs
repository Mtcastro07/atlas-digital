// ferramentas/assar-poster.mjs — o pôster assado da cena (producao/esteira/09-movimento.md, seção 7, condição 4, e seção
// 15.5, item 4): a reserva da cena WebGL, do Rive ou do motor próprio, tirada da própria cena, e não um segundo desenho.
// Desde 10.11.2026. Usa o Playwright da régua (com o Chrome instalado) e o sharp da base; nenhuma dependência nova.
//
// Uso (com o site compilado e servido; nunca o next dev):
//   node ferramentas/assar-poster.mjs --base=http://localhost:3100 --pagina=/ --seletor='[data-cena="capa"]' --nome=capa \
//     --arquivos=components/cenas/capa.tsx,public/modelos/capa.glb [--larguras=1440,390] [--alfa] [--sem-sinal] [--espera=20000]
//
// O que faz:
// 1. Abre a página a cada largura: na mesa (1024 px ou mais), a 900 px de altura e densidade 2; no celular, a 844 px, densidade
//    3, com toque. Sempre com prefers-reduced-motion: reduce: pela regra de 09-movimento.md, seção 15.5, item 5, a cena
//    desenha uma renderização só, na pose final. O pôster é, por construção, a versão reduzida: uma peça só para as duas
//    funções (a reserva e o reduzido).
// 2. Espera o sinal data-cena-pronta no elemento, que a ilha da cena põe dois quadros depois de o canvas ficar pronto, com
//    as fontes carregadas (producao/tecnicas/components/ilhas/cena-3d.tsx). --sem-sinal: a peça sem a ilha (o motor
//    próprio); espera a rede parar e mais 1 s.
// 3. Fotografa o elemento (com --alfa, sem o fundo, para o canvas transparente; a reserva antiga, a <picture> ou a <img> filha
//    direta, sai da foto) e grava public/cenas/<nome>-<mesa|celular>-<px>.avif e .webp, nas larguras × 1 e × 2 na mesa e × 2 e × 3 no
//    celular, pelo mesmo preparo das fotos (o Lanczos 3, a nitidez leve, o sRGB, sem metadados; AVIF 62 em 4:4:4 e WebP 88,
//    os padrões do preparar-fotos sem o SSIMULACRA 2).
// 4. Grava conteudo/cenas/<nome>.json com as dimensões, as imagens e o resumo (SHA-256) de cada arquivo de --arquivos (os
//    arquivos da cena), e imprime a <picture> com width e height em cada <source>, para o HTML do servidor.
// 5. O teste testes/poster.test.ts falha quando um arquivo da cena mudou e o pôster não foi assado de novo.
// A captura sem janela desenha o WebGL pelo ANGLE ou pelo SwiftShader, e pode diferir da GPU [I]: confira o pôster ao lado da
// captura da cena viva, a densidade 2 (o fotografar.mjs). Sai com 1 se o elemento não aparece ou o sinal não chega.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import sharp from "sharp";

const args = process.argv.slice(2);
const opcao = (nome, padrao) => args.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3) ?? padrao;
const BASE = opcao("base", "http://localhost:3100").replace(/\/$/, "");
const PAGINA = opcao("pagina", "/");
const SELETOR = opcao("seletor");
const NOME = opcao("nome");
const LARGURAS = opcao("larguras", "1440,390").split(",").map(Number);
const ARQUIVOS = (opcao("arquivos", "") ?? "").split(",").filter(Boolean);
const ESPERA = Number(opcao("espera", 20000));
const ALFA = args.includes("--alfa");
const SEM_SINAL = args.includes("--sem-sinal");

if (!SELETOR || !NOME || !/^[a-z0-9-]+$/.test(NOME) || LARGURAS.some((l) => !(l >= 320))) {
  console.error("Uso: node ferramentas/assar-poster.mjs --seletor='[data-cena=\"capa\"]' --nome=capa [--base=…] [--pagina=/] [--larguras=1440,390] [--arquivos=a,b] [--alfa] [--sem-sinal]\n(o nome em minúsculas, algarismos e hífen; as larguras a partir de 320 px)");
  process.exit(2);
}
for (const a of ARQUIVOS) if (!existsSync(a)) (console.error(`assar-poster: o arquivo da cena não existe: ${a}`), process.exit(2));
if (!ARQUIVOS.length) console.warn("aviso: sem --arquivos, o teste do pôster não acusa a cena mudada (passe os arquivos da cena)");

const resumo = (arquivo) => createHash("sha256").update(readFileSync(arquivo)).digest("hex");
const PASTA = path.join("public", "cenas");
mkdirSync(PASTA, { recursive: true });
mkdirSync(path.join("conteudo", "cenas"), { recursive: true });

const navegador = await chromium.launch({ channel: "chrome" });
const imagens = [];
const caixas = {};
try {
  for (const largura of LARGURAS) {
    const mesa = largura >= 1024;
    const densidade = mesa ? 2 : 3;
    const contexto = await navegador.newContext({
      viewport: { width: largura, height: mesa ? 900 : 844 },
      deviceScaleFactor: densidade,
      isMobile: !mesa,
      hasTouch: !mesa,
      reducedMotion: "reduce",
    });
    const pagina = await contexto.newPage();
    await pagina.goto(`${BASE}${PAGINA}`, { waitUntil: "load" });
    const alvo = pagina.locator(SELETOR).first();
    await alvo.waitFor({ state: "visible", timeout: ESPERA });
    await alvo.scrollIntoViewIfNeeded();
    if (SEM_SINAL) {
      await pagina.waitForLoadState("networkidle");
      await pagina.waitForTimeout(1000);
    } else {
      await pagina
        .waitForFunction((s) => document.querySelector(s)?.hasAttribute("data-cena-pronta"), SELETOR, { timeout: ESPERA })
        .catch(() => {
          throw new Error(`assar-poster: o sinal data-cena-pronta não chegou em ${ESPERA} ms a ${largura} px (a ilha da cena o põe: producao/tecnicas/components/ilhas/cena-3d.tsx; sem a ilha, --sem-sinal)`);
        });
    }
    if (ALFA) await pagina.addStyleTag({ content: `${SELETOR} > picture, ${SELETOR} > img { visibility: hidden !important; }` });
    const caixa = await alvo.boundingBox();
    if (!caixa || caixa.width < 1 || caixa.height < 1) throw new Error(`assar-poster: o elemento ${SELETOR} sem tamanho a ${largura} px`);
    const css = { w: Math.round(caixa.width), h: Math.round(caixa.height) };
    caixas[mesa ? "mesa" : "celular"] = css;
    const foto = await alvo.screenshot({ omitBackground: ALFA, animations: "disabled", type: "png" });
    const { width: pxFoto } = await sharp(foto).metadata();
    for (const d of mesa ? [1, 2] : [2, 3]) {
      const w = Math.min(pxFoto ?? css.w * densidade, Math.round(css.w * d));
      const h = Math.round((w / css.w) * css.h);
      const preparar = () => sharp(foto).resize({ width: w, kernel: "lanczos3", withoutEnlargement: true }).sharpen({ sigma: 0.5 }).toColourspace("srgb");
      const arquivo = `${NOME}-${mesa ? "mesa" : "celular"}-${w}`; // o recorte do celular e o da mesa podem diferir
      const nomeBase = path.join(PASTA, arquivo);
      await preparar().avif({ quality: 62, effort: 6, chromaSubsampling: "4:4:4" }).toFile(`${nomeBase}.avif`);
      await preparar().webp({ quality: 88, effort: 6, smartSubsample: true }).toFile(`${nomeBase}.webp`);
      imagens.push({ onde: mesa ? "mesa" : "celular", largura, densidade: d, w, h, avif: `/cenas/${arquivo}.avif`, webp: `/cenas/${arquivo}.webp` });
      console.log(`  ${mesa ? "mesa   " : "celular"} ${largura} px, × ${d}: ${w} × ${h} px → ${nomeBase}.avif e .webp`);
    }
    await contexto.close();
  }
} catch (e) {
  await navegador.close();
  console.error(String(e.message ?? e).split("\n")[0]);
  process.exit(1);
}
await navegador.close();

const registro = {
  nome: NOME,
  pagina: PAGINA,
  seletor: SELETOR,
  assadoEm: new Date().toISOString().slice(0, 10),
  caixas,
  imagens,
  arquivos: Object.fromEntries(ARQUIVOS.map((a) => [a, resumo(a)])),
};
writeFileSync(path.join("conteudo", "cenas", `${NOME}.json`), `${JSON.stringify(registro, null, 2)}\n`);

// A <picture> para o HTML do servidor: o celular antes da mesa, o AVIF antes do WebP, o width e o height em cada <source>.
const srcset = (onde, tipo) => imagens.filter((i) => i.onde === onde).map((i) => `${i[tipo]} ${i.w}w`).join(", ");
const linhas = ["<picture>"];
for (const onde of ["celular", "mesa"]) {
  const c = caixas[onde];
  if (!c) continue;
  const media = onde === "celular" && caixas.mesa ? ' media="(width < 64rem)"' : "";
  for (const tipo of ["avif", "webp"]) linhas.push(`  <source${media} type="image/${tipo}" srcSet="${srcset(onde, tipo)}" sizes="${c.w}px" width={${c.w}} height={${c.h}} />`);
}
const fallback = imagens.find((i) => i.onde === (caixas.mesa ? "mesa" : "celular"));
const c = caixas.mesa ?? caixas.celular;
linhas.push(`  <img src="${fallback.webp}" width={${c.w}} height={${c.h}} alt="" decoding="async" className="block h-auto w-full" />`, "</picture>");
console.log(`\nconteudo/cenas/${NOME}.json gravado (${ARQUIVOS.length} arquivo(s) da cena com o resumo). A <picture> da reserva:\n`);
console.log(linhas.join("\n"));
console.log('\nNa primeira tela, o pôster é o LCP: fetchPriority="high" na <img> e nenhum loading="lazy". O alt fica vazio: o canvas é decorativo, e o que a cena diz está no HTML (09-movimento.md, seção 7, condição 4).');
