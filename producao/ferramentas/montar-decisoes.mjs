#!/usr/bin/env node
// producao/ferramentas/montar-decisoes.mjs — o PDF comparativo das decisões pendentes, para o condutor marcar
// (producao/esteira/12-inspiracao-e-referencias.md, seção 6.4; desde 25.11.2026, pelo condutor). Uma página por item:
// o que é, o site de hoje ao lado da mudança, quem propôs, o aviso quando desfaz uma decisão, o que pede além do código e a
// caixa "Aprovo / Não aprovo / Observação"; antes, a capa e o índice com as mesmas caixas. Só o Playwright e o Chrome.
//
// A pasta (no site: direcao/prototipos/<rodada>/decisoes/) tem:
//   - decisoes.json: { "marca": "Nome do site", "titulo": "As decisões pendentes", "sub": "<o que são, em uma frase>",
//       "data": "25 de novembro de 2026", "legenda": "Esboço montado sobre a captura do site de 25.11.",
//       "grupos": [ { "id": "a", "titulo": "Adições que cabem na direção aprovada", "nota": "<uma frase>" }, … ],
//       (o grupo de opções excludentes leva "alternativas": true, que só o ler-decisoes.mjs usa: avisa quando mais de uma é aprovada)
//       "itens": [ { "n": "1", "g": "a", "nome": "…", "oque": "<o que muda, em linguagem simples>",
//                    "img": "01-par.jpg"  (uma imagem só, já com o hoje e a mudança)
//                      ou { "hoje": "01-hoje.jpg", "mudanca": "01-mudanca.jpg", "arranjo": "lado" | "pilha" },
//                    "quem": "<quem propôs, com a conta: 2 de 9>", "desfaz": "<a decisão e as palavras do condutor>",
//                    "aviso": "…", "alem": "<o que pede além do código>" }, … ] }
//     Num item de texto, "hoje" e "novo" (as duas frases) vêm no lugar de "oque". "desfaz", "aviso" e "alem" são opcionais.
//   - img/: as imagens citadas.
// Grava decisoes-pendentes.html e decisoes-pendentes.pdf (A4) na pasta, ou em --saida.
//
// Uso, na raiz do site (o Chrome):
//   node producao/ferramentas/montar-decisoes.mjs <pasta> [--saida=<pasta>]
// Sai com 0 quando montou, com 1 quando falta imagem ou campo, com 2 no erro de uso.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const argumentos = process.argv.slice(2);
const alvo = argumentos.find((a) => !a.startsWith("--"));
const SAIDA = path.resolve(argumentos.find((a) => a.startsWith("--saida="))?.slice(8) ?? alvo ?? ".");
if (!alvo || !existsSync(path.join(alvo, "decisoes.json"))) {
  console.error("Uso: node producao/ferramentas/montar-decisoes.mjs <pasta com decisoes.json e img/> [--saida=<pasta>]");
  process.exit(2);
}
const PASTA = path.resolve(alvo);
const d = JSON.parse(readFileSync(path.join(PASTA, "decisoes.json"), "utf8"));

const erros = [];
const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const src = (f) => {
  const p = path.join(PASTA, "img", f);
  if (!existsSync(p)) erros.push(`imagem ausente: img/${f}`);
  return pathToFileURL(p).href;
};
const ehTexto = (i) => i.novo !== undefined;

for (const i of d.itens) {
  const falta = ["n", "g", "nome", "quem", "img"].filter((c) => !i[c]);
  if (ehTexto(i) ? !i.hoje : !i.oque) falta.push(ehTexto(i) ? "hoje" : "oque");
  if (!d.grupos.some((g) => g.id === i.g)) falta.push(`grupo "${i.g}"`);
  if (falta.length) erros.push(`item ${i.n ?? "?"}: falta ${falta.join(", ")}`);
}

function figuras(i) {
  if (typeof i.img === "string")
    return `<div class="par"><img src="${src(i.img)}" alt="${esc(i.nome)}: hoje e com a mudança"></div>
      <p class="leg">À esquerda (ou em cima), o site hoje; à direita (ou embaixo), com a mudança. ${esc(d.legenda)}</p>`;
  return `<div class="${i.img.arranjo === "pilha" ? "pilha" : "lado"}">
    <figure><figcaption>Hoje</figcaption><img src="${src(i.img.hoje)}" alt="${esc(i.nome)}, hoje"></figure>
    <figure><figcaption>Com a mudança</figcaption><img src="${src(i.img.mudanca)}" alt="${esc(i.nome)}, com a mudança"></figure></div>
    <p class="leg">${esc(d.legenda)}</p>`;
}

