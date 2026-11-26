// ferramentas/resumir-teste.mjs — o resumo do teste de cinco segundos e das palavras, com os limites do passo 6.3
// (producao/esteira/04-direcao-de-arte.md; desde 10.11.2026, a lacuna G4 de
// producao/estudos/2026-11-10-limitantes-de-design/correcoes/06-F-G-ferramentas-e-lacunas.md). Lê os CSV que o
// ferramentas/teste-de-cinco-segundos.html baixou, um por pessoa, pede a quem conduz que marque cada resposta livre
// ("acertou o ofício e o público?", "lembrou um elemento? qual?") e imprime:
//   - quantas acertam o ofício e o público nos cinco segundos (o limite: quatro das cinco);
//   - a média de palavras do conjunto desejado (o limite: três das cinco, na média);
//   - a palavra negativa escolhida por mais de uma pessoa (o limite: nenhuma);
//   - a mediana da pergunta da dor (o limite: 6 ou mais);
//   - quantas lembram um elemento, e quais (o teste de memória do passo 6.1, acréscimo 1).
// Grava <pasta>/resumo.md, que entra na página da medida do caderno, e <pasta>/marcas.json, com as marcas de quem
// conduz (na volta, não se pergunta de novo o que já está marcado). Só o Node, sem dependência e sem rede; nada sai da
// máquina. A pasta fica em material/, fora do git.
//
// Uso (na raiz do site):
//   node ferramentas/resumir-teste.mjs [--pasta=material/direcao/teste] [--marcas=<arquivo.json>]
// As marcas, sem perguntar (por exemplo, de outra sessão): { "P1": { "acertou": true, "elemento": "o título" }, ... };
// "elemento": "" quando a pessoa não lembrou nada. Sai com 1 se algum limite não se cumpre, com 2 se não há CSV.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline/promises";

const argumentos = process.argv.slice(2);
const op = (n) => argumentos.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const PASTA = path.resolve(op("pasta") ?? "material/direcao/teste");
const ARQUIVO_DAS_MARCAS = path.resolve(op("marcas") ?? path.join(PASTA, "marcas.json"));
const br = (n, casas = 1) => n.toFixed(casas).replace(".", ",");

/** O CSV (RFC 4180) em linhas de células: aspas duplas, aspas escapadas, vírgula e quebra de linha dentro da célula. */
export function lerCsv(texto) {
  const linhas = [];
  let linha = [], celula = "", aspas = false;
  const t = texto.replace(/^﻿/, "");
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (aspas) {
      if (c === '"' && t[i + 1] === '"') { celula += '"'; i++; }
      else if (c === '"') aspas = false;
      else celula += c;
    } else if (c === '"') aspas = true;
    else if (c === ",") { linha.push(celula); celula = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && t[i + 1] === "\n") i++;
      linha.push(celula); linhas.push(linha); linha = []; celula = "";
    } else celula += c;
  }
  if (celula || linha.length) { linha.push(celula); linhas.push(linha); }
  return linhas.filter((l) => l.some((c) => c !== ""));
}

/** Uma pessoa: os campos e as cinco palavras com a classe de cada uma. */
export function lerPessoa(texto, nome = "") {
  const [cabecalho, ...linhas] = lerCsv(texto);
  if (!cabecalho || cabecalho[0] !== "campo") throw new Error(`${nome}: não é um CSV do teste (a primeira linha deveria ser "campo,valor,classe")`);
  const pessoa = { arquivo: nome, palavras: [] };
  for (const [campo, valor, classe] of linhas) {
    if (campo === "palavra") pessoa.palavras.push({ palavra: valor, classe });
    else pessoa[campo] = valor;
  }
  if (!pessoa.pessoa) throw new Error(`${nome}: sem o código da pessoa`);
  if (pessoa.palavras.length !== 5) throw new Error(`${nome}: ${pessoa.palavras.length} palavras escolhidas; o teste pede 5`);
  pessoa.dor = Number(pessoa.dor);
  return pessoa;
}

