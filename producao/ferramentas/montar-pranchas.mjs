#!/usr/bin/env node
// producao/ferramentas/montar-pranchas.mjs — as pranchas de um estudo de referências (o comando /estudo-de-referencias;
// producao/esteira/12-inspiracao-e-referencias.md, seção 6): uma prancha por tema, com a fonte embaixo de cada recorte, e
// o PDF de todas, para o condutor. Desde 15.11.2026: substitui os scripts soltos de cada estudo (o ImageMagick, fora da
// lista de instalação). Só o Playwright da régua e o Chrome; nenhum pedido a outro domínio (as imagens são locais).
//
// A pasta do estudo (material/referencias/estudo-<tema>-<aaaa-mm-dd>/, fora do git: obra de terceiros) tem:
//   - recortes/<fonte>--<o-que-mostra>.(jpg|png|webp): um recorte por ideia;
//   - fontes.md: a tabela das fontes; cada recorte tem de aparecer nela pelo nome (sem a extensão), ou a ferramenta reprova;
//   - pranchas.json: { "titulo": "Estudo de …", "pranchas": [ { "nome": "1-calendario", "titulo": "1 · Calendário",
//       "colunas": 3, "itens": [ ["jane--dia", "Jane · o dia, em colunas por tipo"], … ] } ] }
// Grava pranchas/<nome>.jpg (2400 px de largura) e pranchas/pranchas.pdf.
//
// Uso, na raiz do site (o sandbox desligado: o Chrome):
//   node producao/ferramentas/montar-pranchas.mjs <pasta do estudo> [--plano=<pranchas.json>] [--saida=<pasta>]
// Sai com 0 quando montou, com 1 quando falta recorte ou fonte, com 2 no erro de uso.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const argumentos = process.argv.slice(2);
const op = (n) => argumentos.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const alvo = argumentos.find((a) => !a.startsWith("--"));
if (!alvo || !existsSync(alvo)) {
  console.error("Uso: node producao/ferramentas/montar-pranchas.mjs <pasta do estudo> [--plano=<pranchas.json>] [--saida=<pasta>]");
  process.exit(2);
}
const PASTA = path.resolve(alvo);
const RECORTES = path.join(PASTA, "recortes");
const PLANO = path.resolve(op("plano") ?? path.join(PASTA, "pranchas.json"));
const SAIDA = path.resolve(op("saida") ?? path.join(PASTA, "pranchas"));
if (!existsSync(PLANO)) {
  console.error(`montar-pranchas: falta o plano (${path.relative(process.cwd(), PLANO)}).`);
  process.exit(2);
}
const plano = JSON.parse(readFileSync(PLANO, "utf8"));
const fontes = existsSync(path.join(PASTA, "fontes.md")) ? readFileSync(path.join(PASTA, "fontes.md"), "utf8") : "";

// As conferências antes de montar: cada item com o arquivo, cada recorte com a fonte
const arquivos = existsSync(RECORTES) ? readdirSync(RECORTES) : [];
const achar = (nome) => arquivos.find((f) => /\.(jpe?g|png|webp)$/i.test(f) && f.replace(/\.[^.]+$/, "") === nome);
const falhas = [];
if (!fontes) falhas.push("falta o fontes.md (a fonte de cada recorte)");
for (const p of plano.pranchas ?? []) {
  for (const [nome] of p.itens ?? []) {
    if (!achar(nome)) falhas.push(`${p.nome}: o recorte "${nome}" não está em recortes/`);
    else if (fontes && !fontes.includes(nome)) falhas.push(`${p.nome}: o recorte "${nome}" não tem linha no fontes.md`);
  }
}
if (!plano.pranchas?.length) falhas.push("o plano não tem pranchas");
if (falhas.length) {
  console.error(`montar-pranchas: REPROVA\n- ${falhas.join("\n- ")}`);
  process.exit(1);
}

const escapar = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const hoje = new Date().toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" }).replace(/\//g, ".");
const estilo = `
  * { box-sizing: border-box; margin: 0; }
  body { background: #f3f1ec; color: #1f1e1b; font-family: -apple-system, "Helvetica Neue", Arial, sans-serif; }
  .prancha { width: 2400px; padding: 64px 56px 48px; break-after: page; }
  h1 { font-size: 44px; font-weight: 600; letter-spacing: -0.01em; }
  .estudo { font-size: 20px; color: #5b5953; margin-top: 8px; }
  .grade { display: grid; gap: 40px 32px; margin-top: 40px; }
  figure { display: flex; flex-direction: column; gap: 12px; }
  .moldura { background: #e6e3db; aspect-ratio: 4 / 3; display: flex; align-items: center; justify-content: center; overflow: hidden; }
  img { max-width: 100%; max-height: 100%; object-fit: contain; display: block; }
  figcaption { font-size: 22px; line-height: 1.3; color: #3b3a36; }
  .pe { margin-top: 40px; font-size: 16px; color: #77746c; }`;
const html = (pranchas) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${estilo}</style></head><body>${pranchas
  .map(
    (p) => `<section class="prancha">
  <h1>${escapar(p.titulo ?? p.nome)}</h1>
  <p class="estudo">${escapar(plano.titulo ?? path.basename(PASTA))}</p>
  <div class="grade" style="grid-template-columns: repeat(${Math.max(1, Math.min(6, p.colunas ?? 3))}, 1fr)">
  ${p.itens
    .map(([nome, rotulo]) => `<figure><div class="moldura"><img src="${pathToFileURL(path.join(RECORTES, achar(nome))).href}" alt=""></div><figcaption>${escapar(rotulo ?? nome)}</figcaption></figure>`)
    .join("\n  ")}
  </div>
  <p class="pe">Obra de terceiros, só para estudo interno; nada se copia (producao/esteira/12-inspiracao-e-referencias.md, seção 7). As fontes: fontes.md. Montada em ${hoje}.</p>
</section>`,
  )
  .join("\n")}</body></html>`;

mkdirSync(SAIDA, { recursive: true });
const temporario = path.join(SAIDA, ".prancha.html");
const navegador = await chromium.launch({ channel: "chrome" });
try {
  const pagina = await navegador.newPage({ viewport: { width: 2400, height: 1200 }, deviceScaleFactor: 1 });
  const abrir = async (pranchas) => {
    writeFileSync(temporario, html(pranchas));
    await pagina.goto(pathToFileURL(temporario).href, { waitUntil: "load" });
    await pagina.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
  };
  for (const p of plano.pranchas) {
    await abrir([p]);
    const destino = path.join(SAIDA, `${p.nome}.jpg`);
    await pagina.locator(".prancha").screenshot({ path: destino, type: "jpeg", quality: 85 });
    console.log(`prancha: ${path.relative(process.cwd(), destino)} (${p.itens.length} recortes)`);
  }
  await abrir(plano.pranchas);
  await pagina.emulateMedia({ media: "print" });
  await pagina.pdf({ path: path.join(SAIDA, "pranchas.pdf"), width: "2400px", height: "1800px", printBackground: true, preferCSSPageSize: false });
  console.log(`o PDF: ${path.relative(process.cwd(), path.join(SAIDA, "pranchas.pdf"))} (${plano.pranchas.length} pranchas)`);
} finally {
  await navegador.close();
  rmSync(temporario, { force: true });
}