const caixa = `<div class="decido"><span>☐ Aprovo</span><span>☐ Não aprovo</span><span class="obs">Observação:</span></div>`;
const pagina = (i) => `<section class="item">
  <header><span class="num">${esc(i.n)}</span><h2>${esc(i.nome)}</h2></header>
  ${ehTexto(i) ? `<div class="textos"><p><b>Hoje:</b> “${esc(i.hoje)}”</p><p><b>Proposto:</b> “${esc(i.novo)}”</p></div>` : `<p class="oque">${esc(i.oque)}</p>`}
  ${figuras(i)}
  <p class="quem"><b>Quem propôs:</b> ${esc(i.quem)}</p>
  ${i.desfaz ? `<p class="aviso"><b>Desfaz uma decisão sua.</b> ${esc(i.desfaz)}</p>` : ""}
  ${i.aviso ? `<p class="aviso">${esc(i.aviso)}</p>` : ""}
  ${i.alem ? `<p class="alem"><b>Pede além do código:</b> ${esc(i.alem)}</p>` : ""}
  ${caixa}
</section>`;

const doGrupo = (g) => d.itens.filter((i) => i.g === g.id);
const textos = d.itens.filter(ehTexto).length;
const capa = `<section class="capa"><p class="marca">${esc(d.marca)}</p><h1>${esc(d.titulo ?? "As decisões pendentes")}</h1>
  <p class="sub">${esc(d.sub)}</p>
  <ul><li>${d.itens.length - textos} adições${textos ? ` e ${textos} textos` : ""}, um por página.</li>
    <li>Em cada página: o que é, o site hoje ao lado da mudança, quem propôs e o que a mudança desfaz ou pede.</li>
    <li>Nada disto está no site. As imagens “com a mudança” são esboços ou a mudança posta só no navegador, para a foto.</li></ul>
  <p class="data">${esc(d.data)}</p></section>`;
const indice = `<section class="indice"><h2>Índice</h2><table>
  <thead><tr><th>Nº</th><th>O item</th><th>Desfaz decisão?</th><th>Aprovo</th><th>Não aprovo</th></tr></thead><tbody>
  ${d.grupos.map((g) => `<tr class="grupo"><td colspan="5">${esc(g.titulo)}</td></tr>` + doGrupo(g).map((i) =>
    `<tr><td>${esc(i.n)}</td><td>${esc(i.nome)}</td><td>${i.desfaz ? "Sim" : "Não"}</td><td>☐</td><td>☐</td></tr>`).join("")).join("")}
  </tbody></table>
  <p class="nota">Pode marcar as caixas no próprio PDF, ou responder só com os números, por exemplo: “aprovo 4, 6 e 14; não aprovo o resto”.</p></section>`;
const blocos = d.grupos.map((g) => `<section class="abre"><h2>${esc(g.titulo)}</h2><p>${esc(g.nota)}</p></section>${doGrupo(g).map(pagina).join("")}`).join("");

if (erros.length) {
  console.error(`REPROVA: ${erros.length} problema(s)\n  ${erros.join("\n  ")}`);
  process.exit(1);
}

