// Autoconferência dos blocos da política de conteúdo (producao/esteira/13-tecnologia-e-estrutura.md, seção 5.4;
// producao/qualidade/02-regua.md, bloco 5). Desde 10.11.2026.
//
// Um servidor node:http local serve autoconferencia-politica.html com o cabeçalho Content-Security-Policy de cada caso,
// montado pela mesma função do site (ferramentas/politica.mjs), e a página roda cinco sondas: o WebAssembly.compile de um
// módulo mínimo; um Worker de Blob; o mesmo worker compilando o WASM (o worker de blob: herda a política do documento);
// o fetch e o <img> de uma imagem em blob:; um MediaSource ligado a um <video> por blob:. Os casos:
//   (a) a política da base: as cinco recusadas, cada violação com a pista do bloco certo (pista-da-politica.mjs);
//   (b) a base com os quatro blocos: as cinco passam, sem violação;
//   (c) cada bloco sozinho: só a sua sonda passa (e o worker com o WASM pede os dois, wasm e worker-blob);
//   (d) o bloco desconhecido para a montagem;
//   (e) nenhuma política montada tem http fora da frame-ancestors, nem 'unsafe-eval'.
// Roda no Chrome instalado como porta (sai com 1 se falhar) e no Firefox e no WebKit do Playwright como aviso, quando
// instalados (o piso de navegadores de 13-tecnologia-e-estrutura.md, seção 1).
//
// Uso: node producao/qualidade/regua/autoconferencia-politica.mjs   (no kit)
//      node ferramentas/regua/autoconferencia-politica.mjs          (no site; acha ferramentas/politica.mjs)
//      --politica=<caminho de politica.mjs>                          (outro lugar)
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium, firefox, webkit } from "playwright";
import { pistaDaPolitica } from "./pista-da-politica.mjs";

const indicado = process.argv.find((a) => a.startsWith("--politica="))?.slice(11);
const candidatos = [indicado, path.join(import.meta.dirname, "../politica.mjs"), path.join(import.meta.dirname, "../../base/ferramentas/politica.mjs")].filter(Boolean);
const arquivoDaPolitica = candidatos.find((c) => existsSync(c));
if (!arquivoDaPolitica) {
  console.error(`autoconferencia-politica: não achei politica.mjs (procurei em ${candidatos.join(", ")}); use --politica=<caminho>`);
  process.exit(2);
}
const { BLOCOS, montarPolitica } = await import(pathToFileURL(path.resolve(arquivoDaPolitica)).href);
const dominio = "exemplo.com.br";
const BLOCOS_NOMES = Object.keys(BLOCOS);
const SONDAS = ["wasm", "worker", "worker-wasm", "imagem", "video"];
// A sonda que cada bloco destrava sozinho, e o bloco que a pista deve indicar quando ela é recusada na base.
const SONDA_DO_BLOCO = { wasm: "wasm", "worker-blob": "worker", "imagem-blob": "imagem", "video-fluxo": "video" };
const PISTA_DA_SONDA = { wasm: "wasm", worker: "worker-blob", "worker-wasm": "worker-blob", imagem: "imagem-blob", video: "video-fluxo" };

// (d) e (e): a montagem, sem navegador.
assert.throws(() => montarPolitica({ dominio, tecnicas: ["webgpu"] }), /desconhecida/, "(d) o bloco desconhecido para a montagem");
for (const tecnicas of [[], ...BLOCOS_NOMES.map((b) => [b]), BLOCOS_NOMES]) {
  const p = montarPolitica({ dominio, tecnicas });
  assert.doesNotMatch(p.split("; ").filter((d) => !d.startsWith("frame-ancestors")).join("; "), /https?:/, `(e) domínio de fora com ${tecnicas.join(", ") || "a base"}`);
  assert.doesNotMatch(p, /'unsafe-eval'/, "(e) nunca 'unsafe-eval'");
}

