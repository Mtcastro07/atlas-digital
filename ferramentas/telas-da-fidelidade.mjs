// ferramentas/telas-da-fidelidade.mjs — as cópias derivadas das telas quietas, para a fidelidade e o comparador
// (registros/atlas/construcao-2026-11-19/contrato.md, seções 5.1 e 5.2). As telas aprovadas de direcao/telas-quietas/
// ficam iguais, byte a byte: o contrato é a imagem. Em cada cópia, gravada em .regua/telas/<tela>.html (pasta que o
// .gitignore já ignora), esta ferramenta:
//   - insere <base href="/direcao/telas-quietas/"> logo depois do <head> (a cópia mora em outra pasta, e os caminhos
//     relativos da tela, ../rota-a1.css, carta/…, ../../app/fontes/…, têm de achar os mesmos arquivos);
//   - põe o data-origem na section.tela (a janela da cena mais abaixo na página);
//   - renomeia ou retira só o atributo data-ancora, pela tabela 5.2 (o elemento fica).
// O autoteste roda a cada geração, e a ferramenta não grava nada se ele falhar:
//   - cada troca acontece exatamente uma vez;
//   - tirados das duas versões o <base>, o data-origem e todo data-ancora, a cópia é idêntica à tela;
//   - o sha256 de cada fonte confere com linha-de-base/direcao.sha256.
// Uso, da raiz do site: node ferramentas/telas-da-fidelidade.mjs [--tela=<nome>]... [--autoteste]
//   --autoteste   além disso, prova com telas sintéticas que cada falha é pega (a troca ausente, a repetida, o hash).
// Sai com 1 se alguma conferência falhar. Fica fora do build do Next (não é importada por app/ nem por components/).
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const RAIZ = process.cwd();
const PASTA = "direcao/telas-quietas";
const SAIDA = ".regua/telas";
const HASHES = "registros/atlas/construcao-2026-11-19/linha-de-base/direcao.sha256";
const BASE = '<base href="/direcao/telas-quietas/">';

/** A tabela 5.2: a origem, as âncoras renomeadas (a tela → o site) e as que perdem o atributo. */
export const TABELA = {
  "01-capa": { renomeia: { titulo: "capa-titulo", lide: "capa-lide", acoes: "capa-acoes" } },
  "02-destaques": { origem: "fatos" },
  "04-passos": { origem: "passos-cena", renomeia: { cena: "passos-cena" } },
  "05-orcamento": { origem: "montador" },
  "09-fundacao": { origem: "fundacao-cena", renomeia: { cena: "fundacao-cena", acoes: "fundacao-acoes" } },
  "10-portas": { origem: "portas", renomeia: { titulo: "portas-titulo", lide: "portas-lide" } },
  "06-fim": { origem: "fim", renomeia: { titulo: "fim-titulo", lide: "fim-lide", acoes: "fim-acoes" }, retira: ["rodape"] },
  "07-para-quem-vitrine": { origem: "vitrine-abertura", retira: ["cabecalho", "vitrine"] },
  "08-o-atlas": { origem: "quem-faz-abertura", retira: ["cabecalho", "quem-faz"] },
  "p1-planos": {},
  "p2-o-trabalho": { retira: ["lista-das-etapas"] },
  "p3-duvidas": { retira: ["abertura"] },
  "p4-orcamento": { retira: ["abertura", "montador", "escolhas", "conta-e-pagamento"] },
  "p5-para-quem": { retira: ["secao-seguinte"] },
  "p6-o-atlas": {},
};

const contar = (texto, trecho) => texto.split(trecho).length - 1;

/** Aplica uma troca que tem de acontecer exatamente uma vez; senão, registra o erro e não troca. */
function trocarUmaVez(texto, de, para, rotulo, erros) {
  const n = contar(texto, de);
  if (n !== 1) {
    erros.push(`${rotulo}: "${de}" aparece ${n} vez(es), e não 1`);
    return texto;
  }
  return texto.replace(de, () => para);
}

/** A cópia derivada de uma tela. Devolve { copia, erros }. */
export function derivar(nome, fonte, regra) {
  const erros = [];
  let copia = trocarUmaVez(fonte, "<head>", `<head>${BASE}`, `${nome}, o <base>`, erros);
  if (regra.origem) {
    const abertura = copia.match(new RegExp(`<section\\b[^>]*\\bdata-tela="${nome}"[^>]*>`, "g")) ?? [];
    if (abertura.length !== 1) erros.push(`${nome}, o data-origem: a section.tela aparece ${abertura.length} vez(es)`);
    else if (/\bdata-origem=/.test(abertura[0])) erros.push(`${nome}, o data-origem: a tela já tem um`);
    else copia = trocarUmaVez(copia, `data-tela="${nome}"`, `data-tela="${nome}" data-origem="${regra.origem}"`, `${nome}, o data-origem`, erros);
  }
  for (const [de, para] of Object.entries(regra.renomeia ?? {})) copia = trocarUmaVez(copia, `data-ancora="${de}"`, `data-ancora="${para}"`, `${nome}, ${de} → ${para}`, erros);
  for (const ancora of regra.retira ?? []) copia = trocarUmaVez(copia, ` data-ancora="${ancora}"`, "", `${nome}, ${ancora} retirada`, erros);
  // Tirados o <base>, o data-origem e todo data-ancora das duas versões, a cópia é a tela.
  const limpar = (t) => t.replace(BASE, "").replace(/ data-origem="[^"]*"/g, "").replace(/ data-ancora="[^"]*"/g, "");
  if (limpar(copia) !== limpar(fonte)) erros.push(`${nome}: a cópia difere da tela além do <base>, do data-origem e dos data-ancora`);
  // A origem é uma âncora da cópia, uma vez só (a ferramenta de fidelidade alinha a janela por ela).
  if (regra.origem && contar(copia, `data-ancora="${regra.origem}"`) !== 1) erros.push(`${nome}: a origem "${regra.origem}" não é uma âncora única da cópia`);
  // Nenhum nome repetido na cópia (a regra 1.2.8).
  const nomes = [...copia.matchAll(/data-ancora="([^"]+)"/g)].map((m) => m[1]);
  for (const n of new Set(nomes.filter((x, i) => nomes.indexOf(x) !== i))) erros.push(`${nome}: a âncora "${n}" aparece mais de uma vez na cópia`);
  return { copia, erros };
}

