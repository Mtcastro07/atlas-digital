#!/usr/bin/env node
// producao/ferramentas/ler-decisoes.mjs — lê o PDF de decisões que o condutor marcou (desde 26.11.2026, pelo condutor;
// ../esteira/12-inspiracao-e-referencias.md, seção 6.4, "A leitura da resposta"). É o par do montar-decisoes.mjs: o
// condutor marca as caixas no iPhone (Marcação do iOS) e devolve o PDF; as marcas são anotações, não texto.
//
// Como lê:
//   - as anotações de cada página, percorrendo a árvore de páginas aninhada e os /ObjStm comprimidos (zlib);
//   - a marca é /Line, /Ink, /Stamp, /Square ou /Circle; conta pelo centro do /Rect, na altura da caixa "Aprovo / Não
//     aprovo" (a palavra "Aprovo" achada pelo pdftotext; sem ele, y de 30 a 85 pt): x de 30 a 108 pt é Aprovo, de 108
//     a 215 pt é Não aprovo; um /Ink à direita disso é escrita à mão na observação (vai como aviso: conferir a imagem);
//   - a observação é o /FreeText da página (o /Contents em UTF-16, com os escapes octais);
//   - a página de cada item, pelo texto do cabeçalho ("<n> <nome>", pelo pdftotext); sem o pdftotext, pela ordem do
//     montar-decisoes (a capa, o índice e, por grupo, a folha de abertura e os itens), o que pede o decisoes.json.
// Os avisos: as duas caixas marcadas; nenhuma; duas alternativas do mesmo grupo aprovadas (o grupo com
// "alternativas": true no decisoes.json, opcional, que o montar-decisoes ignora); a marca fora das caixas ou fora das
// páginas de item (o índice, a capa).
//
// Uso, na raiz do site (o pdftotext e o pdftoppm vêm do poppler, que o conferir-ambiente já pede):
//   node producao/ferramentas/ler-decisoes.mjs <pdf marcado> [--decisoes=<decisoes.json>] [--json] [--conferir[=<pasta>]]
//   node producao/ferramentas/ler-decisoes.mjs --autoteste
// Sem --decisoes, procura o decisoes.json na pasta do PDF e em decisoes/ ao lado dele. --conferir grava, por página
// marcada, o recorte da caixa (PNG), para conferir cada marca com os olhos.
// Sai com 0 quando cada item tem uma marca só e nenhum aviso; com 1 quando há aviso; com 2 no erro de uso.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { deflateSync, inflateSync } from "node:zlib";

const MARCAS = new Set(["Line", "Ink", "Stamp", "Square", "Circle"]);

// --- O PDF: os objetos, as páginas em ordem e as anotações de cada uma ---
export function anotacoesPorPagina(buf) {
  const s = buf.toString("latin1");
  const objs = new Map();
  for (const m of s.matchAll(/(\d+) 0 obj([\s\S]*?)endobj/g)) objs.set(+m[1], m[2]);
  for (const corpo of [...objs.values()]) {
    if (!/\/Type\s*\/ObjStm/.test(corpo)) continue;
    const n = +corpo.match(/\/N (\d+)/)[1], primeiro = +corpo.match(/\/First (\d+)/)[1];
    const bruto = Buffer.from(corpo.match(/stream\r?\n([\s\S]*)endstream/)[1], "latin1");
    let fluxo;
    try { fluxo = inflateSync(bruto).toString("latin1"); } catch { continue; }
    const cab = fluxo.slice(0, primeiro).trim().split(/\s+/).map(Number);
    for (let i = 0; i < n; i++) {
      const fim = i < n - 1 ? cab[2 * i + 3] : fluxo.length - primeiro;
      if (!objs.has(cab[2 * i])) objs.set(cab[2 * i], fluxo.slice(primeiro + cab[2 * i + 1], primeiro + fim));
    }
  }
  const refs = (t) => [...(t ?? "").matchAll(/(\d+) 0 R/g)].map((m) => +m[1]);
  const folhas = (n) => {
    const o = objs.get(n) ?? "";
    return /\/Type\s*\/Pages\b/.test(o) ? refs(o.match(/\/Kids\s*\[([^\]]*)\]/)?.[1]).flatMap(folhas) : [n];
  };
  const raiz = [...objs].find(([, o]) => /\/Type\s*\/Pages\b/.test(o) && !/\/Parent/.test(o));
  if (!raiz) throw new Error("não é um PDF legível: sem a árvore de páginas");
  return folhas(raiz[0]).map((p) => {
    const a = (objs.get(p) ?? "").match(/\/Annots\s*(?:\[([^\]]*)\]|(\d+) 0 R)/);
    const lista = a ? refs(a[1] ?? objs.get(+a[2])) : [];
    return lista.map((r) => {
      const o = objs.get(r) ?? "";
      const ret = o.match(/\/Rect\s*\[([^\]]*)\]/)?.[1].trim().split(/\s+/).map(Number) ?? [0, 0, 0, 0];
      const c = o.match(/\/Contents\s*\(((?:\\.|[^\\)])*)\)/s)?.[1];
      return { tipo: o.match(/\/Subtype\s*\/(\w+)/)?.[1] ?? "?", x: (ret[0] + ret[2]) / 2, y: (ret[1] + ret[3]) / 2, texto: c === undefined ? "" : texto(c) };
    });
  });
}

