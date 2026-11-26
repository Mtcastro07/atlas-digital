"use client";

// O motor do início (o contrato da construção, seção 4.14): o protótipo N5 (direcao/prototipos/n5/inicio.html, o terceiro
// script), portado, com a redução de N4-reducao.md (seção 4.2) e a passada quieta (a regra 2.1 de N4-quieta.md). Os nove
// efeitos: (1) o giro do globo em 24 passos de 15°, de 100 ms, os três últimos de 170, 250 e 340 ms, sem interpolação
// (desde a parte Z, 25.11.2026, o giro perpétuo também na mesa, como no celular: VOLTA, abaixo);
// (2) o meridiano da frente aceso a cada passo; (3) o pouso do ponto (scale de 0,4 a 1) e do rótulo "Niterói"; (4) o
// desdobrar do globo na carta, na rolagem da capa aos Destaques, sem seção presa; (5) a carta contínua até os Passos, que
// se apaga antes do Orçamento; (6) o ponto de bronze, um só, que narra a régua, o trilho, a rota do Orçamento (a parte
// C) e o Fim; (7) o cabeçalho é da parte S; (8) o relevo do Fim, que crescia uma vez a partir do ponto e, desde
// 20.11.2026 (o pedido do condutor), fica parado e à vista, sem o motor; (9) o D23, que trazia à frente o cartão da
// estação ativa nos Passos, saiu em 22.11.2026 (a parte R): os Passos são o itinerário de traço único (o esboço A da
// mesa 5), e o ponto anda sobre a linha dele, com o trecho andado em bronze. Saem o contador, a luz que chega, o letreiro,
// o enrolar e a faixa de luz. A carta é a mancha lisa (a regra 2.1): a costa macia, sem hachura, sem contorno.
// O porte: o canvas (z 1) e o ponto (z 3) são fixos e vão por portal para o <body> (a caixa de EntradaDaPagina tem
// transform); o canvas fica entre o fundo das cenas e as peças delas (z 2), como no N5, e só pinta linhas e manchas. O
// pôster nasce visível (é o LCP): o primeiro quadro (o 0, que tem a orientação do 24) é o próprio pôster, que só sai, por
// opacidade, no primeiro passo do giro e no desdobrar, e volta no quadro 24 parado, depois do pouso (o canvas e o SVG
// rasterizam a gravura um pouco diferente: assim, parada, a capa é a tela). Parado (movimento reduzido, a chave "Reduzir movimento", a pausa),
// nada roda e valem os pôsteres. Abaixo de 1024 px (a parte E, 24.11.2026; a tela c1), só o giro da capa (desde a parte U, o
// globo inteiro abaixo do título, sem a máscara; desde a parte W, o giro perpétuo, em velocidade constante, desde a entrada),
// sem o desdobrar nem o ponto que narra; com a capa fora da tela, o laço descansa. A geometria (public/carta/geo.json) se
// baixa, na mesa, depois do load, ociosa; no celular, logo depois da hidratação, em prioridade baixa; e só com o
// movimento ligado. No DOM, só transform e opacity; o canvas redesenha só na
// rolagem e durante o giro, e para depois dos Passos.

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { EVENTO_DO_MOVIMENTO, menosMovimento } from "@/lib/menos-movimento";

import css from "./carta-viva.module.css";

type Ponto = { x: number; y: number };
type Geo = { faixas: number[]; costa: number[][] };
type Anel = { n: number; lat: Float32Array; dl: Float32Array; sl: Float32Array; cl: Float32Array; so: Float32Array; co: Float32Array; lon?: number | null; forte?: number };

const RAD = Math.PI / 180;
const NIT = { lat: -(22 + 53 / 60), lon: -(43 + 6 / 60) }; // 22°53′ S · 43°06′ O (conteudo/site.ts, figuras.coordenadas)
const LON_FINAL = -36;
const PHI0 = 12 * RAD;
const sP = Math.sin(PHI0);
const cP = Math.cos(PHI0);
const Ln = Math.hypot(-0.8, 0.42, 0.42);
const L = [-0.8 / Ln, 0.42 / Ln, 0.42 / Ln]; // a luz rasante da 03
const NIV = 10;
// O giro perpétuo, uma volta a cada 24 s, a partir da orientação do pôster (no celular, desde a parte W, 24.11.2026;
// decisoes.md, item 17; na mesa, desde a parte Z, 25.11.2026, item 20, no lugar dos 24 passos de 15° e do pouso): o ponto
// e "Niterói" acompanham o globo e só aparecem quando ele passa pela frente (o lugar da tela).
const VOLTA = 24000;
const SEAM = -169 - NIT.lon; // a costura da carta no estreito de Bering
const CREME = "#f3efec";
const NAVY = "#0f2a47";
// A carta das telas: 20 px por grau nos Destaques (Niterói no ponto da régua) e 224/15 nos Passos (Niterói na estação 01).
const S_DESTAQUES = 20;
const S_PASSOS = 224 / 15;
// A mancha (a regra 2.1): navy a 4,5% na névoa, creme a 5% no navy, com a costa macia (o desfoque de 3,5 px a 20 px/grau).
const ALFA_MANCHA = { escuro: 0.05, claro: 0.045 };
// Mais luz no globo da capa (a parte AA, 25.11.2026; decisoes.md, item 23: "dê mais luz a ele", sem crescer): o ganho da
// hachura da terra, da costa e do limbo aceso, e a luz do corpo da esfera. No celular, o globo menor (decisão 15) tem
// traços mais finos e lia como marca-d'água: o ganho é maior. O texto por cima continua ≥ 4,5:1 (a máscara e o véu).
// base: o piso somado à hachura (o lado da sombra não some); sombra: a força da sombra própria da esfera.
const LUZ = {
  mesa: { terra: 1.3, base: 0, traco: 1.1, limbo: 1.35, corpo: 1.3, sombra: 1 },
  celular: { terra: 2.3, base: 0.14, traco: 1.35, limbo: 1.6, corpo: 1.5, sombra: 0.7 },
};
// A mancha pré-desenhada numa folha só, em plate carrée, de −70° a 130° de Niterói e de 55° N a 65° S, a 8 px por grau.
const BS = 8;
const DL0 = -70;
const DL1 = 130;
const LAT_N = 55;
const LAT_S = -65;
// O ponto na rota do Orçamento: a fração de cada trecho em que ele fica parado na estação.
const PLATO = 0.4;
// O itinerário dos Passos (o esboço A da mesa 5): o raio dos dois cantos do traço; a rolagem, menos o topo da cena, em
// que o ponto para em cada estação (o paralelo a 760, 630, 500 e 370 px numa janela de 900); a saída, da 04 ao pé.
const RAIO = 40;
const RS = [-232, -102, 28, 158];
const SAIDA = [RS[3] + 40, RS[3] + 320];
// Niterói na carta dos Passos (public/carta/04-passos.svg, 1440 × 900): a âncora da mancha, que não segue as estações.
const NIT_PASSOS = { x: 384, y: 768 };
// A máscara da capa (o halo aprovado: a hachura rareia atrás do texto), copiada de direcao/telas-quietas/01-capa.html.
// Desde a parte D (24.11.2026), as palavras do título novo ("O rascunho do seu site em 24h"), medidas no site servido
// (a borda esquerda e a linha de base de cada palavra, na coordenada do globo), na mesa e no celular.
const MASCARA = {
  rareia: { m: [102.91, 66.4, 0, -10.88], paradas: [[0, 0.22], [0.6, 0.22], [1, 1]] as const },
  clareiras: [
    { x: -80.25, y: -5.76, w: 160.51, h: 29.31, r: 14.66, a: 0.9, sd: 5.76 },
    { x: 11.39, y: 28.48, w: 72.56, h: 20.8, r: 10.4, a: 1, sd: 4.48 },
  ],
  palavras: [
    ["O", -75.27, -41.6],
    ["rascunho", -48.49, -41.6],
    ["do", -122.56, -16],
    ["seu", -83.72, -16],
    ["site", -30.02, -16],
    ["em", 25.75, -16],
    ["24h", 73.11, -16],
  ] as const,
  corpo: 25.6,
  espaco: -0.77,
  traco: 3.2,
  macio: 0.45,
  luz: -30.3, // o centro da luz da esfera, em y
  costa: 0.66,
};
// A do celular, de direcao/telas-quietas/c1-capa-celular.html (a parte E, 24.11.2026): o título em duas linhas sobre o
// globo de 598 px, a luz mais alta e a costa a 0,5, como a tela.
const MASCARA_CELULAR = {
  rareia: { m: [83.69, 67.83, 0, -10.09], paradas: [[0, 0.22], [0.7, 0.22], [1, 1]] as const },
  clareiras: [
    { x: -57.74, y: -28.87, w: 115.47, h: 27.78, r: 13.89, a: 0.9, sd: 6.26 },
    { x: -36.33, y: 29.57, w: 72.66, h: 22.26, r: 11.13, a: 1, sd: 4.87 },
  ],
  palavras: [
    ["O", -54.6, -51.34],
    ["rascunho", -38.54, -51.34],
    ["do", 36.08, -51.34],
    ["seu", -59.67, -36.76],
    ["site", -28.34, -36.76],
    ["em", 4.13, -36.76],
    ["24h", 31.9, -36.76],
  ] as const,
  corpo: 14.57,
  espaco: -0.44,
  traco: 3.6,
  macio: 0.45,
  luz: -44,
  costa: 0.5,
};

