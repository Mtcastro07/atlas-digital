// Estende o relevo da viagem ao sul de 23° S (03.12.2026, a decisão 99; a P7 do estudo da animação 3D na rolagem).
//
// O relevo da viagem (a grade, a máscara da costa e as curvas de nível, em ferramentas/viagem/dados/) veio do Copernicus
// DEM, de 22,45° S a 23,0° S e de 43,65° W a 42,55° W: a janela terminava na borda do ladrilho S23. Ao sul dela, a terra da
// Barra, do Recreio e de Guaratiba não existia nos dados, e, na descida sobre Niterói, o mar do disco aparecia no lugar
// dela, em linha reta. Esta ferramenta lê os dois ladrilhos do sul (S24 W044 e S24 W043, baixados do repositório público
// do Copernicus DEM na AWS) e acrescenta à janela as linhas de baixo, pelas mesmas regras das de cima, lidas nos dados:
//
//   a máscara da costa  1″ por pixel (o pixel do DEM); a terra é a altura acima de 0 (o mar do DEM é 0), desfocada num
//                       gaussiano de σ = 1,8 px (raio 4) e gravada de 0 a 255 (conferido nas linhas de hoje, abaixo)
//   a grade             um pixel do DEM a cada 6 (6″, ~171 × 184 m), sem média; a terra com no mínimo 1 m, o mar −1
//   a costa (nível 0)   o contorno da máscara em 127,5, na grade de 1″ (como a de hoje: segmentos de ~28 m)
//   as curvas           os contornos de 80 em 80 m numa grade de 2″ (a média de 2 × 2 pixels, o nó no centro do bloco),
//                       como as de hoje (segmentos de ~57 m); as de 20 m só valem a menos de 12 km da origem, onde a faixa
//                       nova é mar. Na emenda, cada ponta de curva antiga se liga à nova do mesmo nível a menos de 150 m
//
// As linhas de hoje não mudam: a grade, a máscara e as curvas antigas seguem bit a bit, e as novas entram depois delas.
// A ferramenta confere, antes de gravar, que a primeira linha do ladrilho repete a última da máscara (o encaixe das
// colunas) e que o desfoque refaz as linhas de hoje.
//
// Uso (os ladrilhos ficam fora do git, em material/dados/; o sharp lê o GeoTIFF):
//   node ferramentas/viagem/estender-relevo.mjs <S24_W044.tif> <S24_W043.tif> [--ate=<a latitude, padrão: a última terra + margem>]

import { readFileSync, writeFileSync } from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";

import sharp from "sharp";

const DADOS = "ferramentas/viagem/dados";
const SIGMA = 1.8;
const RAIO = 4;
const PASSO = 0.25; // as curvas em passos de 0,25 m (ferramentas/compactar-curvas.mjs)
const NIVEL = 80;
const DETALHE = { nivel: 20, raio: 12000 };
const EMENDA = 250; // m
const SUAVIZAR = 1.75; // o σ do gaussiano no relevo das curvas, em nós de 2″ (o giro das de hoje: 4,3° na mediana, 15,5° no p90)
const CONTEXTO = 24; // os nós de 2″ de hoje que entram na suavização da faixa nova