const mediana = (v) => {
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** Os números do passo 6.3, das pessoas e das marcas. */
export function resumir(pessoas, marcas) {
  const n = pessoas.length;
  const acertos = pessoas.filter((p) => marcas[p.pessoa]?.acertou === true).length;
  const lembraram = pessoas.filter((p) => (marcas[p.pessoa]?.elemento ?? "").trim());
  const desejadas = pessoas.map((p) => p.palavras.filter((w) => w.classe === "desejada").length);
  const mediaDesejadas = desejadas.reduce((a, b) => a + b, 0) / n;
  const negativas = new Map();
  for (const p of pessoas) for (const w of p.palavras) if (w.classe === "negativa") negativas.set(w.palavra, (negativas.get(w.palavra) ?? 0) + 1);
  const negativasRepetidas = [...negativas].filter(([, q]) => q > 1);
  const dores = pessoas.map((p) => p.dor).filter((d) => Number.isFinite(d) && d >= 1 && d <= 7);
  const medianaDor = dores.length ? mediana(dores) : NaN;
  // O limite é de quatro das cinco; com outro número de pessoas, a mesma proporção (80%), arredondada para cima.
  const acertosPedidos = Math.ceil(n * 0.8);
  const limites = [
    { nome: "acertam o ofício e o público nos cinco segundos", valor: `${acertos} de ${n}`, meta: `${acertosPedidos} de ${n}`, ok: acertos >= acertosPedidos },
    { nome: "palavras do conjunto desejado, na média", valor: br(mediaDesejadas), meta: "3 ou mais", ok: mediaDesejadas >= 3 },
    { nome: "palavra negativa escolhida por mais de uma pessoa", valor: negativasRepetidas.length ? negativasRepetidas.map(([w, q]) => `"${w}" (${q})`).join(", ") : "nenhuma", meta: "nenhuma", ok: negativasRepetidas.length === 0 },
    { nome: "a pergunta da dor, a mediana (de 1 a 7)", valor: Number.isFinite(medianaDor) ? br(medianaDor) : "sem resposta", meta: "6 ou mais", ok: medianaDor >= 6 },
  ];
  return { n, acertos, lembraram: lembraram.map((p) => ({ pessoa: p.pessoa, elemento: marcas[p.pessoa].elemento })), desejadas, negativas: [...negativas], dores, limites };
}

function textoDoResumo(pessoas, marcas, r) {
  const capas = [...new Set(pessoas.map((p) => p.capa))];
  const datas = [...new Set(pessoas.map((p) => p.data))];
  const tempos = pessoas.map((p) => Number(p.tempo_ms)).filter(Number.isFinite);
  const l = [];
  l.push("# O teste de cinco segundos e das palavras: o resumo", "");
  l.push(`- **A capa:** ${capas.join(", ")} · **as datas:** ${datas.join(", ")} · **as pessoas:** ${r.n}${r.n !== 5 ? " (o passo 6.3 pede cinco)" : ""}`);
  if (tempos.length) l.push(`- **O tempo real da capa na tela:** de ${br(Math.min(...tempos) / 1000, 2)} a ${br(Math.max(...tempos) / 1000, 2)} s`);
  l.push(`- **Gerado por** \`ferramentas/resumir-teste.mjs\` em ${new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" })}; as marcas de quem conduz em \`marcas.json\``, "");
  l.push("## Os limites (`producao/esteira/04-direcao-de-arte.md`, passo 6.3)", "", "| O quê | O resultado | O limite | Cumpre |", "|---|---|---|---|");
  for (const x of r.limites) l.push(`| ${x.nome} | ${x.valor} | ${x.meta} | ${x.ok ? "sim" : "**não**"} |`);
  l.push("", `**O teste de memória** (passo 6.1, acréscimo 1): ${r.lembraram.length} de ${r.n} lembram um elemento${r.lembraram.length ? `: ${r.lembraram.map((x) => `${x.pessoa}, "${x.elemento}"`).join("; ")}` : ""}. Quem não lembra nada aponta uma capa a refazer.`, "");
  l.push("## Pessoa a pessoa", "", "| Pessoa | O que é | Para quem | O que faria | Acertou | O elemento lembrado | As cinco palavras | A dor |", "|---|---|---|---|---|---|---|---|");
  const cel = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\s+/g, " ").trim();
  for (const p of pessoas) {
    const m = marcas[p.pessoa] ?? {};
    l.push(`| ${p.pessoa} | ${cel(p.o_que_e)} | ${cel(p.para_quem)} | ${cel(p.o_que_faria)} | ${m.acertou ? "sim" : "não"} | ${cel(m.elemento) || "nada"} | ${p.palavras.map((w) => `${w.palavra} (${w.classe})`).join(", ")} | ${p.dor} |`);
  }
  l.push("", "Cinco pessoas não fazem estatística, mas pegam o erro grosso: o teste calibra a direção e não prova a conversão (passo 6.3, \"Objetivo\"). Nenhum nome nem dado de saúde: as pessoas estão pelo código.", "");
  return l.join("\n");
}