// A cadeia literal do PDF: os escapes (\ooo, \n, \(, \\) e o UTF-16 com BOM.
function texto(c) {
  const bytes = [];
  for (let i = 0; i < c.length; i++) {
    if (c[i] !== "\\") { bytes.push(c.charCodeAt(i) & 255); continue; }
    const oct = c.slice(i + 1).match(/^[0-7]{1,3}/);
    if (oct) { bytes.push(parseInt(oct[0], 8) & 255); i += oct[0].length; continue; }
    const e = c[++i];
    bytes.push({ n: 10, r: 13, t: 9, b: 8, f: 12 }[e] ?? e.charCodeAt(0));
  }
  const b = Buffer.from(bytes);
  if (b[0] === 0xfe && b[1] === 0xff) return b.subarray(2).swap16().toString("utf16le").trim();
  return b.toString("latin1").trim();
}

// --- O texto das páginas (pdftotext -bbox): o cabeçalho do item e a altura da caixa ---
function textoDasPaginas(pdf) {
  let xml;
  try { xml = execFileSync("pdftotext", ["-bbox", pdf, "-"], { encoding: "utf8", maxBuffer: 64e6 }); } catch { return null; }
  const ent = (t) => t.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  return [...xml.matchAll(/<page width="([\d.]+)" height="([\d.]+)">([\s\S]*?)<\/page>/g)].map((m) => ({
    altura: +m[2],
    palavras: [...m[3].matchAll(/<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)<\/word>/g)]
      .map((w) => ({ x: +w[1], y: +w[2], y2: +w[4], t: ent(w[5]) })),
  }));
}

const norm = (t) => t.normalize("NFC").replace(/[“”]/g, '"').replace(/\s+/g, " ").trim();

// --- A leitura: as páginas de item, as marcas de cada uma e os avisos ---
export function ler(paginas, textos, d) {
  // A página de cada item: pelo cabeçalho; sem texto, pela ordem do montar-decisoes.
  const itens = [];
  if (textos) {
    textos.forEach((pg, i) => {
      const ws = pg.palavras;
      if (!ws.some((w) => w.t === "Observação:") || ws.some((w) => w.t === "Índice")) return;
      // O cabeçalho: o número (22 pt) e o nome (16 pt) na mesma linha de base, dentro da altura do número.
      const linha = norm(ws.filter((w) => w.y < ws[0].y2 && w.y2 > ws[0].y).map((w) => w.t).join(" "));
      const junto = (t) => norm(t).replace(/\s/g, ""); // o pdftotext parte "32-mov" em "32-" e "mov"
      // Com o nome em várias linhas, a ordem das palavras se embaralha: vale o item com mais palavras no alto da página.
      const alto = junto(ws.slice(0, 40).map((w) => w.t).join(""));
      const nota = (it) => norm(`${it.n} ${it.nome}`).split(" ").filter((p) => alto.includes(junto(p))).length / norm(`${it.n} ${it.nome}`).split(" ").length;
      const doJson = d?.itens.find((it) => junto(linha).startsWith(junto(`${it.n} ${it.nome}`).slice(0, 50)))
        ?? d?.itens.filter((it) => nota(it) >= 0.8).sort((a, b) => nota(b) - nota(a))[0];
      const aprovo = ws.findLast((w) => w.t === "Aprovo");
      itens.push({ n: doJson?.n ?? ws[0].t, nome: doJson?.nome ?? linha.slice(ws[0].t.length + 1), g: doJson?.g, pagina: i + 1,
        caixaY: aprovo ? pg.altura - (aprovo.y + aprovo.y2) / 2 : null });
    });
  } else {
    if (!d) throw new Error("sem o pdftotext, a leitura pede o decisoes.json (--decisoes=)");
    let p = 3; // 1 a capa, 2 o índice
    for (const g of d.grupos) { p++; for (const it of d.itens.filter((i) => i.g === g.id)) itens.push({ n: it.n, nome: it.nome, g: g.id, pagina: p++, caixaY: null }); }
  }
  const avisos = [];
  const daPagina = new Map(itens.map((it) => [it.pagina, it]));
  paginas.forEach((anots, i) => {
    const it = daPagina.get(i + 1);
    const marcas = anots.filter((a) => MARCAS.has(a.tipo));
    if (!it) { if (marcas.length) avisos.push(`página ${i + 1}: ${marcas.length} marca(s) fora das páginas de item (o índice ou a capa); conferir à mão`); return; }
    it.aprovo = it.nao = false;
    it.obs = anots.filter((a) => a.tipo === "FreeText" && a.texto).map((a) => a.texto).join(" | ");
    for (const m of marcas) {
      const naCaixa = it.caixaY == null ? m.y >= 30 && m.y <= 85 : Math.abs(m.y - it.caixaY) <= 30;
      if (naCaixa && m.x >= 30 && m.x < 108) it.aprovo = true;
      else if (naCaixa && m.x >= 108 && m.x <= 215) it.nao = true;
      else if (naCaixa && m.x > 215 && m.tipo === "Ink") avisos.push(`item ${it.n}: escrita à mão na observação; conferir a imagem`);
      else avisos.push(`item ${it.n}: marca (${m.tipo}) fora das caixas, em x ${Math.round(m.x)}, y ${Math.round(m.y)}; conferir`);
    }
    it.resposta = it.aprovo && it.nao ? "as duas" : it.aprovo ? "Aprovo" : it.nao ? "Não aprovo" : "sem marca";
    if (it.resposta === "as duas") avisos.push(`item ${it.n}: as duas caixas marcadas`);
    if (it.resposta === "sem marca") avisos.push(`item ${it.n}: nenhuma caixa marcada`);
  });
  for (const g of d?.grupos ?? []) {
    const sim = itens.filter((it) => it.g === g.id && it.resposta === "Aprovo");
    if (g.alternativas && sim.length > 1) avisos.push(`grupo "${g.titulo}": ${sim.length} alternativas aprovadas (${sim.map((s) => s.n).join(", ")}); escolher uma`);
  }
  return { itens: itens.map(({ n, nome, pagina, resposta = "sem marca", obs = "" }) => ({ n, nome, pagina, resposta, obs })), avisos };
}

