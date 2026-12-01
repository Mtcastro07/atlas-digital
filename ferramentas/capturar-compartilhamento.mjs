// Gera a imagem de compartilhamento do site (public/compartilhar.jpg,
// 1200 × 630): o cartão que aparece quando um endereço do Atlas é colado
// no WhatsApp, no LinkedIn ou numa conversa. Desenhado em HTML, com as
// fontes do site (app/fontes/) e o letreiro da marca (public/marca.svg),
// e fotografado pelo Chrome do sistema, pelo Playwright, em JPEG (desde 01.12.2026: o PNG que o Chrome sem janela gravava
// tinha 356 KB, e os cartões das páginas, já em JPEG, 40 a 53 KB).
//
// Uso (dentro de web/):
//   node ferramentas/capturar-compartilhamento.mjs
//
// Com --paginas[=<base>] (desde a parte AH, 25.11.2026): o cartão de cada página interna, em public/compartilhar/<id>.jpg,
// com o texto lido do build servido (o padrão, http://localhost:3100). Desde a decisão 55 (28.11.2026), um cartão composto
// no creme (a marca, o rótulo, o título, a primeira frase do lide e o endereço); até ali, a foto da abertura (decisões 28
// e 30). O início fica com o cartão da marca, abaixo. Usa o Playwright. Com --so=<id>, só a página desse id.

import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const raiz = path.resolve(import.meta.dirname, "..");