// ---------- a ferramenta ----------

const executado = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename);
if (executado) {
  if (!existsSync(PASTA)) {
    console.error(`resumir-teste: a pasta ${path.relative(process.cwd(), PASTA)} não existe. Mova para ela os CSV do teste (teste-P<n>-<data>.csv).`);
    process.exit(2);
  }
  const arquivos = readdirSync(PASTA).filter((f) => /^teste-.+\.csv$/i.test(f)).sort();
  if (!arquivos.length) {
    console.error(`resumir-teste: nenhum teste-*.csv em ${path.relative(process.cwd(), PASTA)}.`);
    process.exit(2);
  }
  const pessoas = arquivos.map((f) => lerPessoa(readFileSync(path.join(PASTA, f), "utf8"), f));
  const repetidas = pessoas.map((p) => p.pessoa).filter((c, i, l) => l.indexOf(c) !== i);
  if (repetidas.length) {
    console.error(`resumir-teste: o código ${[...new Set(repetidas)].join(", ")} aparece em mais de um CSV; cada pessoa, um código.`);
    process.exit(2);
  }
  const marcas = existsSync(ARQUIVO_DAS_MARCAS) ? JSON.parse(readFileSync(ARQUIVO_DAS_MARCAS, "utf8")) : {};
  const faltam = pessoas.filter((p) => typeof marcas[p.pessoa]?.acertou !== "boolean" || typeof marcas[p.pessoa]?.elemento !== "string");
  if (faltam.length) {
    if (!process.stdin.isTTY) {
      console.error(`resumir-teste: faltam as marcas de ${faltam.map((p) => p.pessoa).join(", ")}, e não há terminal para perguntar. Passe --marcas=<arquivo.json> ou rode num terminal.`);
      process.exit(2);
    }
    // As linhas pelo iterador, e não pelo rl.question: a resposta digitada antes da pergunta não se perde.
    const rl = createInterface({ input: process.stdin, terminal: false });
    const linhas = rl[Symbol.asyncIterator]();
    const perguntar = async (texto) => {
      process.stdout.write(texto);
      const { value, done } = await linhas.next();
      if (done) { console.error("\nresumir-teste: a entrada acabou antes das marcas; nada foi gravado."); process.exit(2); }
      return value;
    };
    for (const p of faltam) {
      console.log(`\n${p.pessoa}\n  O que é este site? ${p.o_que_e || "(em branco)"}\n  Para quem é? ${p.para_quem || "(em branco)"}\n  O que faria a seguir? ${p.o_que_faria || "(em branco)"}\n  Que elemento lembra? ${p.elemento_lembrado || "(em branco)"}`);
      let acertou;
      while (acertou === undefined) {
        const r = (await perguntar("  Acertou o ofício e o público? (s/n) ")).trim().toLowerCase();
        if (["s", "sim"].includes(r)) acertou = true;
        else if (["n", "não", "nao"].includes(r)) acertou = false;
      }
      const elemento = (await perguntar("  Lembrou um elemento da capa? Qual (em branco, se nada)? ")).trim();
      marcas[p.pessoa] = { acertou, elemento };
    }
    rl.close();
    writeFileSync(ARQUIVO_DAS_MARCAS, JSON.stringify(marcas, null, 2) + "\n");
  }
  const r = resumir(pessoas, marcas);
  const destino = path.join(PASTA, "resumo.md");
  writeFileSync(destino, textoDoResumo(pessoas, marcas, r));
  console.log(`\n${r.n} pessoa(s):`);
  for (const x of r.limites) console.log(`  ${x.ok ? "ok " : "NÃO"}  ${x.nome}: ${x.valor} (o limite: ${x.meta})`);
  console.log(`  ·    lembram um elemento: ${r.lembraram.length} de ${r.n}`);
  console.log(`\nO resumo em ${path.relative(process.cwd(), destino)}.`);
  process.exitCode = r.limites.every((x) => x.ok) ? 0 : 1;
}