const cl = (v: number) => Math.min(1, Math.max(0, v));
const ss = (a: number, b: number, v: number) => {
  const t = cl((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** A curva da marca (--ease-atlas, cubic-bezier(.22, 1, .36, 1)). */
const curva = (() => {
  const [x1, y1, x2, y2] = [0.22, 1, 0.36, 1];
  const bx = (t: number) => 3 * x1 * t * (1 - t) ** 2 + 3 * x2 * t * t * (1 - t) + t ** 3;
  const by = (t: number) => 3 * y1 * t * (1 - t) ** 2 + 3 * y2 * t * t * (1 - t) + t ** 3;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 24; i++) {
      const m = (lo + hi) / 2;
      if (bx(m) < x) lo = m;
      else hi = m;
    }
    return by((lo + hi) / 2);
  };
})();
/** A velocidade em trapézio: arranca e para macio, constante no meio (o ponto não dispara nas travessias). */
const trapezio = (x: number, a = 0.2) => {
  x = cl(x);
  const v = 1 / (1 - a);
  return x < a ? (v * x * x) / (2 * a) : x > 1 - a ? 1 - (v * (1 - x) ** 2) / (2 * a) : v * (x - a / 2);
};
/** De parada em parada, com um patamar em cada uma (PLATO do trecho, metade de cada lado). */
const paradas = (xs: number[], f: number) => {
  const n = xs.length - 1;
  const p = cl(f) * n;
  const i = Math.min(n - 1, Math.floor(p));
  return lerp(xs[i], xs[i + 1], ss(PLATO / 2, 1 - PLATO / 2, p - i));
};
/** O índice contínuo de 0 a n − 1 entre as chaves de rolagem, com parada em cada uma (a derivada zera na chave). */
const etapa = (v: number, chaves: number[]) => {
  if (v <= chaves[0]) return 0;
  for (let i = 1; i < chaves.length; i++) if (v <= chaves[i]) return i - 1 + ss(chaves[i - 1], chaves[i], v);
  return chaves.length - 1;
};
const polilinha = (pts: Ponto[], f: number): Ponto => {
  const seg: number[] = [];
  let tot = 0;
  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    seg.push(l);
    tot += l;
  }
  let d = cl(f) * tot;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const u = seg[i] ? cl(d / seg[i]) : 1;
      return { x: lerp(pts[i].x, pts[i + 1].x, u), y: lerp(pts[i].y, pts[i + 1].y, u) };
    }
    d -= seg[i];
  }
  return pts[pts.length - 1];
};
const smin = (a: number, b: number, k = 24) => {
  const m = Math.min(a, b);
  return m - k * Math.log(Math.exp((m - a) / k) + Math.exp((m - b) / k));
};
const norm = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;
const dlNit = (lon: number) => {
  let d = lon - NIT.lon;
  while (d < SEAM) d += 360;
  while (d >= SEAM + 360) d -= 360;
  return d;
};
const orto = (lat: number, lon: number, l0: number) => {
  const f = lat * RAD;
  const d = (lon - l0) * RAD;
  const cf = Math.cos(f);
  const sf = Math.sin(f);
  const cd = Math.cos(d);
  return { x: cf * Math.sin(d), y: cP * sf - sP * cf * cd, z: sP * sf + cP * cf * cd };
};
const luzDe = (x: number, y: number, z: number) => x * L[0] + y * L[1] + z * L[2];
const tom = (x: number, y: number, z: number) => {
  const t = Math.min(1, Math.max(0, (luzDe(x, y, z) + 0.05) / 0.85)) ** 1.25;
  return Math.min(NIV - 1, Math.floor(t * (0.45 + 0.55 * Math.sqrt(Math.max(0, z))) * NIV));
};
const opac = (n: number) => 0.14 + 0.84 * (n / (NIV - 1)) ** 0.85;
const polo = (lat: number) => Math.min(1, Math.max(0, (67 - lat) / (67 - 58))); // a calota: a gravura some de 58° a 67° N
/** De 1 (Niterói exatamente na frente) a 0 (a 12° dela): o ponto acende a cada volta, ao passar pela frente (a parte AA,
 * 25.11.2026; decisoes.md, item 23: "faça com que ele volte a acender"). */
const acende = (lon: number) => 1 - ss(0, 12, Math.abs(norm(lon - LON_FINAL)));
/** De 1 (Niterói no lugar da tela) a 0 (a mais de 32° dele): o ponto e o rótulo só se mostram perto da frente. */
const perto = (lon: number) => 1 - ss(18, 32, Math.abs(norm(lon - LON_FINAL)));

/**
 * O ponto subsolar na hora dada, em graus: a declinação e a equação do tempo pela série de Spencer (a da NOAA, com erro
 * abaixo de 0,5°, sem rede). O dia e a noite reais sobre o globo (a parte AF, 25.11.2026; decisoes.md, itens 28 e 29: a
 * adição 15): a noite na hora em que a página abre.
 */
function subsolar(d: Date) {
  const inicioDoAno = Date.UTC(d.getUTCFullYear(), 0, 1);
  const horas = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600;
  const g = ((2 * Math.PI) / 365) * (Math.floor((d.getTime() - inicioDoAno) / 864e5) + (horas - 12) / 24);
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const eqt = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  return { lat: dec / RAD, lon: norm(-15 * (horas - 12 + eqt / 60)) };
}
/** Da noite (0) ao dia (1), pelo cosseno da distância ao ponto subsolar; a hachura da noite fica a 40%. */
const luzDoDia = (c: number) => 0.4 + 0.6 * ss(-0.1, 0.05, c);

function anel(lons: ArrayLike<number>, lats: ArrayLike<number>): Anel {
  const n = lons.length;
  const o: Anel = { n, lat: Float32Array.from(lats), dl: new Float32Array(n), sl: new Float32Array(n), cl: new Float32Array(n), so: new Float32Array(n), co: new Float32Array(n) };
  for (let k = 0; k < n; k++) {
    o.dl[k] = dlNit(lons[k]);
    o.sl[k] = Math.sin(lats[k] * RAD);
    o.cl[k] = Math.cos(lats[k] * RAD);
    o.so[k] = Math.sin(lons[k] * RAD);
    o.co[k] = Math.cos(lons[k] * RAD);
  }
  return o;
}

/** A geometria pronta (as faixas da hachura, a costa e a grade com senos e cossenos) e a mancha pré-desenhada. */
function preparar(G: Geo) {
  const nF = G.faixas.length / 3;
  const fLat = new Float32Array(nF);
  const fA = new Float32Array(nF);
  const fB = new Float32Array(nF);
  const fJ = new Int32Array(nF);
  const fSin = new Float32Array(nF);
  const fCos = new Float32Array(nF);
  const fPolo = new Float32Array(nF);
  for (let i = 0; i < nF; i++) {
    const j = G.faixas[3 * i];
    fJ[i] = j;
    fLat[i] = -89.79 + 0.14 * j;
    fA[i] = G.faixas[3 * i + 1];
    fB[i] = G.faixas[3 * i + 2];
    fSin[i] = Math.sin(fLat[i] * RAD);
    fCos[i] = Math.cos(fLat[i] * RAD);
    fPolo[i] = polo(fLat[i]);
  }
  const aneis = G.costa.map((r) => {
    const lons: number[] = [];
    const lats: number[] = [];
    for (let k = 0; k < r.length; k += 2) {
      lons.push(r[k]);
      lats.push(r[k + 1]);
    }
    return anel(lons, lats);
  });
  const grade: Anel[] = [];
  for (let lon = -180; lon < 180; lon += 15) {
    const lons: number[] = [];
    const lats: number[] = [];
    for (let lat = -90; lat <= 76; lat += 2) {
      lons.push(lon);
      lats.push(Math.min(lat, 75));
    }
    grade.push(Object.assign(anel(lons, lats), { lon, forte: lon % 90 === 0 ? 1.45 : 1 }));
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const lons: number[] = [];
    const lats: number[] = [];
    for (let lon = -180; lon <= 180; lon += 2) {
      lons.push(lon);
      lats.push(lat);
    }
    grade.push(Object.assign(anel(lons, lats), { lon: null, forte: lat === 0 ? 1.2 : 1 }));
  }
  // A mancha: as faixas da hachura (todas, de 0,14°) unidas num preenchimento só, branco e opaco, e desfocadas como a
  // costa macia das cartas em SVG (o tom e o alfa entram no desenho de cada quadro).
  const largura = (DL1 - DL0) * BS;
  const altura = (LAT_N - LAT_S) * BS;
  const cru = document.createElement("canvas");
  cru.width = largura;
  cru.height = altura;
  const g = cru.getContext("2d")!;
  g.fillStyle = "#fff";
  g.beginPath();
  for (let i = 0; i < nF; i++) {
    const lat = fLat[i];
    if (lat > LAT_N + 1 || lat < LAT_S - 1) continue;
    let a = dlNit(fA[i]);
    let b = dlNit(fB[i]);
    if (b < a) b += 360;
    b = Math.min(b, SEAM + 360);
    if (b < DL0 || a > DL1) continue;
    a = Math.max(a, DL0 - 1);
    b = Math.min(b, DL1 + 1);
    g.rect((a - DL0) * BS, (LAT_N - lat - 0.075) * BS, (b - a) * BS, 0.15 * BS);
  }
  g.fill();
  const mancha = document.createElement("canvas");
  mancha.width = largura;
  mancha.height = altura;
  const m = mancha.getContext("2d")!;
  m.filter = `blur(${((3.5 * BS) / S_DESTAQUES).toFixed(2)}px)`;
  m.drawImage(cru, 0, 0);
  // A mancha já tingida nas duas tintas (a fluidez, 20.11.2026): o quadro a desenha direto, recortada por faixa, sem a
  // folha intermediária da tela inteira (eram quatro passadas de tela inteira por quadro, a dpr 2, e a GPU saturava).
  const tingir = (cor: string) => {
    const c = document.createElement("canvas");
    c.width = largura;
    c.height = altura;
    const t = c.getContext("2d")!;
    t.drawImage(mancha, 0, 0);
    t.globalCompositeOperation = "source-atop";
    t.fillStyle = cor;
    t.fillRect(0, 0, largura, altura);
    return c;
  };
  return { nF, fLat, fA, fB, fJ, fSin, fCos, fPolo, aneis, grade, mancha, tinta: { creme: tingir(CREME), navy: tingir(NAVY) } };
}

