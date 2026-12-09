// O globo que gira na capa (o protótipo da decisão 115, 08.12.2026): os dados dele, assados uma vez a partir dos do motor 3D
// (ferramentas/viagem/dados/globo.bin.gz, os mesmos que gravaram os quadros), para o shader de components/ilhas/viagem-giro.ts.
//
//   node ferramentas/viagem/assar-giro.mjs        → public/viagem/giro.bin.gz
//
// O arquivo: "GIR1"; uint32 nFaixas, nTrechos, nPontos; float32 a latitude da primeira faixa e o passo entre elas; as faixas
// (uint16 a linha, int16 o começo e o fim em centésimos de grau de longitude); os trechos da costa (uint16 os pontos de cada
// um) e os pontos (int16 longitude e latitude em centésimos de grau).
// A costa é a do nível de 0,04° do motor (a decisão 76: Douglas-Peucker em cada trecho contínuo), a que o quadro 0 usou nas
// duas gravações (13,6 px por grau na mesa e 11,4 no celular, entre 6 e 15). Os centésimos somam até 0,005° ao traço
// (0,07 px a 13,6 px por grau).
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const raiz = path.resolve(import.meta.dirname, "../..");
const b = zlib.gunzipSync(fs.readFileSync(path.join(raiz, "ferramentas/viagem/dados/globo.bin.gz")));
const ab = b.buffer.slice(b.byteOffset, b.byteOffset + b.length);
const [nF, nC] = new Uint32Array(ab, 0, 2);
const F = new Float32Array(ab, 8, nF * 3);
const C = new Float32Array(ab, 8 + nF * 12, nC * 4);

// ---- as faixas: a linha de cada uma numa grade de latitudes de passo fixo
const lats = [...new Set(Array.from({ length: nF }, (_, i) => F[i * 3]))].sort((a, c) => a - c);
const LAT0 = lats[0];
const PASSO = 0.42;
const faixas = [];
for (let i = 0; i < nF; i++) {
  const k = Math.round((F[i * 3] - LAT0) / PASSO);
  if (Math.abs(LAT0 + k * PASSO - F[i * 3]) > 1e-3) throw new Error(`a faixa ${i} fora da grade: ${F[i * 3]}`);
  const a = F[i * 3 + 1];
  const c = F[i * 3 + 2];
  if (!(a <= c) || a < -180.001 || c > 180.001) throw new Error(`a faixa ${i} com a longitude fora: ${a} ${c}`);
  faixas.push([k, Math.round(a * 100), Math.round(c * 100)]);
}
const linhas = Math.max(...faixas.map((f) => f[0])) + 1;

// ---- a costa no nível de 0,04° (simplificar, de components/ilhas/viagem-motor.ts)
function simplificar(n, x, y, tol) {
  if (n < 3) return Array.from({ length: n }, (_, k) => k);
  const fica = new Uint8Array(n);
  fica[0] = fica[n - 1] = 1;
  const pilha = [0, n - 1];
  while (pilha.length) {
    const bb = pilha.pop();
    const a = pilha.pop();
    const ax = x(a);
    const ay = y(a);
    const dx = x(bb) - ax;
    const dy = y(bb) - ay;
    const L = Math.hypot(dx, dy);
    let maior = 0;
    let qual = -1;
    for (let k = a + 1; k < bb; k++) {
      const d = L < 1e-9 ? Math.hypot(x(k) - ax, y(k) - ay) : Math.abs(dy * (x(k) - ax) - dx * (y(k) - ay)) / L;
      if (d > maior) {
        maior = d;
        qual = k;
      }
    }
    if (maior > tol) {
      fica[qual] = 1;
      pilha.push(a, qual, qual, bb);
    }
  }
  const r = [];
  for (let k = 0; k < n; k++) if (fica[k]) r.push(k);
  return r;
}
const trechos = [];
let ini = 0;
for (let i = 1; i <= nC; i++) {
  if (i < nC && C[i * 4] === C[i * 4 - 2] && C[i * 4 + 1] === C[i * 4 - 1]) continue;
  const n = i - ini + 1;
  const lon = (k) => (k < n - 1 ? C[(ini + k) * 4] : C[(i - 1) * 4 + 2]);
  const lat = (k) => (k < n - 1 ? C[(ini + k) * 4 + 1] : C[(i - 1) * 4 + 3]);
  const fica = simplificar(n, lon, lat, 0.04);
  trechos.push(fica.map((k) => [Math.round(lon(k) * 100), Math.round(lat(k) * 100)]));
  ini = i;
}
const nPontos = trechos.reduce((s, t) => s + t.length, 0);
const nSegmentos = nPontos - trechos.length;

// ---- o arquivo
const cab = 4 + 12 + 8;
const tamanho = cab + faixas.length * 6 + trechos.length * 2 + nPontos * 4;
const saida = Buffer.alloc(tamanho + (tamanho % 2));
saida.write("GIR1", 0, "latin1");
saida.writeUInt32LE(faixas.length, 4);
saida.writeUInt32LE(trechos.length, 8);
saida.writeUInt32LE(nPontos, 12);
saida.writeFloatLE(LAT0, 16);
saida.writeFloatLE(PASSO, 20);
let o = cab;
for (const [k, a, c] of faixas) {
  saida.writeUInt16LE(k, o);
  saida.writeInt16LE(a, o + 2);
  saida.writeInt16LE(c, o + 4);
  o += 6;
}
for (const t of trechos) {
  saida.writeUInt16LE(t.length, o);
  o += 2;
}
for (const t of trechos)
  for (const [x, y] of t) {
    saida.writeInt16LE(x, o);
    saida.writeInt16LE(y, o + 2);
    o += 4;
  }
const gz = zlib.gzipSync(saida, { level: 9 });
fs.writeFileSync(path.join(raiz, "public/viagem/giro.bin.gz"), gz);
console.log(`faixas ${faixas.length} em ${linhas} linhas (de ${LAT0.toFixed(2)}°, passo ${PASSO}°); costa ${trechos.length} trechos, ${nSegmentos} segmentos; ${saida.length} bytes, ${gz.length} em gzip`);