/** um GeoTIFF do Copernicus DEM: 3600 × 3600, o pixel (0, 0) no canto (PixelIsPoint) */
async function lerLadrilho(caminho) {
  const b = readFileSync(caminho);
  const le = b.toString("ascii", 0, 2) === "II";
  const u16 = (o) => (le ? b.readUInt16LE(o) : b.readUInt16BE(o));
  const u32 = (o) => (le ? b.readUInt32LE(o) : b.readUInt32BE(o));
  const f64 = (o) => (le ? b.readDoubleLE(o) : b.readDoubleBE(o));
  const ifd = u32(4);
  const tags = {};
  for (let k = 0; k < u16(ifd); k++) {
    const e = ifd + 2 + 12 * k;
    const tag = u16(e);
    const tipo = u16(e + 2);
    const cont = u32(e + 4);
    if (tipo !== 12 && tipo !== 3) continue;
    const tam = tipo === 12 ? 8 : 2;
    const off = cont * tam > 4 ? u32(e + 8) : e + 8;
    tags[tag] = Array.from({ length: Math.min(cont, 32) }, (_, i) => (tipo === 12 ? f64(off + 8 * i) : u16(off + 2 * i)));
  }
  const escala = tags[33550];
  const ponto = tags[33922];
  const { data, info } = await sharp(caminho).toColourspace("b-w").raw({ depth: "float" }).toBuffer({ resolveWithObject: true });
  if (info.channels !== 1 || info.width !== 3600 || info.height !== 3600) throw new Error(`${caminho}: ${info.width} × ${info.height} × ${info.channels}`);
  return { lon: ponto[3], lat: ponto[4], passo: escala[0], z: new Float32Array(data.buffer, data.byteOffset, 3600 * 3600) };
}

/** o gaussiano separável de σ e raio dados, num campo w × h (as bordas repetem o último valor) */
function desfocar(v, w, h, sigma = SIGMA, raio = RAIO) {
  const k = [];
  for (let d = -raio; d <= raio; d++) k.push(Math.exp(-(d * d) / (2 * sigma * sigma)));
  const s = k.reduce((a, b) => a + b, 0);
  for (let i = 0; i < k.length; i++) k[i] /= s;
  const t = new Float32Array(w * h);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      let a = 0;
      for (let d = -raio; d <= raio; d++) a += k[d + raio] * v[j * w + Math.min(w - 1, Math.max(0, i + d))];
      t[j * w + i] = a;
    }
  const o = new Float32Array(w * h);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      let a = 0;
      for (let d = -raio; d <= raio; d++) a += k[d + raio] * t[Math.min(h - 1, Math.max(0, j + d)) * w + i];
      o[j * w + i] = a;
    }
  return o;
}

/**
 * Os contornos (quadrados marchantes) do campo v (w × h) no nível z: os segmentos, em coordenadas (x, y) = (X0 + i·DX,
 * Y0 + j·DY) com o cruzamento interpolado, encadeados em linhas pelas pontas iguais.
 */
function contornos(v, w, h, z, X0, DX, Y0, DY) {
  const seg = [];
  const pt = (i0, j0, i1, j1) => {
    const a = v[j0 * w + i0];
    const b = v[j1 * w + i1];
    const t = (z - a) / (b - a);
    return [X0 + (i0 + t * (i1 - i0)) * DX, Y0 + (j0 + t * (j1 - j0)) * DY];
  };
  for (let j = 0; j < h - 1; j++)
    for (let i = 0; i < w - 1; i++) {
      const a = v[j * w + i] > z;
      const b = v[j * w + i + 1] > z;
      const c = v[(j + 1) * w + i + 1] > z;
      const d = v[(j + 1) * w + i] > z;
      const caso = (a ? 8 : 0) | (b ? 4 : 0) | (c ? 2 : 0) | (d ? 1 : 0);
      if (caso === 0 || caso === 15) continue;
      const cima = () => pt(i, j, i + 1, j);
      const dir = () => pt(i + 1, j, i + 1, j + 1);
      const baixo = () => pt(i, j + 1, i + 1, j + 1);
      const esq = () => pt(i, j, i, j + 1);
      const m = (v[j * w + i] + v[j * w + i + 1] + v[(j + 1) * w + i + 1] + v[(j + 1) * w + i]) / 4 > z;
      switch (caso) {
        case 1: case 14: seg.push([esq(), baixo()]); break;
        case 2: case 13: seg.push([baixo(), dir()]); break;
        case 3: case 12: seg.push([esq(), dir()]); break;
        case 4: case 11: seg.push([cima(), dir()]); break;
        case 6: case 9: seg.push([cima(), baixo()]); break;
        case 7: case 8: seg.push([esq(), cima()]); break;
        case 5: if (m) { seg.push([esq(), cima()], [baixo(), dir()]); } else { seg.push([esq(), baixo()], [cima(), dir()]); } break;
        case 10: if (m) { seg.push([cima(), dir()], [esq(), baixo()]); } else { seg.push([esq(), cima()], [baixo(), dir()]); } break;
      }
    }
  // o encadeamento: as pontas na grade de 0,25 m
  const q = (p) => `${Math.round(p[0] / PASSO)},${Math.round(p[1] / PASSO)}`;
  const nas = new Map();
  seg.forEach((s, k) => {
    for (const p of s) {
      const c = q(p);
      if (!nas.has(c)) nas.set(c, []);
      nas.get(c).push(k);
    }
  });
  const usado = new Uint8Array(seg.length);
  const andar = (k0, inicio) => {
    const pontos = [inicio];
    let k = k0;
    let c = q(inicio);
    while (k !== undefined && !usado[k]) {
      usado[k] = 1;
      const [p0, p1] = seg[k];
      const prox = q(p0) === c ? p1 : p0;
      pontos.push(prox);
      c = q(prox);
      k = (nas.get(c) ?? []).find((x) => !usado[x]);
    }
    return { z, pontos };
  };
  const linhas = [];
  for (const [c, lista] of nas)
    if (lista.length === 1 && !usado[lista[0]]) {
      const k = lista[0];
      linhas.push(andar(k, q(seg[k][0]) === c ? seg[k][0] : seg[k][1]));
    }
  for (let k = 0; k < seg.length; k++) if (!usado[k]) linhas.push(andar(k, seg[k][0]));
  return linhas;
}