/** A geometria preparada, guardada entre as visitas a / (a volta pela navegação não baixa nem prepara de novo). */
let geoGuardada: ReturnType<typeof preparar> | null = null;

type Medidas = {
  W: number;
  H: number;
  T: { destaques: number; passos: number; orcamento: number; fim: number };
  /** A rolagem máxima da página (em janelas altas, fica antes da chegada ao Fim). */
  fimDaRolagem: number;
  faixas: [number, number, boolean][];
  C0: Ponto;
  K: number;
  R: number;
  G0: Ponto;
  regua: Ponto;
  /** Niterói na carta dos Passos, na coordenada da página. */
  niteroi: Ponto;
  it: Itinerario;
  rota: Ponto[];
  marco: Ponto | null;
  margem: number;
};
/**
 * O traço dos Passos, na coordenada da página: a vertical de entrada (x = XV, do alto da cena, T, ao canto), o paralelo
 * (y = LY, de X0, a estação 01, a X1) e a vertical de saída (x = X1 + RAIO, até o pé, PE). As distâncias sobre o traço
 * contam do alto da cena: L1 (a entrada), LC (um canto), LH (o paralelo), L2 (a saída); D1, a estação 01; DFIM, o pé.
 */
type Itinerario = { T: number; PE: number; XV: number; X0: number; X1: number; LY: number; xs: number[]; L1: number; LC: number; LH: number; L2: number; D1: number; DFIM: number };

