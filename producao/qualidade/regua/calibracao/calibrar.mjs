// A calibração da régua dos quadros com as técnicas (qualidade/regua/calibracao/README.md; a lacuna L12 de
// producao/estudos/2026-11-10-limitantes-de-design/). Desde 10.11.2026. Serve as páginas de calibracao/paginas/ (as
// nativas, sem pacote) ou as de um site de calibração já servido (--base), mede cada par leve e pesada pela régua dos
// quadros (o gesto rolagem, a mediana de --vezes) e diz se o critério da porta separa as duas: o limiar vale quando
// todas as leves passam e todas as pesadas reprovam. Grava calibracao.json na pasta corrente.
//
// Uso, da raiz do kit ou do site (o Chrome e a rede pedem o sandbox desligado):
//   node producao/qualidade/regua/calibracao/calibrar.mjs [--perfil=celular4 --perfil=mesa] [--vezes=3] [--porta=3290]
//   node producao/qualidade/regua/calibracao/calibrar.mjs --base=http://localhost:3100 --par=gsap-scrub:/c/gsap-scrub,/c/gsap-scrub-pesada
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";

const aqui = import.meta.dirname;
const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const varias = (nome) => argumentos.filter((a) => a.startsWith(`--${nome}=`)).map((a) => a.slice(nome.length + 3));
const PERFIS = varias("perfil").length ? varias("perfil") : ["celular4", "mesa"];
const VEZES = opcao("vezes") ?? "3";
const PORTA = Number(opcao("porta") ?? 3290);
const PARES = varias("par").length
  ? varias("par").map((p) => { const [nome, caminhos] = p.split(":"); const [leve, pesada] = caminhos.split(","); return { nome, leve, pesada }; })
  : [
      { nome: "css-rolagem", leve: "/css-rolagem-leve.html", pesada: "/css-rolagem-pesada.html" },
      { nome: "presa-css", leve: "/presa-leve.html", pesada: "/presa-pesada.html" },
    ];

let servidor = null;
let base = opcao("base");
if (!base) {
  servidor = createServer((q, r) => {
    const arquivo = path.join(aqui, "paginas", path.basename(new URL(q.url, "http://x").pathname));
    if (!existsSync(arquivo)) return r.writeHead(404).end();
    r.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(readFileSync(arquivo));
  }).listen(PORTA, "127.0.0.1");
  base = `http://127.0.0.1:${PORTA}`;
}

const resultado = { quando: new Date().toISOString(), base, perfis: PERFIS, vezes: Number(VEZES), pares: [] };
try {
  for (const par of PARES) {
    for (const perfil of PERFIS) {
      // Assíncrono: o servidor das páginas roda neste mesmo processo e não pode ficar parado à espera da régua.
      const medir = (pagina) =>
        new Promise((pronto) => {
          const filho = spawn(process.execPath, [path.join(aqui, "..", "quadros.mjs"), `--base=${base}`, `--pagina=${pagina}`, `--perfil=${perfil}`, "--gesto=rolagem", `--vezes=${VEZES}`]);
          let erro = "";
          filho.stderr.on("data", (d) => (erro += d));
          filho.on("close", () => {
            const relatorio = JSON.parse(readFileSync(path.join(".regua", "quadros.json"), "utf8"));
            const m = relatorio.medidas[0];
            const falhou = !m || m.mediana.emDia == null;
            pronto(falhou ? { erro: (m?.vezes?.find((v) => v.erro)?.erro ?? erro.split("\n").slice(-3).join(" ")).slice(0, 160) } : { resultado: m.resultado, emDia: m.mediana.emDia, p95: m.mediana.p95, pior: m.mediana.pior, ocupacao: m.mediana.ocupacao, gpuP95Ms: m.mediana.gpuP95Ms, chrome: relatorio.maquina.chrome });
          });
        });
      const leve = await medir(par.leve);
      const pesada = await medir(par.pesada);
      const separa = leve.resultado === "aprova" && pesada.resultado === "reprova";
      resultado.pares.push({ tecnica: par.nome, perfil, leve, pesada, separa });
      const linha = (m) => (m.erro ? `erro (${m.erro})` : `${(m.emDia * 100).toFixed(1)}% em dia, p95 ${m.p95}, pior ${m.pior} batidas, GPU p95 ${m.gpuP95Ms} ms — ${m.resultado}`);
      console.log(`${par.nome} · ${perfil}\n  a leve:   ${linha(leve)}\n  a pesada: ${linha(pesada)}\n  ${separa ? "o critério da porta SEPARA as duas" : "o critério da porta NÃO separa as duas: a régua não discrimina esta técnica neste perfil"}`);
    }
  }
} finally {
  servidor?.close();
}
writeFileSync("calibracao.json", JSON.stringify(resultado, null, 2));
console.log("\nGravado em calibracao.json. O limiar vale quando todas as leves passam em pelo menos 9 de 10 sessões e todas as pesadas reprovam (README.md).");