// --- O autoteste: um PDF mínimo, montado aqui, com a árvore aninhada, um /ObjStm comprimido, o UTF-16 octal ---
function pdfDeTeste() {
  const utf16 = (t) => [...Buffer.concat([Buffer.from([0xfe, 0xff]), Buffer.from(t, "utf16le").swap16()])].map((b) => "\\" + b.toString(8).padStart(3, "0")).join("");
  const linha = (x, y) => `<< /Type /Annot /Subtype /Line /Rect [${x - 15} ${y - 12} ${x + 15} ${y + 12}] >>`;
  const emFluxo = { 20: linha(60, 58), 21: `<< /Type /Annot /Subtype /FreeText /Rect [300 50 500 70] /Contents (${utf16("Só à tarde, ação")}) >>` };
  const cab = Object.keys(emFluxo).map((n, i, a) => `${n} ${a.slice(0, i).reduce((s, k) => s + emFluxo[k].length + 1, 0)}`).join(" ") + " ";
  const fluxo = deflateSync(Buffer.from(cab + Object.values(emFluxo).join(" "), "latin1"));
  const o = {
    1: "<< /Type /Catalog /Pages 2 0 R >>",
    2: "<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 6 >>",
    3: "<< /Type /Pages /Parent 2 0 R /Kids [10 0 R 11 0 R 12 0 R] /Count 3 >>",
    4: "<< /Type /Pages /Parent 2 0 R /Kids [13 0 R 14 0 R 15 0 R] /Count 3 >>",
    10: "<< /Type /Page /Parent 3 0 R >>", 11: "<< /Type /Page /Parent 3 0 R >>", 12: "<< /Type /Page /Parent 3 0 R >>",
    13: "<< /Type /Page /Parent 4 0 R /Annots [20 0 R 21 0 R] >>",
    14: "<< /Type /Page /Parent 4 0 R /Annots 30 0 R >>",
    15: "<< /Type /Page /Parent 4 0 R >>",
    30: "[31 0 R]", 31: linha(135, 60),
  };
  const partes = Object.entries(o).map(([n, c]) => `${n} 0 obj\n${c}\nendobj\n`);
  const objStm = Buffer.concat([Buffer.from(`40 0 obj\n<< /Type /ObjStm /N 2 /First ${cab.length} /Filter /FlateDecode /Length ${fluxo.length} >>\nstream\n`, "latin1"), fluxo, Buffer.from("\nendstream\nendobj\n", "latin1")]);
  return Buffer.concat([Buffer.from("%PDF-1.7\n" + partes.join(""), "latin1"), objStm, Buffer.from("trailer << /Root 1 0 R >>\n%%EOF\n", "latin1")]);
}