/** as curvas no formato CRV1 (ferramentas/compactar-curvas.mjs; lidas em components/ilhas/viagem-motor.ts) */
function lerCurvas(buf) {
  const b = gunzipSync(buf);
  if (b.toString("ascii", 0, 4) !== "CRV1") throw new Error("curvas: não é CRV1");
  const nL = b.readUInt32LE(4);
  const passo = b.readFloatLE(12);
  const nN = b.readUInt8(16);
  const niveis = Array.from({ length: nN }, (_, i) => b.readFloatLE(17 + 4 * i));
  let o = 17 + 4 * nN;
  const u = () => {
    let v = 0;
    let m = 1;
    let c;
    do {
      c = b[o++];
      v += (c & 127) * m;
      m *= 128;
    } while (c & 128);
    return v;
  };
  const s = () => {
    const v = u();
    return v % 2 ? -(v + 1) / 2 : v / 2;
  };
  const linhas = [];
  let px = 0;
  let py = 0;
  for (let l = 0; l < nL; l++) {
    const z = niveis[u()];
    const n = u();
    let ax = px + s();
    let ay = py + s();
    px = ax;
    py = ay;
    const pontos = [[ax * passo, ay * passo]];
    for (let j = 1; j < n; j++) {
      ax += s();
      ay += s();
      pontos.push([ax * passo, ay * passo]);
    }
    linhas.push({ z, pontos });
  }
  return linhas;
}
function gravarCurvas(linhas) {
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
  const topo = Buffer.alloc(17 + niveis.length * 4);
  topo.write("CRV1", 0, "ascii");
  topo.writeUInt32LE(linhas.length, 4);
  topo.writeUInt32LE(pontos, 8);
  topo.writeFloatLE(PASSO, 12);
  topo.writeUInt8(niveis.length, 16);
  niveis.forEach((z, i) => topo.writeFloatLE(z, 17 + i * 4));
  return { gz: gzipSync(Buffer.concat([topo, Buffer.from(corpo)]), { level: 9 }), pontos, niveis: niveis.length };
}