function iniciar(canvas: HTMLCanvasElement, narrador: HTMLDivElement) {
  const html = document.documentElement;
  const mesa = window.matchMedia("(min-width: 64rem)");
  const ctx = canvas.getContext("2d")!;
  const camada = document.createElement("canvas");
  const lx = camada.getContext("2d")!;
  const claro = narrador.querySelector<HTMLElement>("[data-tom-do-ponto='claro']");
  // o acender do ponto na frente: o brilho por opacidade e o corpo do ponto por escala (só transform e opacity), escritos só
  // quando mudam
  const brilho = narrador.querySelector<HTMLElement>("[data-brilho]");
  const corpoDoPonto = narrador.firstElementChild as HTMLElement | null;
  let aceso = -1;
  const acender = (a: number) => {
    const v = Math.round(a * 100) / 100;
    if (v === aceso) return;
    aceso = v;
    if (brilho) brilho.style.opacity = v ? String(v) : "";
    if (corpoDoPonto) corpoDoPonto.style.transform = v ? `scale(${(1 + 0.3 * v).toFixed(3)})` : "";
  };
  const rotulo = document.querySelector<HTMLElement>("[data-carta='rotulo']");
  const poster = document.querySelector<HTMLElement>("[data-carta='poster']");
  const pilha = document.querySelector<HTMLElement>("[data-carta='pilha']");
  // as peças do itinerário que o quadro move (só transform e opacity): o andado (a entrada, o canto, o paralelo, o canto,
  // a saída), a luz, e, por etapa, a tinta do título, o bronze do número e o miolo de passagem
  const todas = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
  const andado = todas("[data-carta-cena='passos'] [data-carta='andado']");
  const luz = document.querySelector<HTMLElement>("[data-carta-cena='passos'] [data-carta='luz']");
  const tinta = todas("[data-carta='pilha'] [data-carta='tinta']");
  const passagem = todas("[data-carta-cena='passos'] [data-carta='passagem']");
  const escritos = new Map<string, string>();
  /** Escreve só o que mudou: fora da cena, os valores ficam no estado da borda, e nada se escreve. */
  const por = (el: HTMLElement | null | undefined, k: number, prop: "transform" | "opacity", v: string) => {
    if (!el) return;
    const ch = prop + k;
    if (escritos.get(ch) === v) return;
    escritos.set(ch, v);
    el.style[prop] = v;
  };

  let geo: ReturnType<typeof preparar> | null = null;
  type Balde = { a: number; w: number; p: Path2D; comum: boolean };
  // O globo parado na capa (o giro, t = 0): a hachura e a costa só mudam com o passo, e não a cada quadro. Os traços do
  // passo ficam guardados, e o quadro só refaz a grade (o meridiano aceso muda de força dentro do passo).
  let guardado: { lon0: number; x: number; y: number; K: number; R: number; W: number; H: number; baldes: Map<number, Balde> } | null = null;
  let M: Medidas | null = null;
  let furos: HTMLCanvasElement | null = null;
  let dpr = 1;
  let pedido = 0;
  let carregando = false;
  let vivo = false;
  let ativa = 0;
  let cartaLimpa = false;
  let desligado = false;

  const q = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s);
  const parado = () => menosMovimento() || html.classList.contains("ambiente-pausado");
  // o giro: o tempo girado (só conta com o globo girando à vista) e o último quadro (null: o laço descansou)
  let girado = 0;
  let ultimo: number | null = null;
  // O dia e a noite na hora em que a página abre (a adição 15): o ponto subsolar, fixo durante a visita.
  const sol = subsolar(new Date());
  const senoSol = Math.sin(sol.lat * RAD);
  const cossenoSol = Math.cos(sol.lat * RAD);
  /** O fio de luz: o círculo a 0,03 do terminador, do lado do dia, em pares (latitude, longitude), de 3 em 3°, fechado. */
  const terminador = (() => {
    const lo = sol.lon * RAD;
    const S = [cossenoSol * Math.cos(lo), cossenoSol * Math.sin(lo), senoSol];
    const U = [-Math.sin(lo), Math.cos(lo), 0];
    const V = [-senoSol * Math.cos(lo), -senoSol * Math.sin(lo), cossenoSol];
    const r = Math.sqrt(1 - 0.03 * 0.03);
    const pares: number[] = [];
    for (let g = 0; g <= 360; g += 3) {
      const c = Math.cos(g * RAD) * r;
      const s = Math.sin(g * RAD) * r;
      const P = [0, 1, 2].map((i) => 0.03 * S[i] + c * U[i] + s * V[i]);
      pares.push(Math.asin(P[2]) / RAD, Math.atan2(P[1], P[0]) / RAD);
    }
    return pares;
  })();
  // O globo ao dedo e ao ponteiro (a parte AF; a adição 12). No celular: os graus somados pelo dedo e pela inércia ao giro
  // (arrasto), a velocidade da inércia (em graus por ms), o toque em curso e a volta a Niterói, que termina com o ponto aceso,
  // parado por um instante (segura), antes de o giro seguir. Na mesa: a volta do globo para o lado do ponteiro (inclina, em
  // graus, que persegue o alvo).
  let arrasto = 0;
  let inercia = 0;
  let toque: { id: number; x: number; y: number; t: number; gira: boolean } | null = null;
  let volta: { de: number; t0: number } | null = null;
  let segura = 0;
  let inclina = 0;
  let alvoInclina = 0;
  // a caixa do globo na página, no celular (o canvas só a cobre); null na mesa, onde o canvas cobre a tela
  let caixaCel: { x: number; y: number; w: number; h: number } | null = null;
  let mascara: typeof MASCARA | typeof MASCARA_CELULAR = MASCARA;
  const pagina = (el: Element) => {
    const r = el.getBoundingClientRect();
    return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height };
  };
  const centro = (el: Element): Ponto => {
    const r = pagina(el);
    return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
  };

  // ---- as medidas, do DOM (nunca coordenadas fixas): no começo, no resize e quando o leiaute muda ----
  function medir() {
    const poster = q("[data-carta='poster']");
    const capa = q("[data-carta-cena='capa']");
    const destaques = q("[data-carta-cena='destaques']");
    const passos = q("[data-carta-cena='passos']");
    const fim = q("[data-carta-cena='fim']");
    const orcamento = document.getElementById("orcamento");
    const pReg = q("[data-carta='ponto-da-regua']");
    if (!poster || !capa || !destaques || !passos || !fim || !pReg) return null;
    const W = window.innerWidth;
    const H = window.innerHeight;
    const T = {
      destaques: pagina(destaques).y,
      passos: pagina(passos).y,
      orcamento: orcamento ? pagina(orcamento).y : pagina(passos).y + passos.getBoundingClientRect().height,
      fim: pagina(fim).y,
    };
    const faixas: [number, number, boolean][] = [...document.querySelectorAll("main section[data-tom]")].map((s) => {
      const r = pagina(s);
      return [r.y, r.y + r.h, s.getAttribute("data-tom") === "escuro"];
    });
    const caixa = pagina(poster);
    const K = caixa.w / 208;
    const R = 100 * K;
    const C0 = { x: caixa.x + caixa.w / 2, y: caixa.y + caixa.h / 2 };
    const g0 = orto(NIT.lat, NIT.lon, LON_FINAL);
    const G0 = { x: C0.x + R * g0.x, y: C0.y - R * g0.y };
    const regua = centro(pReg);
    const cartaP = q("[data-carta-cena='passos'] [data-carta='carta']");
    const cp = cartaP ? pagina(cartaP) : { x: (W - 1440) / 2, y: T.passos, w: 1440, h: 900 };
    const niteroi = { x: cp.x + (NIT_PASSOS.x * cp.w) / 1440, y: cp.y + (NIT_PASSOS.y * cp.h) / 900 };
    // o itinerário, das peças do traço (as variáveis de passos.module.css)
    const xs = [...document.querySelectorAll("[data-estacao-do-trilho]")].map((e) => centro(e).x).sort((a, b) => a - b);
    const entrada = q("[data-carta='entrada']");
    const par = q("[data-carta='paralelo']");
    const pePassos = T.passos + passos.getBoundingClientRect().height;
    const X0 = xs[0] ?? regua.x + RAIO;
    const XV = entrada ? centro(entrada).x : X0 - RAIO;
    const X1 = par ? pagina(par).x + pagina(par).w : X0 + 1024;
    const LY = par ? centro(par).y : T.passos + 528;
    const L1 = LY - RAIO - T.passos;
    const LC = (Math.PI * RAIO) / 2;
    const LH = X1 - X0;
    const L2 = pePassos - (LY + RAIO);
    const it: Itinerario = { T: T.passos, PE: pePassos, XV, X0, X1, LY, xs: xs.length === 4 ? xs : [0, 1, 2, 3].map((k) => X0 + (LH / 4) * k), L1, LC, LH, L2, D1: L1 + LC, DFIM: L1 + 2 * LC + LH + L2 };
    const rota = [...document.querySelectorAll("[data-ancora='rota'] > li[data-estacao]")].map((li) => {
      const r = pagina(li);
      return { x: r.x + 12, y: r.y + r.h / 2 };
    });
    const pFim = q("[data-carta='ponto-do-fim']");
    const marco = pFim ? centro(pFim) : null;
    const margem = (rota.length ? rota[0].x - 12 : (W - 1040) / 2) - 50;


    // A máscara da capa, na coordenada da página (a capa começa no alto), numa folha da largura da janela.
    const fx = document.createElement("canvas");
    fx.width = W;
    fx.height = Math.ceil(T.destaques);
    const g = fx.getContext("2d")!;
    const P = (x: number, y: number): [number, number] => [C0.x + x * K, C0.y + y * K];
    mascara = mesa.matches ? MASCARA : MASCARA_CELULAR;
    const { m: mt, paradas: ps } = mascara.rareia;
    g.save();
    g.translate(...P(0, mt[3]));
    g.scale(mt[0] * K, mt[1] * K);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (const [o, a] of ps) gr.addColorStop(o, `rgba(0,0,0,${1 - a})`);
    g.fillStyle = gr;
    g.fillRect(-4, -4, 8, 8);
    g.restore();
    for (const c of mascara.clareiras) {
      const [x, y] = P(c.x, c.y);
      g.filter = `blur(${c.sd * K}px)`;
      g.fillStyle = `rgba(0,0,0,${c.a})`;
      g.beginPath();
      g.roundRect(x, y, c.w * K, c.h * K, c.r * K);
      g.fill();
    }
    const h1 = q("[data-ancora='capa-titulo']");
    const familia = h1 ? getComputedStyle(h1).fontFamily : '"Archivo Black"';
    g.filter = `blur(${mascara.macio * K}px)`;
    g.fillStyle = g.strokeStyle = "#000";
    g.lineJoin = "round";
    g.font = `400 ${mascara.corpo * K}px ${familia}`;
    (g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${mascara.espaco * K}px`;
    g.lineWidth = mascara.traco * K;
    for (const [palavra, x0, y0] of mascara.palavras) {
      const [x, y] = P(x0, y0);
      g.fillText(palavra, x, y);
      g.strokeText(palavra, x, y);
    }
    // no celular, desde a parte U, o globo inteiro fica abaixo do título: sem a máscara (o véu do CSS cuida do lide)
    furos = mesa.matches ? fx : null;
    const fimDaRolagem = document.documentElement.scrollHeight - H;
    return { W, H, T, fimDaRolagem, faixas, C0, K, R, G0, regua, niteroi, it, rota, marco, margem } satisfies Medidas;
  }

  function dimensionar() {
    if (!M) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    // No celular (a parte X, 24.11.2026; decisoes.md, item 18): o canvas é só a caixa do globo, posta na página sobre a
    // capa (absolute no <body>), e rola com ela pela rolagem nativa; nenhum script move o globo. Fixo na tela, como na
    // mesa, o globo vinha atrás da rolagem de inércia do iOS, que corre fora do script, e travava.
    const f = 16;
    caixaCel = mesa.matches ? null : { x: Math.floor(M.C0.x - M.R - f), y: Math.floor(M.C0.y - M.R - f), w: Math.ceil(2 * (M.R + f)), h: Math.ceil(2 * (M.R + f)) };
    const w = caixaCel ? caixaCel.w : M.W;
    const h = caixaCel ? caixaCel.h : M.H;
    for (const c of [canvas, camada]) {
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
    }
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    canvas.style.left = caixaCel ? `${caixaCel.x}px` : "";
    canvas.style.top = caixaCel ? `${caixaCel.y}px` : "";
  }

  const escuroEm = (py: number) => {
    if (!M) return true;
    for (const [a, b, e] of M.faixas) if (py >= a && py < b) return e;
    return true; // o fundo da página: o navy
  };

  // ---- o desenho de um quadro ----
  type Estado = { y: number; lon0: number; t: number; s: number; anc: Ponto; oc: Ponto; alfaCarta: number; acesa: { lon: number; k: number } | null; globo: boolean; guardar?: boolean };

  /** Desenha um quadro e diz se pintou alguma coisa (o canvas vazio sai da página: visibility hidden). */
  function desenhar(e: Estado): boolean {
    if (!geo || !M) return false;
    const { W, H, K, R, T } = M;
    const { y, lon0, t, s, anc, oc, alfaCarta, acesa, globo } = e;
    const { nF, fLat, fA, fB, fJ, fSin, fCos, fPolo, aneis, grade, mancha, tinta } = geo;
    const fx = (dl: number) => anc.x + s * dl;
    const fy = (lat: number) => anc.y - s * (lat - NIT.lat);
    const fora = (x0: number, y0: number, x1: number, y1: number) =>
      (x0 < -20 && x1 < -20) || (x0 > W + 20 && x1 > W + 20) || (y0 < -20 && y1 < -20) || (y0 > H + 20 && y1 > H + 20);
    const sL0 = Math.sin(lon0 * RAD);
    const cL0 = Math.cos(lon0 * RAD);
    // o dia e a noite (a adição 15): o cosseno da distância ao sol, de cos(lon − lon0) e sen(lon − lon0), já à mão nos laços
    const sDs = Math.sin((lon0 - sol.lon) * RAD);
    const cDs = Math.cos((lon0 - sol.lon) * RAD);
    const aoSol = (sLat: number, cLat: number, cd: number, sd: number) => sLat * senoSol + cLat * cossenoSol * (cd * cDs - sd * sDs);
    const esfera = globo ? 1 - t : 0; // parado no quadro 0 ou no 24, o globo é o pôster
    const luz = mesa.matches ? LUZ.mesa : LUZ.celular;
    const ateCapa = T.destaques - y; // a borda de baixo da capa, na tela

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. a sombra própria e a luz da esfera, acesa desde o primeiro quadro (sem o halo, que saiu na redução)
    if (esfera > 0 && ateCapa > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, ateCapa);
      ctx.clip();
      ctx.beginPath();
      ctx.arc(oc.x, oc.y, 99.6 * K, 0, 7);
      ctx.clip();
      ctx.globalAlpha = esfera;
      const gs = ctx.createRadialGradient(oc.x + 69.4 * K, oc.y + 36.4 * K, 0, oc.x + 69.4 * K, oc.y + 36.4 * K, 120 * K);
      gs.addColorStop(0, `rgba(4,14,28,${(0.62 * luz.sombra).toFixed(3)})`);
      gs.addColorStop(0.6, `rgba(4,14,28,${(0.3 * luz.sombra).toFixed(3)})`);
      gs.addColorStop(1, "rgba(4,14,28,0)");
      ctx.fillStyle = gs;
      ctx.fillRect(oc.x - R, oc.y - R, 2 * R, 2 * R);
      const lxp = oc.x - 57.8 * K;
      const lyp = oc.y + mascara.luz * K;
      const gl = ctx.createRadialGradient(lxp, lyp, 0, lxp, lyp, 150 * K);
      gl.addColorStop(0, `rgba(58,104,152,${(0.45 * luz.corpo).toFixed(3)})`);
      gl.addColorStop(0.38, `rgba(30,70,112,${(0.3 * luz.corpo).toFixed(3)})`);
      gl.addColorStop(1, "rgba(15,42,71,0)");
      ctx.fillStyle = gl;
      ctx.fillRect(oc.x - R, oc.y - R, 2 * R, 2 * R);
      ctx.restore();
    }

    // 2. a mancha da carta, tingida por faixa: creme a 5% no navy, navy a 4,5% na névoa
    // (a mancha já vem tingida: uma passada só, recortada em cada faixa, no lugar da folha de tela inteira)
    if (alfaCarta > 0.002) {
      const k = s / BS;
      const mx0 = anc.x + s * DL0;
      const my0 = anc.y - s * (LAT_N - NIT.lat);
      for (const [a, b, esc] of M.faixas) {
        const y0 = Math.max(0, a - y);
        const y1 = Math.min(H, b - y);
        if (y1 <= y0) continue;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, y0, W, y1 - y0);
        ctx.clip();
        // o filtro bilinear (o padrão), e não o bicúbico: a mancha é lisa, e o resultado é o mesmo (≤ 1 nível, medido),
        // mas o bicúbico em cada faixa, direto no canvas, levava a GPU ao teto no desdobrar da capa
        ctx.globalAlpha = alfaCarta * (esc ? ALFA_MANCHA.escuro : ALFA_MANCHA.claro);
        ctx.drawImage(esc ? tinta.creme : tinta.navy, mx0, my0, mancha.width * k, mancha.height * k);
        ctx.restore();
      }
    }

    // 3. a gravura do globo (a hachura, a costa, a grade das horas, o limbo), enquanto ele se desdobra; some com a carta aberta
    if (esfera > 0.002) {
      // A chave do balde é um número (a força em 1/200 e a espessura em 1/10), e não um texto montado a cada segmento: eram
      // dezenas de milhares de textos por quadro, e a coleta de lixo travava o giro.
      const baldes = new Map<number, Balde>();
      const balde = (a: number, w: number) => {
        const ia = Math.round(a * 200);
        const iw = Math.round(w * 10);
        const ch = ia * 4096 + iw;
        let b = baldes.get(ch);
        if (!b) {
          b = { a: ia / 200, w: iw / 10, p: new Path2D(), comum: false };
          baldes.set(ch, b);
        } else if (b.comum) {
          // o traço guardado do passo recebe a grade deste quadro: numa cópia, e o guardado fica intacto
          b.p = new Path2D(b.p);
          b.comum = false;
        }
        return b.p;
      };
      const atras = ss(0.85, 1, t);
      const corda = t > 0 ? 6 : 3;
      // Parado (t = 0), tudo o que a camada pinta cabe no círculo do globo (com a folga dos traços): as passadas de tela
      // inteira da camada (limpar, a máscara, a tinta, a cópia para o canvas) ficam recortadas nessa caixa.
      const fixo = t === 0;
      const folga = 8 * K;
      const caixa = fixo
        ? (() => {
            const x0 = Math.max(0, Math.floor((oc.x - R - folga) * dpr));
            const y0 = Math.max(0, Math.floor((oc.y - R - folga) * dpr));
            const x1 = Math.min(camada.width, Math.ceil((oc.x + R + folga) * dpr));
            const y1 = Math.min(camada.height, Math.ceil((oc.y + R + folga) * dpr));
            return { x: x0, y: y0, w: Math.max(0, x1 - x0), h: Math.max(0, y1 - y0) };
          })()
        : null;
      const reusar = fixo && guardado !== null && guardado.lon0 === lon0 && guardado.x === oc.x && guardado.y === oc.y && guardado.K === K && guardado.R === R && guardado.W === W && guardado.H === H;
      if (!fixo) guardado = null;
      if (reusar) for (const [ch, b] of guardado!.baldes) baldes.set(ch, { a: b.a, w: b.w, p: b.p, comum: true });
      // a hachura
      for (let i = 0; !reusar && i < nF; i++) {
        const j = fJ[i];
        const lat = fLat[i];
        const f = fPolo[i];
        if (f <= 0.05 || j % 3 !== 0) continue;
        {
          const sy0 = oc.y - R * (cP * fSin[i] + sP * fCos[i]);
          const sy1 = oc.y - R * (cP * fSin[i] - sP * fCos[i]);
          const fyy = fy(lat);
          if (lerp(sy1, fyy, t) < -20 || lerp(sy0, fyy, t) > H + 20) continue;
        }
        const a = fA[i];
        const bb = fB[i];
        const n = Math.max(1, Math.ceil((bb - a) / corda));
        const st = (bb - a) / n;
        const cs = Math.cos(st * RAD);
        const sn = Math.sin(st * RAD);
        const dl0 = dlNit(a);
        let cd = Math.cos((a - lon0) * RAD);
        let sd = Math.sin((a - lon0) * RAD);
        let px = 0;
        let py = 0;
        let pz = 0;
        let pd = 0;
        let ox3 = 0;
        let oy3 = 0;
        for (let k = 0; k <= n; k++) {
          if (k) {
            const c2 = cd * cs - sd * sn;
            sd = sd * cs + cd * sn;
            cd = c2;
          }
          const x3 = fCos[i] * sd;
          const y3 = cP * fSin[i] - sP * fCos[i] * cd;
          const z3 = sP * fSin[i] + cP * fCos[i] * cd;
          const dl = dl0 + st * k;
          const x = lerp(oc.x + R * x3, fx(dl), t);
          const yy = lerp(oc.y - R * y3, fy(lat), t);
          if (k && Math.abs(dl - pd) < 180 && !fora(px, py, x, yy)) {
            const mxx = (x3 + ox3) / 2;
            const myy = (y3 + oy3) / 2;
            const mz = (z3 + pz) / 2;
            let al: number;
            let wd: number;
            if (mz > 0) {
              const nv = Math.max(0, Math.round(tom(mxx, myy, mz) * f - (1 - f) * 2));
              al = Math.min(1, (opac(nv) + luz.base) * luz.terra) * esfera * luzDoDia(aoSol(fSin[i], fCos[i], cd, sd));
              wd = (1.1 + 4.2 * (nv / (NIV - 1)) ** 1.2) * 0.1 * K * luz.traco;
            } else {
              al = (j % 12 === 0 ? 0.09 : 0) * esfera * (1 - atras);
              wd = 0.08 * K;
            }
            if (al > 0.004) {
              const p = balde(al, wd);
              p.moveTo(px, py);
              p.lineTo(x, yy);
            }
          }
          px = x;
          py = yy;
          pz = z3;
          pd = dl;
          ox3 = x3;
          oy3 = y3;
        }
      }
      // a costa (0,66 da passada quieta)
      const passo = t > 0 ? 2 : 1;
      for (const r of reusar ? [] : aneis) {
        let px = 0;
        let py = 0;
        let pz = 0;
        let pd = 0;
        let plat = 0;
        for (let k = 0; k < r.n; k += passo) {
          const lat = r.lat[k];
          const dl = r.dl[k];
          const sd = r.so[k] * cL0 - r.co[k] * sL0;
          const cd = r.co[k] * cL0 + r.so[k] * sL0;
          const z = sP * r.sl[k] + cP * r.cl[k] * cd;
          const x = lerp(oc.x + R * r.cl[k] * sd, fx(dl), t);
          const yy = lerp(oc.y - R * (cP * r.sl[k] - sP * r.cl[k] * cd), fy(lat), t);
          if (k && Math.abs(dl - pd) < 180 && polo((lat + plat) / 2) >= 0.5 && !fora(px, py, x, yy)) {
            const frente = (z + pz) / 2 > 0.02;
            const al = (frente ? Math.min(0.95, mascara.costa * luz.terra) * luzDoDia(aoSol(r.sl[k], r.cl[k], cd, sd)) : 0) * esfera;
            if (al > 0.004) {
              const p = balde(al, 0.24 * K);
              p.moveTo(px, py);
              p.lineTo(x, yy);
            }
          }
          px = x;
          py = yy;
          pz = z;
          pd = dl;
          plat = lat;
        }
      }
      // o passo novo, parado: guarda a hachura e a costa (cópias, antes de a grade entrar nos mesmos baldes)
      if (fixo && !reusar && e.guardar !== false) {
        const copia = new Map<number, Balde>();
        for (const [ch, b] of baldes) copia.set(ch, { a: b.a, w: b.w, p: new Path2D(b.p), comum: true });
        guardado = { lon0, x: oc.x, y: oc.y, K, R, W, H, baldes: copia };
      }
      // o fio de luz na borda do dia (a adição 15): o círculo a 0,03 do terminador, do lado do sol, só na esfera parada no lugar
      if (t === 0) {
        const p = balde(Math.min(0.95, 0.5 * luz.limbo) * esfera, 0.6 * K);
        let antes: { x: number; y: number; z: number } | null = null;
        // o fio não passa por baixo do ponto e de "Niterói" (a letra a 4,5:1 no pior pixel): um vão do tamanho do rótulo, em px
        const on = orto(NIT.lat, NIT.lon, lon0);
        const nx = oc.x + R * on.x;
        const ny = oc.y - R * on.y;
        for (let k = 0; k < terminador.length; k += 2) {
          const sd = Math.sin((terminador[k + 1] - lon0) * RAD);
          const cd = Math.cos((terminador[k + 1] - lon0) * RAD);
          const sl = Math.sin(terminador[k] * RAD);
          const clat = Math.cos(terminador[k] * RAD);
          const z = sP * sl + cP * clat * cd;
          const ponto = { x: oc.x + R * clat * sd, y: oc.y - R * (cP * sl - sP * clat * cd), z };
          const mx = (antes ? antes.x + ponto.x : 2 * ponto.x) / 2 - nx;
          const my = (antes ? antes.y + ponto.y : 2 * ponto.y) / 2 - ny;
          if (antes && antes.z > 0.04 && z > 0.04 && !(mx > -24 && mx < 80 && my > -24 && my < 24)) {
            p.moveTo(antes.x, antes.y);
            p.lineTo(ponto.x, ponto.y);
          }
          antes = ponto;
        }
      }
      // a grade das horas (24 meridianos, paralelos a cada 15°), a 0,62; o meridiano da frente aceso
      for (const r of grade) {
        const forte = (r.forte ?? 1) * (acesa && r.lon === acesa.lon ? acesa.k : 1);
        let px = 0;
        let py = 0;
        let pd = 0;
        let ox = 0;
        let oy = 0;
        let oz = 0;
        for (let k = 0; k < r.n; k++) {
          const lat = r.lat[k];
          const dl = r.dl[k];
          const sd = r.so[k] * cL0 - r.co[k] * sL0;
          const cd = r.co[k] * cL0 + r.so[k] * sL0;
          const x3 = r.cl[k] * sd;
          const y3 = cP * r.sl[k] - sP * r.cl[k] * cd;
          const z3 = sP * r.sl[k] + cP * r.cl[k] * cd;
          const x = lerp(oc.x + R * x3, fx(dl), t);
          const yy = lerp(oc.y - R * y3, fy(lat), t);
          if (k && Math.abs(dl - pd) < 180 && !fora(px, py, x, yy)) {
            const mxx = (x3 + ox) / 2;
            const myy = (y3 + oy) / 2;
            const mz = (z3 + oz) / 2;
            let a0: number;
            let w0: number;
            if (mz <= 0) {
              a0 = 0.05 * Math.min(forte, 1.45);
              w0 = 0.2;
            } else {
              a0 = Math.min((0.07 + 0.42 * Math.max(0, luzDe(mxx, myy, mz)) ** 1.15) * forte, 0.7);
              w0 = (0.22 + 0.5 * mz) * (forte > 1.45 ? Math.min(1.8, 1.35 + (forte - 1.45) * 0.4) : forte > 1 ? 1.35 : 1);
            }
            const al = a0 * 0.62 * (mz <= 0 ? 1 - atras : 1) * esfera;
            if (al > 0.004) {
              const p = balde(al, w0 * K);
              p.moveTo(px, py);
              p.lineTo(x, yy);
            }
          }
          px = x;
          py = yy;
          pd = dl;
          ox = x3;
          oy = y3;
          oz = z3;
        }
      }
      lx.setTransform(1, 0, 0, 1, 0, 0);
      lx.globalCompositeOperation = "source-over";
      lx.globalAlpha = 1;
      if (caixa) lx.clearRect(caixa.x, caixa.y, caixa.w, caixa.h);
      else lx.clearRect(0, 0, camada.width, camada.height);
      lx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lx.strokeStyle = "#fff";
      lx.lineCap = "butt";
      lx.lineJoin = "round";
      for (const { a, w, p } of baldes.values()) {
        lx.globalAlpha = Math.min(1, a);
        lx.lineWidth = w;
        lx.stroke(p);
      }
      // o limbo e as marcas do equador (só na esfera)
      for (let gg = 0; gg < 360; gg += 2) {
        const a0 = gg * RAD;
        const a1 = (gg + 2) * RAD;
        const lz = Math.max(0, luzDe((Math.cos(a0) + Math.cos(a1)) / 2, (Math.sin(a0) + Math.sin(a1)) / 2, 0));
        lx.globalAlpha = esfera * Math.min(1, (Math.round((0.12 + 0.62 * lz) * 40) / 40) * 0.62 * (lz > 0 ? luz.limbo : 1));
        lx.lineWidth = (Math.round((0.5 + 0.9 * lz) * 5) / 5) * K;
        lx.beginPath();
        lx.moveTo(oc.x + R * Math.cos(a0), oc.y - R * Math.sin(a0));
        lx.lineTo(oc.x + R * Math.cos(a1), oc.y - R * Math.sin(a1));
        lx.stroke();
      }
      lx.globalAlpha = esfera * 0.32 * 0.62;
      lx.lineWidth = 0.6 * K;
      lx.beginPath();
      for (let lon = -180; lon < 180; lon += 15) {
        const p = orto(0, lon, lon0);
        if (p.z > 0.55) {
          const p1 = orto(1.5, lon, lon0);
          const p2 = orto(-1.5, lon, lon0);
          lx.moveTo(oc.x + R * p1.x, oc.y - R * p1.y);
          lx.lineTo(oc.x + R * p2.x, oc.y - R * p2.y);
        }
      }
      lx.stroke();
      // a máscara da capa (a hachura rareia atrás do texto), presa à página
      lx.setTransform(1, 0, 0, 1, 0, 0);
      lx.save();
      if (caixa) {
        lx.beginPath();
        lx.rect(caixa.x, caixa.y, caixa.w, caixa.h);
        lx.clip();
      }
      if (furos) {
        lx.globalCompositeOperation = "destination-out";
        lx.globalAlpha = esfera;
        lx.drawImage(furos, 0, -y * dpr, furos.width * dpr, furos.height * dpr);
      }
      // a tinta: creme no navy, navy na névoa
      lx.globalCompositeOperation = "source-atop";
      lx.globalAlpha = 1;
      for (const [a, b, esc] of M.faixas) {
        const y0 = Math.max(0, a - y);
        const y1 = Math.min(H, b - y);
        if (y1 > y0) {
          lx.fillStyle = esc ? CREME : NAVY;
          lx.fillRect(0, y0 * dpr, camada.width, (y1 - y0) * dpr);
        }
      }
      lx.restore();
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (caixa) ctx.drawImage(camada, caixa.x, caixa.y, caixa.w, caixa.h, caixa.x, caixa.y, caixa.w, caixa.h);
      else ctx.drawImage(camada, 0, 0);
      ctx.restore();
    }

    // 4. o aro de sombra da esfera, por cima das linhas
    if (esfera > 0 && ateCapa > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, ateCapa);
      ctx.clip();
      ctx.beginPath();
      ctx.arc(oc.x, oc.y, 99.6 * K, 0, 7);
      ctx.clip();
      ctx.globalAlpha = esfera;
      const gr = ctx.createRadialGradient(oc.x, oc.y, 0, oc.x, oc.y, R);
      gr.addColorStop(0.86, "rgba(6,23,41,0)");
      gr.addColorStop(1, "rgba(6,23,41,.45)");
      ctx.fillStyle = gr;
      ctx.fillRect(oc.x - R, oc.y - R, 2 * R, 2 * R);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    return (esfera > 0 && ateCapa > 0) || alfaCarta > 0.002;
  }

  // ---- o quadro: a rolagem e o relógio do giro decidem o estado ----
  function quadro(agora: number) {
    pedido = 0;
    if (!vivo || !M || !geo) return;
    const { T, C0, R, G0, regua, it, rota, marco, margem, H, fimDaRolagem } = M;
    const y = window.scrollY;
    const f = T.destaques / 900; // as faixas do N5 foram medidas numa capa de 900 px

    // 1. o giro perpétuo. O tempo só conta com o globo girando à vista: no celular, com a caixa dele na tela; na mesa, no
    // alto da página (lá, a rolagem é o desdobrar: a volta espera parada e continua de onde estava na volta ao alto).
    const girando = mesa.matches ? y <= 4 : !!caixaCel && y < caixaCel.y + caixaCel.h;
    const dt = ultimo !== null ? Math.min(agora - ultimo, 100) : 0;
    // o giro só anda solto: sem o dedo, sem a inércia, sem a volta a Niterói e fora do instante em que o ponto fica aceso
    if (!toque?.gira && inercia === 0 && !volta && agora >= segura) girado += dt;
    ultimo = girando ? agora : null;
    const lonGiro = norm(LON_FINAL - (girado / VOLTA) * 360);

    // No celular (a parte E; desde a parte W, perpétuo): só o giro, no lugar da capa. Com a capa fora da tela, nada se
    // pede (a rolagem acorda o laço), e o tempo parado não conta: a volta continua de onde estava.
    if (!mesa.matches) {
      const cx = caixaCel;
      if (!cx || !girando) return; // fora da tela, o último quadro fica no canvas (que rola junto) e o laço descansa
      // o dedo (a adição 12): solto, o globo segue com a inércia, que se apaga em ~0,4 s; parada, ele volta a Niterói pelo
      // caminho mais curto, em 1,1 s, e o ponto fica aceso 1,4 s antes de o giro seguir de lá
      if (!toque?.gira && inercia !== 0) {
        arrasto += inercia * dt;
        inercia *= Math.exp(-dt / 380);
        if (Math.abs(inercia) < 0.004) {
          inercia = 0;
          volta = { de: norm(lonGiro + arrasto - LON_FINAL), t0: agora };
          girado = 0;
          arrasto = 0;
        }
      }
      let lon0 = norm(lonGiro + arrasto);
      if (volta) {
        const k = ss(0, 1100, agora - volta.t0);
        lon0 = norm(LON_FINAL + volta.de * (1 - k));
        if (k >= 1) {
          volta = null;
          segura = agora + 1400;
        }
      }
      if (poster) poster.style.opacity = "0";
      // o quadro na coordenada do canvas (a caixa do globo na página), e não da tela: a rolagem não entra no desenho
      const est = { y: cx.y, lon0, t: 0, s: R * RAD, anc: { x: G0.x - cx.x, y: G0.y - cx.y }, oc: { x: C0.x - cx.x, y: C0.y - cx.y }, alfaCarta: 0, acesa: null, globo: true, guardar: false };
      canvas.style.visibility = desenhar(est) ? "" : "hidden";
      // o ponto e "Niterói" andam com o globo e só se mostram perto do lugar da tela (fora dele, cruzariam as ações);
      // o ponto, como o canvas, fica na página (absolute no <body>)
      const o = orto(NIT.lat, NIT.lon, lon0);
      const o0 = orto(NIT.lat, NIT.lon, LON_FINAL);
      const p = perto(lon0).toFixed(3);
      narrador.style.transform = `translate3d(${(C0.x + R * o.x).toFixed(1)}px,${(C0.y - R * o.y).toFixed(1)}px,0)`;
      narrador.style.opacity = p;
      acender(acende(lon0));
      if (rotulo) {
        rotulo.style.transform = `translate3d(${(R * (o.x - o0.x)).toFixed(1)}px,${(R * (o0.y - o.y)).toFixed(1)}px,0)`;
        rotulo.style.opacity = p;
      }
      if (claro) claro.style.opacity = "0";
      pedir();
      return;
    }

    // Na mesa, ao descer, o globo se volta para Niterói (a orientação do pôster) enquanto se desdobra; o rótulo anda com
    // ele, como no celular, e some antes de o ponto sair do lugar (ele parte em 30 f; a etapa 8)
    // o globo se volta um pouco para o lado do ponteiro (a adição 12), só no alto: some com o desdobrar
    inclina += (alvoInclina - inclina) * Math.min(1, dt / 220);
    const lonCapa = norm(LON_FINAL + norm(lonGiro - LON_FINAL) * (1 - curva(ss(4, 240 * f, y))) - inclina * (1 - ss(4, 240 * f, y)));
    const naFrente = perto(lonCapa);
    if (rotulo) {
      const o = orto(NIT.lat, NIT.lon, lonCapa);
      const o0 = orto(NIT.lat, NIT.lon, LON_FINAL);
      rotulo.style.transform = `translate3d(${(R * (o.x - o0.x)).toFixed(1)}px,${(R * (o0.y - o.y)).toFixed(1)}px,0)`;
      rotulo.style.opacity = String(naFrente * (1 - ss(4, 30 * f, y)));
    }

    // 2. a carta
    const SW = R * RAD;
    let est: Estado;
    let nit: Ponto;
    const passosFim = T.orcamento - 250;
    if (y < T.destaques) {
      const t = ss(30 * f, 430 * f, y);
      const deslize = curva(ss(40 * f, 240 * f, y));
      const anc = { x: lerp(G0.x, regua.x, deslize), y: lerp(G0.y, regua.y - T.destaques, ss(560 * f, 900 * f, y)) };
      const s = SW * (S_DESTAQUES / SW) ** ss(100 * f, 520 * f, y);
      const oc = { x: C0.x + (anc.x - G0.x), y: C0.y + (anc.y - G0.y) };
      const o = orto(NIT.lat, NIT.lon, lonCapa);
      nit = { x: lerp(oc.x + R * o.x, anc.x, t), y: lerp(oc.y - R * o.y, anc.y, t) };
      // girando, é sempre o canvas (o pôster volta só parado: a pausa, o movimento reduzido)
      if (poster) poster.style.opacity = "0";
      est = { y, lon0: lonCapa, t, s, anc, oc, alfaCarta: ss(0.5, 1, t), acesa: null, globo: true, guardar: false };
    } else {
      const A = M.niteroi;
      let anc: Ponto;
      let s: number;
      if (y < T.passos) {
        const e = ss(T.destaques, T.passos, y);
        anc = { x: lerp(regua.x, A.x, e), y: lerp(regua.y - T.destaques, A.y - T.passos, e) };
        s = S_DESTAQUES * (S_PASSOS / S_DESTAQUES) ** e;
      } else {
        anc = { x: A.x, y: A.y - y };
        s = S_PASSOS;
      }
      const alfa = 1 - ss(T.orcamento - 700, passosFim, y);
      if (poster) poster.style.opacity = "0";
      est = { y, lon0: LON_FINAL, t: 1, s, anc, oc: C0, alfaCarta: alfa, acesa: null, globo: true };
      nit = anc;
    }
    if (y < passosFim) {
      canvas.style.visibility = desenhar(est) ? "" : "hidden";
      cartaLimpa = false;
    } else if (!cartaLimpa) {
      // depois dos Passos, o canvas para: limpo uma vez, e nada mais se desenha; vazio, sai da página
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.visibility = "hidden";
      cartaLimpa = true;
    }

    // 3. o ponto de bronze, um só
    // O itinerário (o esboço A da mesa 5): o ponto desce a régua dos Destaques, entra pelo alto da cena na vertical dela e
    // anda sobre o traço; a distância sobre ele é uma função só da rolagem: em trapézio até a 01, de parada em parada até a
    // 04, e em trapézio até o pé da cena, onde se apaga. Depois, reaparece em Plano, na rota do Orçamento.
    const rel = y - it.T;
    const d0 = regua.y - it.T; // o ponto da régua, acima da cena
    const dPara = it.xs.map((x) => it.D1 + x - it.X0); // as estações, sobre o traço
    const andar = () => {
      if (y <= T.destaques) return d0;
      if (rel <= RS[0]) return d0 + (it.D1 - d0) * trapezio((y - T.destaques) / (it.T + RS[0] - T.destaques), 0.15);
      if (rel <= RS[3]) {
        const e = etapa(rel, RS);
        const i = Math.min(2, Math.floor(e));
        return lerp(dPara[i], dPara[i + 1], e - i);
      }
      return dPara[3] + (it.DFIM - dPara[3]) * trapezio((rel - SAIDA[0]) / (SAIDA[1] - SAIDA[0]));
    };
    const D = andar();
    const noTraco = (d: number): Ponto => {
      if (d <= it.L1) return { x: d < 0 ? lerp(regua.x, it.XV, cl((d - d0) / -d0)) : it.XV, y: it.T + d };
      d -= it.L1;
      if (d <= it.LC) return { x: it.X0 - RAIO * Math.cos(d / RAIO), y: it.LY - RAIO + RAIO * Math.sin(d / RAIO) };
      d -= it.LC;
      if (d <= it.LH) return { x: it.X0 + d, y: it.LY };
      d -= it.LH;
      if (d <= it.LC) return { x: it.X1 + RAIO * Math.sin(d / RAIO), y: it.LY + RAIO - RAIO * Math.cos(d / RAIO) };
      return { x: it.X1 + RAIO, y: it.LY + RAIO + d - it.LC };
    };
    const ROTA0 = 900 - 90; // Plano reaparece com ele a 810 px na janela (o esboço: de +620 a +720 da cena)
    const r0 = rota[0] ?? { x: margem + 62, y: T.orcamento + 190 };
    const ys = rota.length === 4 ? rota.map((r) => r.y) : [0, 1, 2, 3].map((k) => r0.y + 100 * k);
    const r3 = { x: r0.x, y: ys[3] };
    const Y3 = Math.max(it.T + SAIDA[1] + 40, r0.y - ROTA0); // a volta em Plano
    const Y4 = Math.max(Y3 + 101, r0.y - 250);
    const Y5 = Y4 + 400;
    const HS = Math.round(H / 2); // a altura em que o ponto espera na margem, da Fundação ao Fim
    const Y6 = Y5 + 200;
    // a chegada: o Fim no alto da janela, como a tela 06 (40 px antes, para a rolagem inteira chegar); numa janela alta, a
    // rolagem acaba antes disso (R1, etapa 7: a 1440 × 1300, a rolagem máxima é 5.357 e o Fim, 5.529), e a chegada é o fim dela
    // A etapa 8: 200 px antes, e não 40. Com o Fim a 80 px do topo (a chegada por âncora ou teclado, pelo scroll-padding do
    // cabeçalho) ou a 130 px (a rolagem que para por tela, como a cena 06 da captura), o relevo ficava apagado, no Chrome e
    // no WebKit; no WebKit, o motor só liga depois de 3 s (lib/ocioso.ts), e a rolagem anterior não conta
    const Y8 = Math.min(T.fim - 200, fimDaRolagem - 2);
    const Y7 = Math.max(Y6 + 1, Y8 - 410);
    const topoFim = T.fim + 40;
    let p: Ponto;
    let tela = false; // p já em coordenadas da tela
    let o = 1;
    let escala = 1;
    if (y <= T.destaques) {
      p = nit;
      tela = true;
    } else if (y < Y3) {
      p = noTraco(D);
      // G4 (etapa 7): sai pelo pé da cena e se apaga nos últimos 110 px do traço
      o = 1 - cl((D - (it.DFIM - 110)) / 100);
    } else if (y < Y4) {
      // a volta em Plano: por opacidade e pela escala de 0,4 a 1, como o pouso da capa
      p = r0;
      const v = ss(Y3, Y3 + 100, y);
      o = v;
      escala = 0.4 + 0.6 * v;
    } else if (y < Y5) {
      p = { x: r0.x, y: paradas(ys, (y - Y4) / (Y5 - Y4)) };
    } else if (y < Y6) {
      // da Mensagem à margem, e desce à altura de espera
      const u = trapezio((y - Y5) / (Y6 - Y5));
      const p0 = { x: r3.x, y: r3.y - Y5 };
      p = polilinha([p0, { x: margem, y: p0.y }, { x: margem, y: HS }], u);
      tela = true;
      o = 0;
    } else if (y < Y7) {
      p = { x: margem, y: HS };
      tela = true;
      o = 0;
    } else {
      p = marco ? polilinha([{ x: margem, y: topoFim }, { x: marco.x, y: topoFim }, marco], trapezio((y - Y7) / (Y8 - Y7))) : { x: margem, y: topoFim };
      o = 0;
    }
    const ps = tela ? p : { x: p.x, y: p.y - y };
    narrador.style.transform = `translate3d(${ps.x.toFixed(1)}px,${ps.y.toFixed(1)}px,0) scale(${escala.toFixed(3)})`;
    // G4 (etapa 7): o ponto só se vê sobre a carta e as peças que ele narra (a régua, o traço dos Passos e a rota). Nos
    // caminhos pela margem (da rota ao Fim) ele se apaga, e no Fim o alfinete do relevo é o ponto: o narrador não volta
    // depois da chegada, nem ao rolar para cima.
    narrador.style.opacity = String(y < T.destaques ? naFrente : o);
    acender(y < T.destaques ? acende(lonCapa) * (1 - ss(4, 30 * f, y)) : 0);
    const py = ps.y + y; // a tinta do ponto troca na fronteira, em três amostras
    if (claro) claro.style.opacity = String(1 - ((escuroEm(py - 6) ? 1 : 0) + (escuroEm(py) ? 1 : 0) + (escuroEm(py + 6) ? 1 : 0)) / 3);

    // 5. o itinerário: o trecho andado, a luz, a tinta do título, o bronze do número e a passagem, pela mesma distância
    desenharItinerario(Math.max(0, D));

    if (girando) pedir();
  }

  /** O quadro do itinerário, pela distância d sobre o traço (o esboço A da mesa 5): só transform e opacity. */
  function desenharItinerario(d: number) {
    if (!M) return;
    const { L1, LC, LH, L2, D1, xs } = M.it;
    const [v1, c1, h, c2, v2] = andado;
    por(v1, 0, "transform", `scaleY(${cl(d / L1).toFixed(4)})`);
    por(c1, 1, "opacity", cl((d - L1) / LC).toFixed(3));
    por(h, 2, "transform", `scaleX(${cl((d - D1) / LH).toFixed(4)})`);
    por(c2, 3, "opacity", cl((d - D1 - LH) / LC).toFixed(3));
    por(v2, 4, "transform", `scaleY(${cl((d - D1 - LH - LC) / L2).toFixed(4)})`);
    const vao = xs[3] - xs[0];
    const s = cl((d - D1) / vao) * 3; // de 0 a 3, contínuo: o ponto entre as estações
    por(luz, 5, "transform", `translate3d(${((vao * s) / 3).toFixed(1)}px,0,0)`);
    for (let k = 0; k < 4; k++) {
      por(tinta[k], 10 + k, "opacity", (k === 0 ? 1 : ss(k - 0.55, k - 0.05, s)).toFixed(3));
      por(passagem[k], 30 + k, "opacity", ss(k - 0.2, k, s).toFixed(3));
    }
    // a etapa da vez (só a marca, sem estilo: os medidores a leem)
    const n = 1 + Math.round(s);
    if (n !== ativa) {
      ativa = n;
      pilha?.setAttribute("data-ativa", String(n));
    }
  }

  function limparDom() {
    html.classList.remove("vivo");
    pilha?.removeAttribute("data-ativa");
    // parado, o quadro do CSS (passos.module.css): o traço apagado e as colunas acesas
    for (const el of [...andado, luz, ...tinta, ...passagem]) {
      if (!el) continue;
      el.style.transform = "";
      el.style.opacity = "";
    }
    escritos.clear();
    ativa = 0;
    if (rotulo) {
      rotulo.style.opacity = "";
      rotulo.style.transform = "";
    }
    if (poster) poster.style.opacity = "";
    narrador.style.opacity = "0";
    acender(0);
    canvas.style.opacity = "0";
  }

  const pedir = () => {
    if (!pedido && !desligado) pedido = requestAnimationFrame(quadro);
  };

  function aplicarModo() {
    if (desligado) return;
    eraParado = parado();
    if (eraParado) {
      vivo = false;
      // a volta recomeça do pôster (é ele que fica à vista na pausa)
      girado = 0;
      ultimo = null;
      arrasto = inercia = inclina = alvoInclina = segura = 0;
      toque = volta = null;
      limparDom();
      M = null; // R6 (etapa 7): parado, o leiaute pode mudar sem medida (aoMudarLeiaute sai); na volta, mede-se de novo
      return;
    }
    if (!geo) {
      carregar();
      return;
    }
    // R4 (etapa 7): durante a entrada da página (.atlas-pagina-entra, 400 ms de transform e opacidade, app/movimento.css),
    // a caixa dela é um contexto de empilhamento, e o canvas e o ponto, fixos no <body>, pintariam por cima de toda a
    // página. O motor só acende depois que a entrada acaba.
    const entrada = document.querySelector(".atlas-pagina-entra");
    const correndo = entrada?.getAnimations().filter((a) => a.playState === "running") ?? [];
    if (correndo.length) {
      Promise.all(correndo.map((a) => a.finished.catch(() => undefined))).then(() => aplicarModo());
      return;
    }
    if (!M) M = medir();
    if (!M) return;
    dimensionar();
    vivo = true;
    // o primeiro quadro no canvas, e só então o pôster sai (por opacidade): o giro parte da orientação dele
    quadro(performance.now());
    canvas.style.opacity = "1";
    html.classList.add("vivo");
  }

  function carregar() {
    if (carregando || geo) return;
    carregando = true;
    // logo depois da hidratação, em prioridade baixa (o pôster, o LCP, já pediu), para o giro começar à entrada: no
    // celular desde a parte W; na mesa desde a parte Z (antes, depois do load e ociosa)
    const buscar = () => {
        if (desligado || parado()) {
          carregando = false;
          return;
        }
        // de volta a / pela navegação: a geometria já preparada (sem baixar, sem o JSON e sem a mancha de novo)
        if (geoGuardada) {
          geo = geoGuardada;
          carregando = false;
          aplicarModo();
          return;
        }
        fetch("/carta/geo.json", { priority: "low" } as RequestInit)
          .then((r) => r.json() as Promise<Geo>)
          .then((G) => document.fonts.ready.then(() => G))
          .then((G) => {
            if (desligado) return;
            geo = geoGuardada = preparar(G);
            carregando = false;
            aplicarModo();
          })
          .catch(() => {
            carregando = false; // sem a geometria, ficam os pôsteres
          });
    };
    buscar();
  }

  let espera = 0;
  const aoMudarLeiaute = () => {
    window.clearTimeout(espera);
    espera = window.setTimeout(() => {
      if (!geo || parado()) return;
      const novo = medir();
      if (!novo) return;
      M = novo;
      dimensionar();
      pedir();
    }, 120);
  };
  const aoRolar = () => pedir();
  // O observador da classe do <html> (a pausa e a chave "Reduzir movimento"): só age quando o estado muda (o próprio
  // html.vivo também regrava o atributo).
  let eraParado: boolean | null = null;
  const observador = new MutationObserver(() => {
    if (parado() !== eraParado) aplicarModo();
  });
  observador.observe(html, { attributes: true, attributeFilter: ["class"] });
  const ro = new ResizeObserver(aoMudarLeiaute);
  const main = document.getElementById("conteudo");
  if (main) ro.observe(main);
  // O globo ao dedo e ao ponteiro (a parte AF, 25.11.2026; decisoes.md, itens 28 e 29: a adição 12). No celular, o arrasto
  // horizontal que começa sobre o globo (fora dos vínculos e dos botões) o gira; o vertical é a rolagem, que o navegador
  // segue dando (touch-action: pan-y, com o zoom de pinça). Na mesa, o ponteiro só dá o alvo da volta (até 7°). Tudo só com
  // o motor vivo: na pausa e com movimento reduzido, nada disso existe (vale o pôster).
  const capa = q("[data-carta-cena='capa']");
  if (capa) capa.style.touchAction = "pan-y pinch-zoom";
  const aoTocar = (e: PointerEvent) => {
    if (e.pointerType !== "touch" || !vivo || mesa.matches || !M || toque) return;
    if ((e.target as Element).closest("a, button") || Math.hypot(e.pageX - M.C0.x, e.pageY - M.C0.y) > M.R * 1.15) return;
    toque = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, gira: false };
  };
  const aoArrastar = (e: PointerEvent) => {
    if (!toque || e.pointerId !== toque.id || !M) return;
    const dx = e.clientX - toque.x;
    if (!toque.gira) {
      const dy = e.clientY - toque.y;
      if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
        toque = null; // é a rolagem
        return;
      }
      if (Math.abs(dx) < 8) return;
      toque.gira = true;
      // pego no meio da volta: o globo continua de onde está à vista
      if (volta) arrasto = volta.de * (1 - ss(0, 1100, performance.now() - volta.t0));
      volta = null;
      inercia = 0;
      segura = 0;
    }
    const graus = -(dx / M.R) / RAD;
    arrasto += graus;
    inercia = lerp(inercia, graus / Math.max(8, e.timeStamp - toque.t), 0.5);
    toque.x = e.clientX;
    toque.y = e.clientY;
    toque.t = e.timeStamp;
    pedir();
  };
  const aoSoltar = (e: PointerEvent) => {
    if (!toque || e.pointerId !== toque.id) return;
    const { gira, t } = toque;
    toque = null;
    if (!gira) return;
    // o dedo parado antes de soltar não lança: a inércia mínima só dispara a volta a Niterói no quadro seguinte
    if (e.timeStamp - t > 90 || Math.abs(inercia) < 0.0041) inercia = 0.0041 * (Math.sign(inercia) || 1);
    pedir();
  };
  const aoMoverPonteiro = (e: PointerEvent) => {
    if (e.pointerType === "mouse" || e.pointerType === "pen") alvoInclina = (e.clientX / window.innerWidth - 0.5) * 14;
  };
  capa?.addEventListener("pointerdown", aoTocar, { passive: true });
  window.addEventListener("pointermove", aoArrastar, { passive: true });
  window.addEventListener("pointerup", aoSoltar);
  window.addEventListener("pointercancel", aoSoltar);
  window.addEventListener("pointermove", aoMoverPonteiro, { passive: true });
  window.addEventListener("scroll", aoRolar, { passive: true });
  window.addEventListener("resize", aoMudarLeiaute);
  window.addEventListener(EVENTO_DO_MOVIMENTO, aplicarModo);
  const sistema = window.matchMedia("(prefers-reduced-motion: reduce)");
  sistema.addEventListener("change", aplicarModo);
  mesa.addEventListener("change", aplicarModo);
  aplicarModo();

  return () => {
    desligado = true;
    cancelAnimationFrame(pedido);
    window.clearTimeout(espera);
    observador.disconnect();
    ro.disconnect();
    capa?.removeEventListener("pointerdown", aoTocar);
    if (capa) capa.style.touchAction = "";
    window.removeEventListener("pointermove", aoArrastar);
    window.removeEventListener("pointerup", aoSoltar);
    window.removeEventListener("pointercancel", aoSoltar);
    window.removeEventListener("pointermove", aoMoverPonteiro);
    window.removeEventListener("scroll", aoRolar);
    window.removeEventListener("resize", aoMudarLeiaute);
    window.removeEventListener(EVENTO_DO_MOVIMENTO, aplicarModo);
    sistema.removeEventListener("change", aplicarModo);
    mesa.removeEventListener("change", aplicarModo);
    limparDom();
  };
}

/**
 * A ilha do motor: o canvas e o ponto, por portal no <body>, depois da hidratação (nada com position: fixed dentro da
 * caixa de EntradaDaPagina, que tem transform). Não recebe texto: só desenha.
 */
export function CartaViva() {
  const [corpo, setCorpo] = useState<HTMLElement | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const ponto = useRef<HTMLDivElement>(null);
  useEffect(() => setCorpo(document.body), []);
  useEffect(() => {
    if (!corpo || !canvas.current || !ponto.current) return;
    return iniciar(canvas.current, ponto.current);
  }, [corpo]);
  if (!corpo) return null;
  return createPortal(
    <>
      <canvas ref={canvas} aria-hidden="true" data-carta-viva="canvas" className={css.canvas} />
      <div ref={ponto} aria-hidden="true" data-carta-viva="ponto" className={css.ponto}>
        <div className={css.corpo}>
          <i data-brilho className={css.brilho} />
          <i className={css.escuro} />
          <i data-tom-do-ponto="claro" className={css.claro} />
        </div>
      </div>
    </>,
    corpo
  );
}