function autoteste() {
  const d = { grupos: [{ id: "a", titulo: "As formas", alternativas: true }], itens: ["1", "2", "3"].map((n) => ({ n, nome: `Item ${n}`, g: "a" })) };
  const { itens, avisos } = ler(anotacoesPorPagina(pdfDeTeste()), null, d);
  const casos = [
    [itens.map((i) => i.resposta).join(","), "Aprovo,Não aprovo,sem marca"],
    [itens[0].obs, "Só à tarde, ação"],
    [itens.map((i) => i.pagina).join(","), "4,5,6"],
    [avisos.join(" / "), "item 3: nenhuma caixa marcada"],
  ];
  const d2 = { ...d, itens: d.itens.slice(0, 2) };
  const doisSim = ler([[], [], [], [{ tipo: "Ink", x: 50, y: 60 }], [{ tipo: "Stamp", x: 70, y: 50 }]], null, d2).avisos.join(" / ");
  casos.push([doisSim.includes("2 alternativas aprovadas (1, 2)"), true]);
  const duas = ler([[], [], [], [{ tipo: "Line", x: 60, y: 60 }, { tipo: "Line", x: 140, y: 60 }, { tipo: "Line", x: 300, y: 400 }]], null, { ...d, itens: d.itens.slice(0, 1) });
  casos.push([duas.itens[0].resposta, "as duas"], [duas.avisos.length, 2]);
  let erros = 0;
  for (const [deu, esperava] of casos) if (deu !== esperava) erros++, console.log(`ERRO: esperava ${JSON.stringify(esperava)}, deu ${JSON.stringify(deu)}`);
  console.log(erros ? `autoteste: ${erros} erro(s)` : `autoteste: os ${casos.length} casos conferem`);
  process.exit(erros ? 1 : 0);
}

// --- A linha de comando ---
const argumentos = process.argv.slice(2);
if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("ler-decisoes.mjs")) {
  if (argumentos.includes("--autoteste")) autoteste();
  const pdf = argumentos.find((a) => !a.startsWith("--"));
  if (!pdf || !existsSync(pdf)) {
    console.error("Uso: node producao/ferramentas/ler-decisoes.mjs <pdf marcado> [--decisoes=<decisoes.json>] [--json] [--conferir[=<pasta>]]");
    process.exit(2);
  }
  const jsonDado = argumentos.find((a) => a.startsWith("--decisoes="))?.slice(11);
  const jsonAchado = jsonDado ?? [path.join(path.dirname(pdf), "decisoes.json"), path.join(path.dirname(pdf), "decisoes", "decisoes.json")].find(existsSync);
  const d = jsonAchado ? JSON.parse(readFileSync(jsonAchado, "utf8")) : null;
  let paginas;
  try { paginas = anotacoesPorPagina(readFileSync(pdf)); } catch (e) { console.error(`Erro: ${e.message}`); process.exit(2); }
  const textos = textoDasPaginas(pdf);
  let r;
  try { r = ler(paginas, textos, d); } catch (e) { console.error(`Erro: ${e.message}`); process.exit(2); }

  const conferir = argumentos.find((a) => a === "--conferir" || a.startsWith("--conferir="));
  if (conferir) {
    const pasta = conferir.includes("=") ? conferir.slice(11) : path.join(path.dirname(pdf), "conferir-marcas");
    mkdirSync(pasta, { recursive: true });
    for (const it of r.itens.filter((i) => i.resposta !== "sem marca")) {
      const alt = Math.round(((textos?.[it.pagina - 1]?.altura ?? 842) * 100) / 72);
      // O recorte: o pé da página, a 100 ppp, onde fica a caixa do montar-decisoes.
      execFileSync("pdftoppm", ["-r", "100", "-f", `${it.pagina}`, "-l", `${it.pagina}`, "-x", "0", "-y", `${alt - 260}`, "-W", "830", "-H", "260", "-png", "-singlefile", pdf, path.join(pasta, `item-${it.n}`)]);
    }
    console.error(`Recortes em ${pasta}/`);
  }

  if (argumentos.includes("--json")) console.log(JSON.stringify({ pdf, decisoes: jsonAchado ?? null, ...r }, null, 1));
  else {
    console.log(`${pdf}${jsonAchado ? ` (nomes de ${jsonAchado})` : ""}${textos ? "" : " — sem o pdftotext: pela ordem do montar-decisoes"}`);
    for (const it of r.itens) console.log(`  ${it.n.padEnd(4)} ${it.resposta.padEnd(11)} ${it.nome}${it.obs ? ` — observação: "${it.obs}"` : ""}  (p. ${it.pagina})`);
    console.log(r.avisos.length ? `AVISOS:\n  ${r.avisos.join("\n  ")}` : "Sem avisos: cada item com uma marca só.");
  }
  process.exit(r.avisos.length ? 1 : 0);
}