const css = `@page { size: A4; margin: 14mm; }
:root { --tinta: #14263b; --fundo: #0e2236; --claro: #eef1f4; --acento: #8a5a24; --apagado: #4b5f75; --linha: #d5dce4; --leve: #eef2f6; }
* { box-sizing: border-box; margin: 0; }
body { color: var(--tinta); font: 10.5pt/1.45 system-ui, -apple-system, "Segoe UI", sans-serif; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
h1, h2 { font-weight: 800; letter-spacing: -0.01em; line-height: 1.1; }
section { break-after: page; }
.capa { height: 269mm; background: var(--fundo); color: var(--claro); padding: 30mm 18mm; border-radius: 6mm; display: flex; flex-direction: column; gap: 9mm; }
.capa .marca { font-weight: 600; font-size: 10pt; letter-spacing: .12em; text-transform: uppercase; color: #d9a76b; }
.capa h1 { font-size: 38pt; } .capa .sub { font-size: 14pt; color: #c3cfdb; max-width: 140mm; }
.capa ul { padding-left: 5mm; display: grid; gap: 3mm; color: #c3cfdb; max-width: 150mm; } .capa .data { margin-top: auto; color: #9fb2c6; }
.indice h2 { font-size: 20pt; margin-bottom: 5mm; }
table { width: 100%; border-collapse: collapse; font-size: 9.5pt; } tr { break-inside: avoid; }
th { text-align: left; font-weight: 600; border-bottom: 1.5px solid var(--tinta); padding: 1.6mm 2mm; }
td { border-bottom: 1px solid var(--linha); padding: 1.3mm 2mm; }
td:nth-child(n+3), th:nth-child(n+3) { text-align: center; white-space: nowrap; }
tr.grupo td { font-weight: 600; color: var(--acento); padding-top: 4mm; border-bottom: 1px solid var(--acento); }
.nota { margin-top: 5mm; color: var(--apagado); }
.abre { height: 269mm; display: flex; flex-direction: column; justify-content: center; gap: 6mm; padding: 0 10mm; border-left: 3px solid var(--acento); }
.abre h2 { font-size: 26pt; } .abre p { font-size: 13pt; color: var(--apagado); max-width: 140mm; }
.item { display: flex; flex-direction: column; gap: 3.2mm; height: 269mm; }
.item header { display: flex; align-items: baseline; gap: 4mm; border-bottom: 1.5px solid var(--tinta); padding-bottom: 2.5mm; }
.item .num { font-size: 22pt; font-weight: 800; color: var(--acento); min-width: 14mm; } .item h2 { font-size: 16pt; }
.oque, .textos { font-size: 11pt; } .textos { display: grid; gap: 1.5mm; } .textos p:last-child { color: var(--acento); }
.par, .lado, .pilha { flex: 1 1 auto; min-height: 0; display: flex; gap: 5mm; justify-content: center; } .pilha { flex-direction: column; align-items: center; }
.lado figure, .pilha figure { display: flex; flex-direction: column; gap: 1.5mm; min-height: 0; flex: 1 1 0; align-items: center; }
img { max-width: 100%; max-height: 100%; min-height: 0; object-fit: contain; border: 1px solid var(--linha); border-radius: 2mm; }
figcaption { font-weight: 600; font-size: 9pt; color: var(--apagado); align-self: flex-start; }
.leg, .quem { font-size: 8.5pt; color: var(--apagado); } .quem { font-size: 9.5pt; }
.aviso { font-size: 9.5pt; border: 1px solid var(--acento); border-left-width: 3px; padding: 2mm 3mm; }
.alem { font-size: 9.5pt; background: var(--leve); border-left: 3px solid var(--apagado); padding: 2mm 3mm; }
.decido { display: flex; gap: 10mm; align-items: center; border: 1.5px solid var(--tinta); border-radius: 2mm; padding: 3mm 4mm; font-weight: 600; font-size: 11pt; }
.decido .obs { font-weight: 400; font-size: 9.5pt; color: var(--apagado); flex: 1; border-bottom: 1px solid var(--linha); padding-bottom: 1mm; }`;

mkdirSync(SAIDA, { recursive: true });
const html = path.join(SAIDA, "decisoes-pendentes.html");
writeFileSync(html, `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>${esc(d.titulo ?? "As decisões pendentes")} · ${esc(d.marca)}</title><style>${css}</style><body>${capa}${indice}${blocos}</body></html>`);

const navegador = await chromium.launch({ channel: "chrome" });
const pagina_ = await navegador.newPage();
await pagina_.goto(pathToFileURL(html).href, { waitUntil: "load" });
await pagina_.evaluate(() => document.fonts.ready);
const pdf = path.join(SAIDA, "decisoes-pendentes.pdf");
await pagina_.pdf({ path: pdf, format: "A4", printBackground: true, preferCSSPageSize: true });
await navegador.close();
console.log(`MONTADO: ${d.itens.length} itens em ${d.grupos.length} grupos\n  ${pdf}`);