const CASOS = {
  base: [],
  todos: BLOCOS_NOMES,
  ...Object.fromEntries(BLOCOS_NOMES.map((b) => [`so-${b}`, [b]])),
  "wasm-e-worker": ["wasm", "worker-blob"],
};
const html = readFileSync(path.join(import.meta.dirname, "autoconferencia-politica.html"));
const servidor = createServer((pedido, resposta) => {
  const caso = new URL(pedido.url, "http://local").searchParams.get("caso") ?? "base";
  resposta.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy": montarPolitica({ dominio, tecnicas: CASOS[caso] ?? [] }),
    "Cache-Control": "no-store",
  });
  resposta.end(html);
});
await new Promise((r) => servidor.listen(0, "127.0.0.1", r));
const ENDERECO = `http://127.0.0.1:${servidor.address().port}/`;

/** Roda os casos num navegador e devolve a lista de discrepâncias. */
async function conferir(tipo, opcoes) {
  const erros = [];
  const navegador = await tipo.launch(opcoes);
  try {
    for (const [caso, tecnicas] of Object.entries(CASOS)) {
      const pagina = await navegador.newPage();
      await pagina.goto(`${ENDERECO}?caso=${caso}`);
      const sondas = await pagina.evaluate(() => window.__sondas);
      await pagina.waitForTimeout(150); // a violação chega por evento, às vezes depois da recusa
      const violacoes = await pagina.evaluate(() => window.__violacoes);
      await pagina.close();
      const resumo = SONDAS.map((s) => `${s}: ${sondas[s]}`).join("; ");
      console.log(`  ${caso.padEnd(16)} ${resumo}`);
      for (const s of SONDAS) {
        if (/^sem MediaSource/.test(sondas[s])) continue;
        const destravada = tecnicas.some((t) => SONDA_DO_BLOCO[t] === s) || (s === "worker-wasm" && tecnicas.includes("wasm") && tecnicas.includes("worker-blob"));
        const passou = sondas[s] === "passa";
        if (destravada !== passou) erros.push(`${caso}: a sonda ${s} ${passou ? "passou sem o bloco" : `foi recusada com o bloco (${sondas[s]})`}`);
      }
      if (caso === "todos" && violacoes.length) erros.push(`todos: violação com os quatro blocos (${violacoes.map((v) => v.join(" ← ")).join("; ")})`);
      if (caso === "base") {
        // Cada sonda recusada tem de gerar ao menos uma violação com a pista do bloco certo.
        const pistas = violacoes.map(([d, b]) => pistaDaPolitica(d, b));
        for (const s of SONDAS) {
          if (sondas[s] === "passa" || /^sem MediaSource/.test(sondas[s])) continue;
          const bloco = PISTA_DA_SONDA[s];
          if (!pistas.some((p) => p.includes(`"${bloco}"`))) erros.push(`base: nenhuma violação com a pista do bloco "${bloco}" para a sonda ${s} (as violações: ${violacoes.map((v) => v.join(" ← ")).join("; ") || "nenhuma"})`);
        }
        console.log(`  ${"".padEnd(16)} as violações: ${violacoes.map((v) => v.join(" ← ")).join("; ")}`);
      }
    }
  } finally {
    await navegador.close();
  }
  return erros;
}

let falhou = false;
for (const [nome, tipo, opcoes, porta] of [
  ["Chrome (porta)", chromium, { channel: "chrome" }, true],
  ["Firefox do Playwright (aviso)", firefox, {}, false],
  ["WebKit do Playwright (aviso)", webkit, {}, false],
]) {
  console.log(`\n${nome}`);
  let erros;
  try {
    erros = await conferir(tipo, opcoes);
  } catch (e) {
    if (porta) throw e;
    console.log(`  aviso: não rodou (${String(e.message).split("\n")[0]}); instale com npx playwright install ${tipo.name()}`);
    continue;
  }
  for (const e of erros) console.log(`  ${porta ? "FALHA" : "aviso"}  ${e}`);
  if (!erros.length) console.log("  os casos conferem");
  if (porta && erros.length) falhou = true;
}
servidor.close();
if (falhou) {
  console.error("\nautoconferência da política: FALHOU no Chrome");
  process.exit(1);
}
console.log(`\nautoconferência da política: ${Object.keys(CASOS).length} casos × ${SONDAS.length} sondas no Chrome, mais a montagem (d, e), conferidos`);