const fonte = (arquivo) => `url("file://${path.join(raiz, "app", "fontes", arquivo)}") format("woff2")`;
const marca = await readFile(path.join(raiz, "public", "marca.svg"), "utf8");
const letreiro = marca.slice(marca.indexOf('<g id="letreiro"'), marca.lastIndexOf("</svg>"));
const globo = `<defs><clipPath id="r"><circle cx="163" cy="24" r="24"/></clipPath></defs><g clip-path="url(#r)" fill="none" stroke="#c99a5b" stroke-width="4.5"><circle cx="163" cy="24" r="21.75"/><ellipse cx="163" cy="24" rx="9.75" ry="21.75"/><line x1="142.58" y1="16.5" x2="183.42" y2="16.5"/><line x1="142.58" y1="31.5" x2="183.42" y2="31.5"/></g>`;
// No cartão das páginas, montado em about:blank, as fontes vão embutidas (o file:// não carrega ali).
const fonteEmbutida = async (arquivo) => `url(data:font/woff2;base64,${(await readFile(path.join(raiz, "app", "fontes", arquivo))).toString("base64")}) format("woff2")`;
const escapar = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const opcaoPaginas = process.argv.find((a) => a.startsWith("--paginas"));
if (opcaoPaginas) {
  const base = opcaoPaginas.split("=")[1] ?? "http://localhost:3100";
  const { chromium } = await import("playwright");
  // As páginas internas e os caminhos, lidos de conteudo/site.ts (o mesmo `id` que lib/metadados.ts usa no nome do arquivo).
  const fonteDoSite = await readFile(path.join(raiz, "conteudo", "site.ts"), "utf8");
  const so = process.argv.find((a) => a.startsWith("--so="))?.slice(5);
  const paginas = [...fonteDoSite.matchAll(/^ {4}id: "([a-z-]+)",\n {4}caminho: "(\/[a-z-]+)",/gm)].map(([, id, caminho]) => ({ id, caminho }));
  console.assert(paginas.length >= 6, `só ${paginas.length} páginas internas lidas de conteudo/site.ts`);
  const pasta = path.join(raiz, "public", "compartilhar");
  await mkdir(pasta, { recursive: true });
  const navegador = await chromium.launch({ channel: "chrome" });
  const aba = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  for (const { id, caminho } of paginas.filter((p) => !so || p.id === so)) {
    // Desde a decisão 55 (28.11.2026; o T3 da rodada 5, com o esboço de O trabalho): um cartão composto, como o do início,
    // no creme das aberturas: a marca, o rótulo e o título da página, a primeira frase do lide e o endereço. O texto vem
    // da página servida (o rótulo, o h1 com as quebras dele e o lide); até ali, a foto da abertura (a parte AH).
    await aba.goto(base + caminho, { waitUntil: "networkidle" });
    const t = await aba.evaluate(() => {
      // /acessibilidade não tem a abertura (conteudo/site.ts): o h1 e o primeiro parágrafo depois dele, sem o rótulo.
      const ab = document.querySelector('[data-ancora="abertura"]') ?? document.querySelector("main");
      const texto = (sel) => ab?.querySelector(sel)?.innerText.trim() ?? "";
      return { rotulo: texto('[data-ancora="rotulo"]'), titulo: texto("h1"), lide: texto('[data-ancora="lide"]') || texto("h1 ~ p") };
    });
    console.assert(t.titulo && t.lide, `${caminho}: faltou o título ou o lide`);
    t.rotulo = t.rotulo.replace(/^\d+\s*\/\s*\d+\s*/, ""); // sem o "01 / 06" do percurso
    const frase = t.lide.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? t.lide;
    const titulo = t.titulo.split(/\n+/).map((l) => escapar(l.trim())).filter(Boolean).join("<br>");
    const cartao = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face { font-family: "Titulo"; src: ${await fonteEmbutida("archivo-black.woff2")}; font-weight: 400; }
@font-face { font-family: "Texto"; src: ${await fonteEmbutida("inter-variavel.woff2")}; font-weight: 400 700; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; background: #f5f3f0; color: #0f2a47; }
.quadro { position: absolute; inset: 0; padding: 64px 72px 56px; display: flex; flex-direction: column; }
.marca { height: 60px; width: 155px; color: #0f2a47; overflow: visible; }
.rotulo { margin-top: auto; font: 600 20px/1 "Texto"; color: #8a5a24; }
h1 { margin-top: 18px; font-family: "Titulo"; font-weight: 400; font-size: 72px; line-height: 1.02; letter-spacing: -.03em; max-width: 1000px; }
p { margin-top: 20px; font: 400 26px/1.3 "Texto"; color: #4b5f75; max-width: 30ch; }
.pe { margin-top: 44px; font: 600 20px/1 "Texto"; color: #8a5a24; display: flex; gap: 28px; }
.pe span + span { color: #4b5f75; font-weight: 400; }
</style></head><body><div class="quadro">
  <svg class="marca" viewBox="0 0 426 166">${letreiro}${globo}</svg>
  <div class="rotulo">${escapar(t.rotulo) || "&nbsp;"}</div>
  <h1>${titulo}</h1>
  <p>${escapar(frase)}</p>
  <div class="pe"><span>agenciaatlasdigital.com</span><span>Niterói</span></div>
</div></body></html>`;
    // Em about:blank, fora da política de segurança do site (que só aceita as fontes do próprio endereço).
    const pagina = aba;
    await pagina.goto("about:blank");
    await pagina.setContent(cartao, { waitUntil: "load" });
    await pagina.evaluate(() => document.fonts.ready);
    const fontes = await pagina.evaluate(() => ["Titulo", "Texto"].every((f) => document.fonts.check(`20px "${f}"`)));
    console.assert(fontes, `${caminho}: as fontes do cartão não carregaram`);
    // O título não pode passar do quadro: o pé fica dentro dos 630 px.
    const cabe = await pagina.evaluate(() => document.querySelector(".pe").getBoundingClientRect().bottom <= 630 - 40);
    console.assert(cabe, `${caminho}: o cartão não coube (o título longo demais)`);
    const saida = path.join(pasta, `${id}.jpg`);
    await pagina.screenshot({ path: saida, type: "jpeg", quality: 88 });
    console.log(`${caminho} → ${path.relative(raiz, saida)}`);
  }
  await navegador.close();
  process.exit(0);
}

// O globo da capa (public/capa/globo-24.svg, o gravado do quadro 24), à direita, inteiro: sem a máscara que, na capa, o
// apaga atrás do título (desde a parte N, 24.11.2026; até ali, o globo de traço de bronze, que a capa já não usa).
const globoDaCapa = (await readFile(path.join(raiz, "public", "capa", "globo-24.svg"), "utf8")).replaceAll(' mask="url(#a1-texto)"', "");
console.assert(!globoDaCapa.includes('mask="url(#a1-texto)"'), "a máscara do título ficou no globo");

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>
@font-face { font-family: "Titulo"; src: ${fonte("archivo-black.woff2")}; font-weight: 400; }
@font-face { font-family: "Sub"; src: ${fonte("archivo-variavel.woff2")}; font-weight: 300 500; }
@font-face { font-family: "Texto"; src: ${fonte("inter-variavel.woff2")}; font-weight: 400 700; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; overflow: hidden; color: #f5f3f0;
  background: radial-gradient(60% 80% at 92% 105%, rgb(201 154 91 / .28), transparent 60%),
              radial-gradient(70% 70% at -10% -20%, rgb(255 255 255 / .07), transparent 60%), #0f2a47; }
.quadro { position: absolute; inset: 0; padding: 64px 72px; display: flex; flex-direction: column; justify-content: space-between; }
.marca { height: 66px; width: 170px; align-self: flex-start; color: #f5f3f0; overflow: visible; }
h1 { font-family: "Titulo"; font-weight: 400; font-size: 80px; line-height: .96; letter-spacing: -.035em; }
p { font-family: "Sub"; font-weight: 300; font-size: 33px; letter-spacing: -.015em; color: #c9d3de; margin-top: 22px; }
.pe { font-family: "Texto"; font-weight: 600; font-size: 22px; color: #c99a5b; display: flex; gap: 28px; }
.globo { position: absolute; right: -215px; top: 5px; width: 620px; height: 620px; }
</style></head><body>
<img class="globo" alt="" src="data:image/svg+xml;base64,${Buffer.from(globoDaCapa).toString("base64")}">
<div class="quadro">
  <svg class="marca" viewBox="0 0 426 166">${letreiro}${globo}</svg>
  <div><h1>O rascunho do<br>seu site em 72h</h1><p>Sites para o comércio local de Niterói.</p></div>
  <div class="pe"><span>agenciaatlasdigital.com</span><span style="color:#c9d3de;font-weight:400">Preço publicado · rascunho em 72 h</span></div>
</div>
</body></html>`;

const pasta = await mkdtemp(path.join(tmpdir(), "atlas-compartilhar-"));
const pagina = path.join(pasta, "cartao.html");
await writeFile(pagina, html);
const saida = path.join(raiz, "public", "compartilhar.jpg");
const { chromium } = await import("playwright");
const navegador = await chromium.launch({ channel: "chrome" });
const aba = await navegador.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
// Do arquivo, e não de about:blank: as fontes do cartão vêm por file://.
await aba.goto(`file://${pagina}`, { waitUntil: "load" });
await aba.evaluate(() => document.fonts.ready);
const fontesDoCartao = await aba.evaluate(() => ["Titulo", "Sub", "Texto"].every((f) => document.fonts.check(`20px "${f}"`)));
console.assert(fontesDoCartao, "as fontes do cartão não carregaram");
await aba.screenshot({ path: saida, type: "jpeg", quality: 80 });
await navegador.close();
console.log(`Imagem gravada em ${path.relative(raiz, saida)}`);
