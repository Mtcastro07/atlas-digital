// Separa as curvas de nível do relevo da viagem e as grava num formato compacto (01.12.2026, decisão 79).
//
// O relevo da viagem (relevo.bin.gz, 2,17 MB comprimido) levava a grade (219 KB), a máscara da costa (181 KB) e as curvas
// (1,77 MB): 242 716 segmentos em float32, cada um com as duas pontas e a altura repetida. As curvas eram 70% do download
// da viagem. Aqui elas viram linhas encadeadas (as pontas iguais se juntam: 1 362 linhas, 244 078 pontos), com as
// coordenadas em passos de 0,25 m (o erro máximo, 12,5 cm) e cada ponto como a diferença do anterior, em inteiros de
// tamanho variável. Nenhum segmento se perde (a contagem é conferida no fim).
//
// Entrada: ferramentas/viagem/relevo-fonte.bin.gz (o arquivo de antes, guardado como fonte).
// Saídas: ferramentas/viagem/dados/relevo-grade.bin.gz (a grade e a máscara, com 0 curvas no cabeçalho) e ferramentas/viagem/dados/curvas.bin.gz.
//
// O formato das curvas (antes do gzip), lido em components/ilhas/viagem-motor.ts (lerCurvas):
//   "CRV1" · uint32 linhas · uint32 pontos · float32 passo (m) · uint8 níveis · float32 × níveis (as alturas)
//   depois, por linha, em inteiros de tamanho variável (7 bits por byte; os com sinal em zigue-zague):
//   o índice da altura · o número de pontos · o primeiro ponto (diferença do primeiro da linha anterior) ·
//   cada ponto seguinte (diferença do anterior).
//
// Uso: node ferramentas/compactar-curvas.mjs

import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";

const FONTE = "ferramentas/viagem/relevo-fonte.bin.gz";
const PASSO = 0.25;

const bruto = gunzipSync(readFileSync(FONTE));
const cabecalho = new Float32Array(bruto.buffer.slice(bruto.byteOffset, bruto.byteOffset + 32));
const [w, h, , , , , nC] = cabecalho;
const inicioCurvas = 32 + w * h * 2;
const fimCurvas = inicioCurvas + nC * 24;
const C = new Float32Array(bruto.buffer.slice(bruto.byteOffset + inicioCurvas, bruto.byteOffset + fimCurvas));

// o relevo sem as curvas: o mesmo cabeçalho com 0 curvas, a grade e a máscara
const semCurvas = new Float32Array(cabecalho);
semCurvas[6] = 0;
const grade = Buffer.concat([Buffer.from(semCurvas.buffer), bruto.subarray(32, inicioCurvas), bruto.subarray(fimCurvas)]);
writeFileSync("ferramentas/viagem/dados/relevo-grade.bin.gz", gzipSync(grade, { level: 9 }));

// as linhas: cada segmento liga duas pontas; as pontas iguais (e da mesma altura) se encadeiam
const chave = (x, y) => `${x},${y}`;
const nasPontas = new Map();
for (let i = 0; i < nC; i++)
  for (const e of [0, 3]) {
    const k = chave(C[i * 6 + e], C[i * 6 + e + 1]);
    if (!nasPontas.has(k)) nasPontas.set(k, []);
    nasPontas.get(k).push(i);
  }
const usado = new Uint8Array(nC);
const outraPonta = (i, k) => (chave(C[i * 6], C[i * 6 + 1]) === k ? [C[i * 6 + 3], C[i * 6 + 4]] : [C[i * 6], C[i * 6 + 1]]);
function andar(i, inicio) {
  const z = C[i * 6 + 2];
  const pontos = [inicio];
  let atual = i;
  let k = chave(...inicio);
  while (atual !== undefined && !usado[atual]) {
    usado[atual] = 1;
    const proxima = outraPonta(atual, k);
    pontos.push(proxima);
    k = chave(...proxima);
    atual = (nasPontas.get(k) ?? []).find((j) => !usado[j] && C[j * 6 + 2] === z);
  }
  return { z, pontos };
}
const linhas = [];
// primeiro as que começam numa ponta solta; depois os anéis fechados
for (const [k, lista] of nasPontas)
  if (lista.length === 1 && !usado[lista[0]]) {
    const i = lista[0];
    linhas.push(andar(i, chave(C[i * 6], C[i * 6 + 1]) === k ? [C[i * 6], C[i * 6 + 1]] : [C[i * 6 + 3], C[i * 6 + 4]]));
  }
for (let i = 0; i < nC; i++) if (!usado[i]) linhas.push(andar(i, [C[i * 6], C[i * 6 + 1]]));
const segmentos = linhas.reduce((s, l) => s + l.pontos.length - 1, 0);
if (segmentos !== nC) throw new Error(`segmentos: ${segmentos}, esperados ${nC}`);

// em ordem espacial (faixas de 2 km em y, depois x): as diferenças ficam pequenas
linhas.sort((a, b) => Math.floor(a.pontos[0][1] / 2000) - Math.floor(b.pontos[0][1] / 2000) || a.pontos[0][0] - b.pontos[0][0]);
const niveis = [...new Set(linhas.map((l) => l.z))].sort((a, b) => a - b);
const indice = new Map(niveis.map((z, i) => [z, i]));

const corpo = [];
const inteiro = (u) => {
  do {
    let b = u % 128;
    u = Math.floor(u / 128);
    if (u) b |= 128;
    corpo.push(b);
  } while (u);
};
const comSinal = (v) => inteiro(v < 0 ? -v * 2 - 1 : v * 2);
let px = 0;
let py = 0;
let pontos = 0;
for (const l of linhas) {
  inteiro(indice.get(l.z));
  inteiro(l.pontos.length);
  pontos += l.pontos.length;
  let ax = Math.round(l.pontos[0][0] / PASSO);
  let ay = Math.round(l.pontos[0][1] / PASSO);
  comSinal(ax - px);
  comSinal(ay - py);
  px = ax;
  py = ay;
  for (let j = 1; j < l.pontos.length; j++) {
    const bx = Math.round(l.pontos[j][0] / PASSO);
    const by = Math.round(l.pontos[j][1] / PASSO);
    comSinal(bx - ax);
    comSinal(by - ay);
    ax = bx;
    ay = by;
  }
}
const topo = Buffer.alloc(4 + 4 + 4 + 4 + 1 + niveis.length * 4);
topo.write("CRV1", 0, "ascii");
topo.writeUInt32LE(linhas.length, 4);
topo.writeUInt32LE(pontos, 8);
topo.writeFloatLE(PASSO, 12);
topo.writeUInt8(niveis.length, 16);
niveis.forEach((z, i) => topo.writeFloatLE(z, 17 + i * 4));
const curvas = gzipSync(Buffer.concat([topo, Buffer.from(corpo)]), { level: 9 });
writeFileSync("ferramentas/viagem/dados/curvas.bin.gz", curvas);

console.log(`relevo-grade.bin.gz: ${readFileSync("ferramentas/viagem/dados/relevo-grade.bin.gz").length} B`);
console.log(`curvas.bin.gz: ${curvas.length} B (${linhas.length} linhas, ${pontos} pontos, ${segmentos} segmentos, ${niveis.length} alturas)`);