/** O sha256 de cada fonte, contra a linha de base. */
function conferirHash(nome, fonte, hashes, erros) {
  const caminho = `${PASTA}/${nome}.html`;
  const esperado = hashes.get(caminho);
  const atual = createHash("sha256").update(fonte).digest("hex");
  if (!esperado) erros.push(`${caminho}: sem hash na linha de base (${HASHES})`);
  else if (esperado !== atual) erros.push(`${caminho}: o sha256 mudou desde a linha de base (${atual.slice(0, 12)}… ≠ ${esperado.slice(0, 12)}…): a tela se reabre no contrato`);
}

function lerHashes(arquivo) {
  const mapa = new Map();
  for (const linha of readFileSync(arquivo, "utf8").split("\n")) {
    const m = linha.match(/^([0-9a-f]{64})\s+(.+)$/);
    if (m) mapa.set(m[2], m[1]);
  }
  return mapa;
}

/** As telas sintéticas: cada falha que o autoteste da geração tem de pegar. */
function autoteste() {
  const tela = (corpo) => `<!doctype html><html><head><title>x</title></head><body><section class="tela" data-tela="t">${corpo}</section></body></html>`;
  const casos = [
    { rotulo: "a cópia certa", fonte: tela('<p data-ancora="titulo">A</p><p data-ancora="rodape">B</p>'), regra: { origem: "fim-titulo", renomeia: { titulo: "fim-titulo" }, retira: ["rodape"] }, falha: false },
    { rotulo: "a âncora a renomear não existe", fonte: tela('<p data-ancora="lide">A</p>'), regra: { renomeia: { titulo: "capa-titulo" } }, falha: true },
    { rotulo: "a âncora a renomear aparece duas vezes", fonte: tela('<p data-ancora="titulo">A</p><p data-ancora="titulo">B</p>'), regra: { renomeia: { titulo: "x" } }, falha: true },
    { rotulo: "a âncora a retirar não existe", fonte: tela('<p data-ancora="titulo">A</p>'), regra: { retira: ["rodape"] }, falha: true },
    { rotulo: "a origem não é âncora", fonte: tela('<p data-ancora="titulo">A</p>'), regra: { origem: "fim" }, falha: true },
    { rotulo: "dois <head>", fonte: tela("") + "<head></head>", regra: {}, falha: true },
  ];
  let errados = 0;
  for (const c of casos) {
    const { copia, erros } = derivar("t", c.fonte, c.regra);
    const certo = c.falha ? erros.length > 0 : erros.length === 0 && copia.includes(BASE) && copia.includes('data-origem="fim-titulo"') && !copia.includes("rodape");
    if (!certo) errados++;
    console.log(`${certo ? "ok" : "ERRO"} · autoteste · ${c.rotulo}: ${erros.length ? erros.join("; ") : "sem erro"}`);
  }
  const hashErros = [];
  conferirHash("t", "conteúdo", new Map([[`${PASTA}/t.html`, "0".repeat(64)]]), hashErros);
  const certoHash = hashErros.length === 1;
  if (!certoHash) errados++;
  console.log(`${certoHash ? "ok" : "ERRO"} · autoteste · o hash que não confere: ${hashErros.join("; ")}`);
  return errados;
}

// ---------- a ferramenta ----------

const argumentos = process.argv.slice(2);
if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  let errados = argumentos.includes("--autoteste") ? autoteste() : 0;
  const filtro = argumentos.filter((a) => a.startsWith("--tela=")).map((a) => a.slice(7));
  const nomes = Object.keys(TABELA).filter((n) => !filtro.length || filtro.includes(n));
  if (!existsSync(HASHES)) throw new Error(`sem a linha de base (${HASHES}): rode a seção 6.0 do contrato antes`);
  const hashes = lerHashes(HASHES);
  const copias = [];
  for (const nome of nomes) {
    const fonte = readFileSync(path.join(RAIZ, PASTA, `${nome}.html`), "utf8");
    const { copia, erros } = derivar(nome, fonte, TABELA[nome]);
    conferirHash(nome, fonte, hashes, erros);
    const r = TABELA[nome];
    const trocas = 1 + (r.origem ? 1 : 0) + Object.keys(r.renomeia ?? {}).length + (r.retira ?? []).length;
    console.log(`${erros.length ? "ERRO" : "ok"} · ${nome}: ${trocas} troca(s)${r.origem ? `, origem ${r.origem}` : ""}${erros.length ? ` — ${erros.join("; ")}` : ""}`);
    errados += erros.length;
    copias.push([nome, copia]);
  }
  if (errados) {
    console.log(`REPROVA: ${errados} erro(s); nada foi gravado`);
    process.exit(1);
  }
  mkdirSync(SAIDA, { recursive: true });
  for (const [nome, copia] of copias) writeFileSync(path.join(SAIDA, `${nome}.html`), copia);
  console.log(`APROVA: ${copias.length} cópia(s) em ${SAIDA}/, cada troca uma vez, a cópia igual à tela fora delas, as fontes com o hash da linha de base`);
}
