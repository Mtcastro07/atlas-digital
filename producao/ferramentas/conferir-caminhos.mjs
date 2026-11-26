#!/usr/bin/env node
// producao/ferramentas/conferir-caminhos.mjs — os caminhos do kit citados entre crases nos .md de producao/ existem? Para
// o comando /levar-ao-kit (repositório do Atlas, .claude/commands/levar-ao-kit.md), depois de cada mudança no kit; desde
// 15.11.2026 (antes, um script solto da troca do kit de 14.11.2026). Não confere o que aponta para o site (app/, conteudo/).
//
// Os registros históricos citam os caminhos como eram no dia e ficam de fora, salvo com --tudo: estudos/, referencias/ (as
// cópias geradas), esteira/99-rastreabilidade.md e os relatórios atlas--*.md. Fica de fora também o "./x" sem extensão nem
// barra (o nome de um componente ou de um pacote, não um arquivo do kit) e o "./x" que não é .md (o código de exemplo).
// Rode antes e depois da mudança: o que já faltava antes vai para o relatório; a mudança não acrescenta ausência.
//
// Uso: node producao/ferramentas/conferir-caminhos.mjs [<pasta producao>] [--tudo]   (padrão: a pasta do kit desta ferramenta)
// Sai com 0 sem caminho ausente, com 1 quando há caminho ausente.
import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, dirname, resolve, relative } from "node:path";

const argumentos = process.argv.slice(2);
const TUDO = argumentos.includes("--tudo");
const raiz = resolve(argumentos.find((a) => !a.startsWith("--")) ?? join(import.meta.dirname, ".."));
const HISTORICO = (rel) => /^(estudos|referencias)\//.test(rel) || rel === "esteira/99-rastreabilidade.md" || /^atlas--.*\.md$/.test(rel);
const TOPO = ["esteira", "qualidade", "base", "modulos", "gestos", "componentes", "ferramentas", "claude", "exemplo", "referencias", "estudos", "tecnicas"];
const PULA = new Set(["node_modules", ".next", "out", ".git"]);

function* arquivos(d) {
  for (const n of readdirSync(d)) {
    if (PULA.has(n)) continue;
    const p = join(d, n);
    const s = statSync(p);
    if (s.isDirectory()) yield* arquivos(p);
    else if (n.endsWith(".md")) yield p;
  }
}

const existeBruto = (p) => existsSync(p) || existsSync(p.replace(/\/$/, ""));
// o prefixo numerado ("esteira/04"), as ferramentas do site (base/ferramentas), a régua portada (qualidade/regua)
const existe = (p) => {
  if (existeBruto(p)) return true;
  const d = dirname(p), n = p.slice(d.length + 1);
  if (/^\d+$/.test(n) && existsSync(d) && readdirSync(d).some((x) => x.startsWith(n))) return true;
  const r = relative(raiz, p).replace(/:\d.*$/, "");
  if (existeBruto(r)) return true;
  if (r.startsWith("ferramentas/")) {
    const resto = r.slice(12);
    if (existeBruto(join(raiz, "base/ferramentas", resto))) return true;
    if (resto.startsWith("regua/") && existeBruto(join(raiz, "qualidade/regua", resto.slice(6)))) return true;
    if (resto === "regua/" || resto === "regua") return true;
    // a ferramenta que um módulo instala no site (modulos/<módulo>/ferramentas/)
    if (existsSync(join(raiz, "modulos")) && readdirSync(join(raiz, "modulos")).some((m) => existeBruto(join(raiz, "modulos", m, "ferramentas", resto)))) return true;
  }
  return existeBruto(p.replace(/:\d.*$/, ""));
};
const falhas = new Map();
for (const f of arquivos(raiz)) {
  if (!TUDO && HISTORICO(relative(raiz, f))) continue;
  const texto = readFileSync(f, "utf8");
  for (const m of texto.matchAll(/`([^`\s]+)`/g)) {
    let c = m[1].replace(/[),.;:]+$/, "").replace(/#.*$/, "");
    if (!c || c.includes("<") || c.includes("*") || c.includes("{") || c.includes("$")) continue;
    let alvo = null;
    if (c.startsWith("producao/")) alvo = join(raiz, c.slice(9));
    else if (c.startsWith("../") || c.startsWith("./")) {
      if (!/\.[a-z0-9]+$|\/$/i.test(c)) continue; // "./drawer": nome de componente, não arquivo
      if (c.startsWith("./") && !c.endsWith(".md")) continue; // "./globals.css": o código de exemplo, relativo ao site
      const tentativa = resolve(dirname(f), c);
      if (!tentativa.startsWith(raiz)) continue; // aponta para o site, fora do kit
      alvo = tentativa;
    } else if (TOPO.some((t) => c.startsWith(t + "/"))) {
      // relativo à raiz do kit, ou à pasta do documento
      const a = join(raiz, c), b = resolve(dirname(f), c);
      if (existe(a) || existe(b)) continue;
      // base/ e site: base/app/x é do kit; app/x é do site (não se confere)
      alvo = a;
    } else if (/^[\w.-]+\.(md|mjs)$/.test(c)) {
      const b = resolve(dirname(f), c);
      if (existe(b)) continue;
      // nome solto: procura na pasta-irmã esteira/qualidade? só avisa se não existir em lugar nenhum do kit
      alvo = null;
      continue;
    } else continue;
    if (alvo && !existe(alvo)) {
      const k = relative(raiz, f);
      if (!falhas.has(k)) falhas.set(k, new Set());
      falhas.get(k).add(c);
    }
  }
}
let n = 0;
for (const [k, s] of falhas) { console.log(`${k}: ${[...s].join(" · ")}`); n += s.size; }
console.log(`\n${n} caminhos ausentes em ${falhas.size} documentos`);
process.exitCode = n ? 1 : 0;