async function principal() {
  const args = process.argv.slice(2);
  const caminhos = args.filter((a) => !a.startsWith("--"));
  const ate = Number(args.find((a) => a.startsWith("--ate="))?.slice(6)) || null;
  const suavizar = Number(args.find((a) => a.startsWith("--suavizar="))?.slice(11) ?? SUAVIZAR);
  const ensaio = args.includes("--ensaio");
  if (caminhos.length !== 2) {
    console.error("Uso: node ferramentas/viagem/estender-relevo.mjs <S24_W044.tif> <S24_W043.tif> [--ate=<latitude>]");
    process.exit(2);
  }
  const ladrilhos = await Promise.all(caminhos.map(lerLadrilho));
  ladrilhos.sort((a, b) => a.lon - b.lon);
  if (ladrilhos[0].lon !== -44 || ladrilhos[1].lon !== -43 || ladrilhos.some((l) => l.lat !== -23)) throw new Error("os ladrilhos esperados: S24 W044 e S24 W043");
  const POR_GRAU = Math.round(1 / ladrilhos[0].passo); // 3600

  // ---- a grade e a máscara de hoje
  const bruto = gunzipSync(readFileSync(`${DADOS}/relevo-grade.bin.gz`));
  const ab = bruto.buffer.slice(bruto.byteOffset, bruto.byteOffset + bruto.length);
  const cab = new Float32Array(ab.slice(0, 32));
  const [w, h, x0, y0, dx, dy, nC] = cab;
  if (nC !== 0) throw new Error("a grade com curvas dentro: esperado 0 (ferramentas/compactar-curvas.mjs)");
  const G = new Int16Array(ab, 32, w * h);
  const fim = 32 + w * h * 2;
  const mcab = new Float32Array(ab.slice(fim, fim + 24));
  const [mw, mh, mx0, my0, mdx, mdy] = mcab;
  const M = new Uint8Array(ab, fim + 24, mw * mh);
  if (w * 6 !== mw || h * 6 !== mh) throw new Error("a grade não é a máscara a cada 6 pixels");

  // a coluna 0 da máscara no ladrilho: a que faz a primeira linha do ladrilho repetir a última da máscara
  const alturaNo = (linha, col) => {
    const l = col < POR_GRAU ? ladrilhos[0] : ladrilhos[1];
    const c = col < POR_GRAU ? col : col - POR_GRAU;
    return c >= 0 && c < POR_GRAU && linha >= 0 && linha < POR_GRAU ? l.z[linha * POR_GRAU + c] : 0;
  };
  // Pelas passagens de terra para mar: as da última linha de hoje (o limiar) e as da primeira do ladrilho, a até 2 px
  // (linhas vizinhas, e a de hoje desfocada: os pixels iguais não bastam, a linha é quase toda mar)
  const passagens = (terra, n) => {
    const t = [];
    for (let i = 1; i < n; i++) if (terra(i) !== terra(i - 1)) t.push(i);
    return t;
  };
  const deHoje = passagens((i) => M[(mh - 1) * mw + i] >= 128, mw);
  // a janela já estendida termina no mar: sem costa na última linha, não há o que encaixar (a ferramenta roda uma vez)
  if (deHoje.length < 4) throw new Error("a última linha da máscara não tem costa: a janela já foi estendida (git restore ferramentas/viagem/dados/ para refazer)");
  const doLadrilho = passagens((i) => alturaNo(0, i) > 0, 2 * POR_GRAU);
  // os dois placares, coluna a coluna: os pixels iguais e as passagens que coincidem; o encaixe é o melhor dos dois juntos
  const encaixes = [];
  for (let c = 0; c + mw <= 2 * POR_GRAU; c++) {
    let iguais = 0;
    for (let i = 0; i < mw; i++) if ((M[(mh - 1) * mw + i] >= 128) === (alturaNo(0, i + c) > 0)) iguais++;
    let acertos = 0;
    for (const t of deHoje) if (doLadrilho.some((u) => Math.abs(u - c - t) <= 2)) acertos++;
    encaixes.push({ c, iguais, acertos });
  }
  const porPixels = [...encaixes].sort((x, y) => y.iguais - x.iguais)[0];
  const porPassagens = [...encaixes].sort((x, y) => y.acertos - x.acertos || y.iguais - x.iguais)[0];
  const C0 = porPixels.c;
  console.log(`o encaixe: a coluna 0 da máscara é a ${C0} do ladrilho (${(-44 + C0 / POR_GRAU).toFixed(4)}°); ${porPixels.iguais} de ${mw} pixels iguais, ${porPixels.acertos} de ${deHoje.length} passagens a até 2 px; o melhor pelas passagens: a coluna ${porPassagens.c}`);
  if (porPixels.iguais < 0.97 * mw || Math.abs(porPassagens.c - C0) > 1) throw new Error("a emenda não encaixa");

  // o desfoque confere: as linhas de baixo de hoje, refeitas da terra delas (o limiar), contra os valores gravados
  {
    const n = 200;
    const bin = new Float32Array(mw * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < mw; i++) bin[j * mw + i] = M[(mh - n + j) * mw + i] >= 128 ? 255 : 0;
    const d = desfocar(bin, mw, n);
    let soma = 0;
    let maior = 0;
    let cont = 0;
    for (let j = 10; j < n - 10; j++)
      for (let i = 10; i < mw - 10; i++) {
        const e = Math.abs(Math.round(d[j * mw + i]) - M[(mh - n + j) * mw + i]);
        soma += e;
        maior = Math.max(maior, e);
        cont++;
      }
    console.log(`o desfoque (σ ${SIGMA}) contra a máscara de hoje: erro médio ${(soma / cont).toFixed(3)}, maior ${maior} (de 255)`);
  }

  // ---- até onde: a última linha com terra nas colunas da janela, mais a margem do desfoque, em múltiplos de 6
  let ultimaTerra = 0;
  for (let r = 0; r < POR_GRAU; r++) for (let i = 0; i < mw; i += 1) if (alturaNo(r, i + C0) > 0) ultimaTerra = r;
  const linhasAte = ate ? Math.round((-23 - ate) * POR_GRAU) : ultimaTerra + 2 * RAIO + 6;
  const N = Math.ceil((linhasAte + 1) / 6) * 6; // as linhas novas da máscara
  console.log(`a última terra na linha ${ultimaTerra} do ladrilho (${(-23 - ultimaTerra / POR_GRAU).toFixed(4)}°); ${N} linhas novas, até ${(-23 - (N - 1) / POR_GRAU).toFixed(4)}°`);

  // ---- a máscara nova: a terra das linhas de baixo de hoje (o limiar) e das novas, desfocada; só as novas se gravam
  const ANTES = 2 * RAIO;
  const campo = new Float32Array(mw * (ANTES + N));
  for (let j = 0; j < ANTES; j++) for (let i = 0; i < mw; i++) campo[j * mw + i] = M[(mh - ANTES + j) * mw + i] >= 128 ? 255 : 0;
  for (let j = 0; j < N; j++) for (let i = 0; i < mw; i++) campo[(ANTES + j) * mw + i] = alturaNo(j, i + C0) > 0 ? 255 : 0;
  const desfocado = desfocar(campo, mw, ANTES + N);
  const novaM = new Uint8Array(mw * (mh + N));
  novaM.set(M);
  for (let j = 0; j < N; j++) for (let i = 0; i < mw; i++) novaM[(mh + j) * mw + i] = Math.max(0, Math.min(255, Math.round(desfocado[(ANTES + j) * mw + i])));

  // ---- a grade nova: um pixel a cada 6
  const nh = h + N / 6;
  const novaG = new Int16Array(w * nh);
  novaG.set(G);
  let altoNovo = 0;
  for (let j = 0; j < N / 6; j++)
    for (let i = 0; i < w; i++) {
      const z = alturaNo(6 * j, 6 * i + C0);
      novaG[(h + j) * w + i] = z > 0 ? Math.max(1, Math.round(z)) : -1;
      altoNovo = Math.max(altoNovo, z);
    }

  // ---- as curvas novas
  const antigas = lerCurvas(readFileSync(`${DADOS}/curvas.bin.gz`));
  // a costa: o contorno em 127,5 da máscara, da última linha de hoje para baixo (a linha de hoje é a mesma: encaixa)
  const faixa = new Float32Array(mw * (N + 1));
  for (let j = 0; j <= N; j++) for (let i = 0; i < mw; i++) faixa[j * mw + i] = novaM[(mh - 1 + j) * mw + i];
  const costa = contornos(faixa, mw, N + 1, 127.5, mx0, mdx, my0 + (mh - 1) * mdy, mdy).map((l) => ({ ...l, z: 0 }));
  // As curvas: a média de 2 × 2 pixels do DEM, o nó no centro do bloco, suavizada (as de hoje são lisas; o giro entre
  // segmentos, medido, bate com o gaussiano de SUAVIZAR). Para a suavização não inventar uma borda na emenda, a faixa
  // nova vai junto com as últimas linhas de hoje (CONTEXTO nós), refeitas da grade de 6″ por interpolação (até a linha 0
  // do ladrilho); contorna-se do último nó de hoje (a linha mh − 1,5 da máscara, onde as curvas antigas terminam) para
  // baixo, e cada ponta antiga liga à nova do mesmo nível, na mesma linha
  const w2 = mw / 2;
  const h2 = N / 2;
  const K = CONTEXTO;
  const campo2 = new Float32Array(w2 * (K + h2));
  const naGrade = (j6, i6) => {
    // a linha j6 da grade de 6″ (h: a linha 0 do ladrilho), a coluna i6; o mar, 0
    const i = Math.min(w - 1, Math.max(0, i6));
    if (j6 >= h) return Math.max(0, alturaNo(6 * (j6 - h), 6 * i + C0));
    const g = G[Math.max(0, j6) * w + i];
    return g < 0 ? 0 : g;
  };
  for (let r = 0; r < K; r++) {
    const yr = (mh - 2 * (K - r) + 0.5) / 6; // a linha do nó, em linhas da grade
    const j0 = Math.floor(yr);
    const fy = yr - j0;
    for (let c = 0; c < w2; c++) {
      const xc = (2 * c + 0.5) / 6;
      const i0 = Math.floor(xc);
      const fx = xc - i0;
      const v0 = naGrade(j0, i0) * (1 - fx) + naGrade(j0, i0 + 1) * fx;
      const v1 = naGrade(j0 + 1, i0) * (1 - fx) + naGrade(j0 + 1, i0 + 1) * fx;
      campo2[r * w2 + c] = v0 * (1 - fy) + v1 * fy;
    }
  }
  for (let j = 0; j < h2; j++)
    for (let i = 0; i < w2; i++) {
      let soma = 0;
      for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) soma += alturaNo(2 * j + a, 2 * i + b + C0);
      campo2[(K + j) * w2 + i] = soma / 4;
    }
  const liso2 = suavizar > 0 ? desfocar(campo2, w2, K + h2, suavizar, Math.ceil(3 * suavizar)) : campo2;
  const bloco = liso2.subarray((K - 1) * w2); // do último nó de hoje para baixo
  const hb = h2 + 1;
  const X2 = mx0 + 0.5 * mdx;
  const Y2 = my0 + (mh - 1.5) * mdy;
  const novas = [];
  const maisAlto = bloco.reduce((m, v) => Math.max(m, v), 0);
  for (let z = NIVEL; z <= maisAlto; z += NIVEL) novas.push(...contornos(bloco, w2, hb, z, X2, 2 * mdx, Y2, 2 * mdy));
  // as de 20 m, só perto da origem (como as de hoje)
  for (let z = DETALHE.nivel; z <= maisAlto; z += DETALHE.nivel) {
    if (z % NIVEL === 0) continue;
    for (const l of contornos(bloco, w2, hb, z, X2, 2 * mdx, Y2, 2 * mdy)) if (l.pontos.every((p) => Math.hypot(p[0], p[1]) <= DETALHE.raio)) novas.push(l);
  }
  // a emenda: a ponta de uma curva antiga na borda de hoje liga à ponta nova do mesmo nível mais perto, a menos de EMENDA
  const bordaAntiga = antigas.filter((l) => l.z > 0).reduce((m, l) => l.pontos.reduce((n, p) => Math.min(n, p[1]), m), Infinity);
  const pontasNovas = novas.flatMap((l, k) => [
    { k, p: l.pontos[0], z: l.z },
    { k, p: l.pontos.at(-1), z: l.z },
  ]).filter((e) => Math.abs(e.p[1] - Y2) < 1);
  let emendas = 0;
  const pontes = [];
  const usadas = new Set();
  for (const l of antigas) {
    if (l.z === 0) continue;
    for (const p of [l.pontos[0], l.pontos.at(-1)]) {
      if (Math.abs(p[1] - bordaAntiga) > 1) continue;
      let alvo = null;
      let d = EMENDA;
      for (const e of pontasNovas) {
        if (e.z !== l.z || usadas.has(e)) continue;
        const dd = Math.hypot(e.p[0] - p[0], e.p[1] - p[1]);
        if (dd < d) {
          d = dd;
          alvo = e;
        }
      }
      if (alvo) {
        usadas.add(alvo);
        pontes.push({ z: l.z, pontos: [p, alvo.p] });
        emendas++;
      }
    }
  }
  const pontasAntigas = antigas.filter((l) => l.z > 0).flatMap((l) => [l.pontos[0], l.pontos.at(-1)]).filter((p) => Math.abs(p[1] - bordaAntiga) <= 1).length;
  console.log(`as curvas novas: ${costa.length} da costa, ${novas.length} de nível (até ${Math.floor(maisAlto / NIVEL) * NIVEL} m); ${emendas} de ${pontasAntigas} pontas antigas ligadas na emenda`);

  if (ensaio) {
    const giro = (ls) => {
      const seg = [];
      const ang = [];
      for (const l of ls)
        for (let j = 1; j < l.pontos.length; j++) {
          const a = l.pontos[j - 1];
          const b = l.pontos[j];
          seg.push(Math.hypot(b[0] - a[0], b[1] - a[1]));
          if (j > 1) {
            const c = l.pontos[j - 2];
            let d = Math.abs(Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.atan2(a[1] - c[1], a[0] - c[0]));
            if (d > Math.PI) d = 2 * Math.PI - d;
            ang.push((d * 180) / Math.PI);
          }
        }
      seg.sort((x, y) => x - y);
      ang.sort((x, y) => x - y);
      const q = (v, p) => v[Math.floor(p * (v.length - 1))].toFixed(1);
      return `segmento ${q(seg, 0.5)} / ${q(seg, 0.9)} m; giro ${q(ang, 0.5)} / ${q(ang, 0.9)} graus (mediana / p90)`;
    };
    console.log(`ensaio, suavizar ${suavizar}: as novas, ${giro(novas.filter((l) => l.z % NIVEL === 0))}`);
    console.log(`               as de hoje ao sul da origem: ${giro(antigas.filter((l) => l.z > 0 && l.z % NIVEL === 0 && l.pontos[0][1] < 0))}`);
    return;
  }
  // ---- gravar
  const cabNovo = new Float32Array(cab);
  cabNovo[1] = nh;
  cabNovo[7] = Math.max(cab[7], altoNovo);
  const mcabNovo = new Float32Array(mcab);
  mcabNovo[1] = mh + N;
  const grade = Buffer.concat([Buffer.from(cabNovo.buffer), Buffer.from(novaG.buffer), Buffer.from(mcabNovo.buffer), Buffer.from(novaM.buffer)]);
  writeFileSync(`${DADOS}/relevo-grade.bin.gz`, gzipSync(grade, { level: 9 }));
  const curvas = gravarCurvas([...antigas, ...costa, ...novas, ...pontes]);
  writeFileSync(`${DADOS}/curvas.bin.gz`, curvas.gz);
  console.log(`relevo-grade.bin.gz: ${w} × ${nh} (a grade), ${mw} × ${mh + N} (a máscara); curvas.bin.gz: ${curvas.pontos} pontos, ${curvas.niveis} níveis, ${curvas.gz.length} B`);
}

await principal();
