// A reprojeção dos quadros da viagem (03.12.2026, a decisão 92). O condutor, no iPhone: "parece trilhos, onde quando está
// parando, começa a trotar". Cada imagem gravada vale ~9 px de rolagem; a troca para a vizinha era um pulo, porque a
// escala em volta do foco (o alinhamento da decisão 85) só acerta o que está na distância do foco: os prédios crescem em
// perspectiva, o globo gira. Mesmo alinhadas, duas vizinhas diferiam em 4% a 12% dos pixels; devagar, eram 5 a 20 pulos
// por segundo (o trote).
//
// Aqui, cada imagem é uma malha: um vértice a cada 8 px (12 na mesa) da janela gravada, com a profundidade do pixel dali
// e a câmera do quadro (gravadas pela ferramenta ferramentas/viagem/gravar-profundidade.mjs, public/viagem/
// profundidade-<conjunto>.bin). A GPU leva cada vértice da câmera da imagem à câmera do momento (interpolada entre as dos
// quadros vizinhos), e a imagem vai junto: os prédios crescem do jeito certo entre uma imagem e a outra. O que sobra de
// pulo na troca cai para 0,5% a 3% dos pixels (o protótipo, no celular). Sem a profundidade (antes de ela chegar, ou sem
// o DecompressionStream), a mesma GPU faz a escala em volta do foco, como o canvas 2D fazia; sem WebGL, fica o canvas 2D
// (viagem-quadros.ts).
//
// Duas passadas: a malha numa textura (com o teste de profundidade: o que fica na frente, fica), e a composição na tela,
// com o que o canvas 2D fazia por cima: o marinho do fundo, a noite da hora da visita (o "darken" do canvas, com a mesma
// conta) e, na mesa, a máscara do título (o "destination-out").

import type { Conjunto } from "./viagem-comum";

export type Profundidade = {
  colunas: number;
  linhas: number;
  /** por quadro: a matriz do mundo da câmera (16, em coluna), da projeção [P00, P11, P02, P12] e o ln da menor e da maior profundidade */
  quadros: { m: number[]; p: [number, number, number, number]; z: [number, number] }[];
  /** as grades, uma por quadro, em 8 bits (0: sem profundidade; 1 a 255: o logaritmo entre a menor e a maior) */
  grades: Uint8Array;
};

const baixadas = new Map<Conjunto, Promise<Profundidade | null>>();

/** A profundidade de um conjunto, baixada uma vez na visita; null sem ela (a rede, o formato, o navegador). */
export function profundidadeDaViagem(conjunto: Conjunto): Promise<Profundidade | null> {
  const ja = baixadas.get(conjunto);
  if (ja) return ja;
  const p = (async () => {
    if (typeof DecompressionStream === "undefined") return null;
    const r = await fetch(`/viagem/profundidade-${conjunto}.bin`);
    if (!r.ok || !r.body) return null;
    const bruto = new Uint8Array(await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
    if (String.fromCharCode(...bruto.subarray(0, 4)) !== "PRF1") return null;
    const n = new DataView(bruto.buffer, bruto.byteOffset).getUint32(4, true);
    const cab = JSON.parse(new TextDecoder().decode(bruto.subarray(8, 8 + n))) as Omit<Profundidade, "grades">;
    const grades = bruto.subarray(8 + n);
    if (grades.length !== cab.colunas * cab.linhas * cab.quadros.length) return null;
    return { ...cab, grades };
  })().catch(() => null);
  p.then((x) => !x && baixadas.delete(conjunto)); // numa falha, a próxima chamada tenta de novo
  baixadas.set(conjunto, p);
  return p;
}

/** o anel de fora da malha, em fração da largura e da altura da imagem (malha(), abaixo) */
const BORDA = 0.06;

// ---- As contas da câmera (em float64, aqui; à GPU vai só a relativa, com números pequenos) -----------------------------
type Camera = { R: number[]; t: number[]; p: number[] }; // a rotação (3 × 3, em coluna), a posição e [P00, P11, P02, P12]

function quaternio(R: number[]): number[] {
  // de uma rotação em coluna (R[c * 3 + l]) para [x, y, z, w]
  const m00 = R[0], m10 = R[1], m20 = R[2], m01 = R[3], m11 = R[4], m21 = R[5], m02 = R[6], m12 = R[7], m22 = R[8];
  const tr = m00 + m11 + m22;
  if (tr > 0) {
    const s = 0.5 / Math.sqrt(tr + 1);
    return [(m21 - m12) * s, (m02 - m20) * s, (m10 - m01) * s, 0.25 / s];
  }
  if (m00 > m11 && m00 > m22) {
    const s = 2 * Math.sqrt(1 + m00 - m11 - m22);
    return [0.25 * s, (m01 + m10) / s, (m02 + m20) / s, (m21 - m12) / s];
  }
  if (m11 > m22) {
    const s = 2 * Math.sqrt(1 + m11 - m00 - m22);
    return [(m01 + m10) / s, 0.25 * s, (m12 + m21) / s, (m02 - m20) / s];
  }
  const s = 2 * Math.sqrt(1 + m22 - m00 - m11);
  return [(m02 + m20) / s, (m12 + m21) / s, 0.25 * s, (m10 - m01) / s];
}
function rotacao([x, y, z, w]: number[]): number[] {
  return [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)];
}
function slerp(a: number[], b0: number[], t: number): number[] {
  let b = b0;
  let c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  if (c < 0) {
    b = b.map((v) => -v);
    c = -c;
  }
  if (c > 0.9995) {
    const r = a.map((v, i) => v + (b[i] - v) * t);
    const n = Math.hypot(...r);
    return r.map((v) => v / n);
  }
  const th = Math.acos(c);
  const s = Math.sin(th);
  const ka = Math.sin((1 - t) * th) / s;
  const kb = Math.sin(t * th) / s;
  return a.map((v, i) => ka * v + kb * b[i]);
}
const daMatriz = (m: number[], p: number[]): Camera => ({ R: [m[0], m[1], m[2], m[4], m[5], m[6], m[8], m[9], m[10]], t: [m[12], m[13], m[14]], p });
/** a câmera do momento entre dois quadros: a posição e a projeção em linha reta, a rotação pelo arco */
function cameraEntre(a: Camera, b: Camera, t: number): Camera {
  return {
    R: rotacao(slerp(quaternio(a.R), quaternio(b.R), t)),
    t: a.t.map((v, i) => v + (b.t[i] - v) * t),
    p: a.p.map((v, i) => v + (b.p[i] - v) * t),
  };
}
/** da vista da câmera m ao clip da câmera f (em coluna, 16 números): P_f · inversa(W_f) · W_m */
function relativa(f: Camera, m: Camera): Float32Array {
  // a rotação relativa Rf^T · Rm e a translação Rf^T · (tm − tf)
  const Rf = f.R;
  const Rm = m.R;
  const rel = new Array(9);
  for (let c = 0; c < 3; c++)
    for (let l = 0; l < 3; l++) rel[c * 3 + l] = Rf[l * 3] * Rm[c * 3] + Rf[l * 3 + 1] * Rm[c * 3 + 1] + Rf[l * 3 + 2] * Rm[c * 3 + 2];
  const d = [m.t[0] - f.t[0], m.t[1] - f.t[1], m.t[2] - f.t[2]];
  const tr = [0, 1, 2].map((l) => Rf[l * 3] * d[0] + Rf[l * 3 + 1] * d[1] + Rf[l * 3 + 2] * d[2]);
  // a projeção de f: x = P00·x + P02·z; y = P11·y + P12·z; w = −z (o z do clip não se usa: a profundidade é a do w)
  const [P00, P11, P02, P12] = f.p;
  const V = [rel[0], rel[1], rel[2], 0, rel[3], rel[4], rel[5], 0, rel[6], rel[7], rel[8], 0, tr[0], tr[1], tr[2], 1];
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    const x = V[c * 4];
    const y = V[c * 4 + 1];
    const z = V[c * 4 + 2];
    out[c * 4] = P00 * x + P02 * z;
    out[c * 4 + 1] = P11 * y + P12 * z;
    out[c * 4 + 2] = 0;
    out[c * 4 + 3] = -z;
  }
  return out;
}

// ---- Os shaders --------------------------------------------------------------------------------------------------------
const MALHA_VS = `
attribute vec2 a_uv;
attribute float a_z;
uniform mat4 u_M;
uniform vec4 u_proj;
uniform vec4 u_tela;
uniform vec4 u_plano;
uniform float u_modo;
uniform float u_logLonge;
uniform float u_fundo;
uniform float u_atras;
varying vec2 v_uv;
void main() {
  v_uv = a_uv;
  vec2 ndc = vec2(a_uv.x * 2.0 - 1.0, 1.0 - a_uv.y * 2.0);
  vec4 clip;
  float d = 0.9995;
  if (u_modo > 0.5) {
    vec2 r = vec2((ndc.x + u_proj.z) / u_proj.x, (ndc.y + u_proj.w) / u_proj.y);
    clip = a_z > 0.0 ? u_M * vec4(a_z * r, -a_z, 1.0) : u_M * vec4(r, -1.0, 0.0);
    if (a_z > 0.0) d = clamp(log2(1.0 + max(clip.w, 0.0)) / u_logLonge, 0.0, 0.999);
    d = min(d + u_atras, 0.9995);
    if (u_fundo > 0.5) d = 0.9999; // o último recurso: atrás de tudo
  } else {
    clip = vec4(ndc * u_plano.xx + u_plano.yz, 0.0, 1.0);
  }
  gl_Position = vec4(clip.xy * u_tela.xy + u_tela.zw * clip.w, (2.0 * d - 1.0) * clip.w, clip.w);
}`;
const MALHA_FS = `
precision mediump float;
uniform sampler2D u_img;
varying vec2 v_uv;
void main() { gl_FragColor = texture2D(u_img, v_uv); }`;
const TELA_VS = `
attribute vec2 a_p;
varying vec2 v_uv;
void main() { v_uv = a_p * 0.5 + 0.5; gl_Position = vec4(a_p, 0.0, 1.0); }`;
const TELA_FS = `
precision mediump float;
uniform sampler2D u_quadro;
uniform sampler2D u_noite;
uniform sampler2D u_mascara;
uniform float u_marinho;
uniform vec4 u_noiteC;
uniform vec4 u_mascaraC;
uniform vec2 u_tamanho;
uniform float u_dens;
varying vec2 v_uv;
const vec3 FUNDO = vec3(15.0, 42.0, 71.0) / 255.0;
const vec3 MAR = vec3(36.0, 64.0, 95.0) / 255.0;
void main() {
  vec4 f = texture2D(u_quadro, v_uv);
  vec4 c = f + vec4(FUNDO * u_marinho, u_marinho) * (1.0 - f.a);
  vec2 px = vec2(v_uv.x, 1.0 - v_uv.y) * u_tamanho;
  if (u_noiteC.w > 0.0) {
    vec2 q = (px - u_noiteC.xy) / (2.0 * u_noiteC.z) + 0.5;
    if (q.x >= 0.0 && q.x <= 1.0 && q.y >= 0.0 && q.y <= 1.0) {
      float sa = texture2D(u_noite, q).a * u_noiteC.w;
      vec3 s = MAR * sa;
      c = vec4(s * (1.0 - c.a) + c.rgb * (1.0 - sa) + min(s * c.a, c.rgb * sa), sa + c.a - sa * c.a);
    }
  }
  if (u_mascaraC.w > 0.0) {
    vec2 css = px / u_dens;
    vec2 mq = vec2(css.x * u_mascaraC.x, (css.y + u_mascaraC.z) * u_mascaraC.y);
    if (mq.x >= 0.0 && mq.x <= 1.0 && mq.y >= 0.0 && mq.y <= 1.0) c *= 1.0 - texture2D(u_mascara, mq).a;
  }
  gl_FragColor = c;
}`;

export type Desenho = {
  /** a imagem aberta mais perto do momento e o quadro dela */
  bm: ImageBitmap;
  m: number;
  /** as imagens do globo, desenhadas menores que a gravação (o globo da capa): com mipmaps */
  reduzir: (m: number) => boolean;
  /** a outra vizinha do momento, se aberta: preenche o que a de cima não vê (o que aparece de trás de um objeto perto) */
  bm2: ImageBitmap | null;
  m2: number;
  /** o momento: os quadros vizinhos e a fração entre eles */
  i0: number;
  i1: number;
  t: number;
  /** sem a profundidade: a escala em volta do foco (a decisão 85), em px CSS da janela gravada: C + (x − P)·k */
  plano: { C: number[]; P: number[]; k: number };
  /** da janela gravada para esta, em px CSS: [escala, x, y] (transformar, em viagem-quadros.ts) */
  tela: [number, number, number];
  /** a janela gravada (px CSS), o canvas (px CSS) e a densidade dele */
  view: { W: number; H: number };
  W: number;
  H: number;
  dens: number;
  marinho: number;
  /** a noite: o centro e o raio do globo no canvas (px do canvas) e a força; null sem ela */
  noite: { x: number; y: number; r: number; forca: number } | null;
  /** a máscara do título (na mesa, antes da passagem): a folha e a rolagem */
  mascara: { folha: TexImageSource & { width: number; height: number }; versao: number; y: number } | null;
};

export type Reprojecao = {
  desenhar(d: Desenho): boolean;
  /** a profundidade do conjunto (ou null, para a escala em volta do foco) */
  usar(p: Profundidade | null): void;
  /** desenha com a profundidade (e não só com a escala em volta do foco) */
  comProfundidade(): boolean;
  soltar(): void;
};

/**
 * O rasgo da malha: um quadrado da grade cujos quatro cantos têm profundidades de coisas diferentes (o batente da porta
 * na frente da loja, o prédio na frente da rua) não é uma superfície; esticado entre as duas, borrava a borda do que
 * está perto. Na inversa da profundidade (linear na tela, numa superfície plana), a diferença entre o canto mais perto e
 * o mais longe, sobre o mais perto: acima de RASGO, o quadrado sai da imagem de cima, e a de baixo (a outra vizinha, que
 * vê o que estava atrás) aparece ali.
 */
const RASGO = 0.3;
/** o empate das duas camadas na profundidade: a de baixo vai 5% de distância para trás; mais perto que isso, a de cima fica */
const EMPATE = 0.05;

/** A reprojeção no canvas, ou null sem WebGL (fica o canvas 2D). `noite`: a folha da noite, ou null. */
export function criarReprojecao(canvas: HTMLCanvasElement, noite: HTMLCanvasElement | null, aoPerder: () => void, aoVoltar: () => void): Reprojecao | null {
  // com a profundidade na tela: depois da passagem (sem a noite, a máscara e o marinho por baixo), as camadas vão direto
  // a ela, sem a textura do meio e a passada da composição
  const opcoes: WebGLContextAttributes = { alpha: true, premultipliedAlpha: true, antialias: false, depth: true, stencil: false, preserveDrawingBuffer: false, powerPreference: "default" };
  const gl2 = canvas.getContext("webgl2", opcoes);
  const gl = (gl2 ?? canvas.getContext("webgl", opcoes)) as WebGLRenderingContext | null;
  if (!gl) return null;
  const doisPontoZero = !!gl2;

  let prof: Profundidade | null = null;
  let perdido = false;
  // os recursos da GPU (refeitos se o contexto voltar)
  let pMalha: WebGLProgram;
  let pTela: WebGLProgram;
  let uM: Record<string, WebGLUniformLocation | null>;
  let uT: Record<string, WebGLUniformLocation | null>;
  let aUv = 0;
  let aZ = 0;
  let aP = 0;
  let bUv: WebGLBuffer;
  let bTela: WebGLBuffer;
  let fbo: WebGLFramebuffer;
  let tFbo: WebGLTexture;
  let rbProf: WebGLRenderbuffer;
  let tNoite: WebGLTexture | null = null;
  let tMascara: WebGLTexture | null = null;
  let versaoDaMascara = -1;
  let tamFbo = [0, 0];
  let malhaDe = ""; // a grade da malha atual (colunas × linhas)
  let C = 0; // os vértices por linha e as linhas, com o anel de fora
  let L = 0;
  // as duas camadas (a imagem de cima e a de baixo): a profundidade de cada uma e os triângulos dela
  type Triangulos = { buf: WebGLBuffer; n: number };
  type Camada = { z: WebGLBuffer; cheio: Triangulos; rasgado: Triangulos; zDe: number; idxDe: string; zs: Float32Array };
  let camadas: Camada[] = [];
  let indicesCheio = new Uint16Array(0);
  let indicesRasgado = new Uint16Array(0);
  // as texturas das imagens: as últimas 4 (ida e volta na mesma troca não sobe a imagem de novo)
  const texturas = new Map<number, { tex: WebGLTexture; bm: ImageBitmap }>();

  function programa(vs: string, fs: string) {
    const p = gl!.createProgram()!;
    for (const [tipo, fonte] of [
      [gl!.VERTEX_SHADER, vs],
      [gl!.FRAGMENT_SHADER, fs],
    ] as const) {
      const sh = gl!.createShader(tipo)!;
      gl!.shaderSource(sh, fonte);
      gl!.compileShader(sh);
      if (!gl!.getShaderParameter(sh, gl!.COMPILE_STATUS) && !gl!.isContextLost()) throw new Error(`viagem: shader: ${gl!.getShaderInfoLog(sh)}`);
      gl!.attachShader(p, sh);
    }
    gl!.linkProgram(p);
    if (!gl!.getProgramParameter(p, gl!.LINK_STATUS) && !gl!.isContextLost()) throw new Error(`viagem: programa: ${gl!.getProgramInfoLog(p)}`);
    return p;
  }
  const lugares = (p: WebGLProgram, nomes: string[]) => Object.fromEntries(nomes.map((n) => [n, gl!.getUniformLocation(p, n)]));
  function textura(filtro: number) {
    const t = gl!.createTexture()!;
    gl!.bindTexture(gl!.TEXTURE_2D, t);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, filtro);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
    return t;
  }
  function montar() {
    pMalha = programa(MALHA_VS, MALHA_FS);
    pTela = programa(TELA_VS, TELA_FS);
    uM = lugares(pMalha, ["u_M", "u_proj", "u_tela", "u_plano", "u_modo", "u_logLonge", "u_fundo", "u_atras", "u_img"]);
    uT = lugares(pTela, ["u_quadro", "u_noite", "u_mascara", "u_marinho", "u_noiteC", "u_mascaraC", "u_tamanho", "u_dens"]);
    aUv = gl!.getAttribLocation(pMalha, "a_uv");
    aZ = gl!.getAttribLocation(pMalha, "a_z");
    aP = gl!.getAttribLocation(pTela, "a_p");
    bUv = gl!.createBuffer()!;
    bTela = gl!.createBuffer()!;
    gl!.bindBuffer(gl!.ARRAY_BUFFER, bTela);
    gl!.bufferData(gl!.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl!.STATIC_DRAW);
    camadas = [0, 1].map(() => ({ z: gl!.createBuffer()!, cheio: { buf: gl!.createBuffer()!, n: 0 }, rasgado: { buf: gl!.createBuffer()!, n: 0 }, zDe: -1, idxDe: "", zs: new Float32Array(0) }));
    fbo = gl!.createFramebuffer()!;
    tFbo = textura(gl!.LINEAR);
    rbProf = gl!.createRenderbuffer()!;
    tamFbo = [0, 0];
    malhaDe = "";
    texturas.clear();
    versaoDaMascara = -1;
    tMascara = null;
    tNoite = null;
    if (noite) {
      tNoite = textura(gl!.LINEAR);
      gl!.pixelStorei(gl!.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, noite);
      gl!.pixelStorei(gl!.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    }
  }
  /**
   * A malha: um vértice por ponto da grade (ou 33 × 33, sem a profundidade), e um anel de fora, a BORDA da largura e da
   * altura além da imagem, com a profundidade do ponto da beira e a cor dela esticada (a textura presa à borda). Na troca
   * para uma imagem mais adiante na rota (a câmera já mais perto), a imagem não cobre a tela inteira: sobrava uma faixa
   * lisa de 7 a 20 px nos lados e no pé, que piscava a cada troca (também no canvas 2D, medido em 03.12.2026). Com a outra
   * vizinha por baixo, o anel é só dela (a de cima, esticada, cobriria o que a de baixo vê de verdade ali).
   */
  function malha(colunas: number, linhas: number) {
    const chave = `${colunas}x${linhas}`;
    if (chave === malhaDe) return;
    malhaDe = chave;
    C = colunas + 2;
    L = linhas + 2;
    if (C * L > 65535) throw new Error("viagem: a malha não cabe nos índices de 16 bits");
    const coord = (k: number, n: number) => (k === 0 ? -BORDA : k === n + 1 ? 1 + BORDA : (k - 1) / (n - 1));
    const uv = new Float32Array(C * L * 2);
    for (let j = 0; j < L; j++)
      for (let i = 0; i < C; i++) {
        uv[(j * C + i) * 2] = coord(i, colunas);
        uv[(j * C + i) * 2 + 1] = coord(j, linhas);
      }
    gl!.bindBuffer(gl!.ARRAY_BUFFER, bUv);
    gl!.bufferData(gl!.ARRAY_BUFFER, uv, gl!.STATIC_DRAW);
    for (const c of camadas) {
      c.zs = new Float32Array(C * L);
      gl!.bindBuffer(gl!.ARRAY_BUFFER, c.z);
      gl!.bufferData(gl!.ARRAY_BUFFER, c.zs, gl!.DYNAMIC_DRAW);
      c.zDe = -1;
      c.idxDe = "";
    }
  }
  /** a profundidade da imagem m na camada, de volta à distância; o anel de fora com a do ponto da beira */
  function profundidade(c: Camada, P: Profundidade, m: number) {
    if (c.zDe === m) return;
    const { colunas, linhas } = P;
    const [lo, hi] = P.quadros[m].z;
    const g = P.grades;
    const o = m * colunas * linhas;
    const z = c.zs;
    for (let j = 0; j < L; j++)
      for (let i = 0; i < C; i++) {
        const q = g[o + Math.min(linhas - 1, Math.max(0, j - 1)) * colunas + Math.min(colunas - 1, Math.max(0, i - 1))];
        z[j * C + i] = q ? Math.exp(lo + ((q - 1) / 254) * (hi - lo)) : 0;
      }
    gl!.bindBuffer(gl!.ARRAY_BUFFER, c.z);
    gl!.bufferSubData(gl!.ARRAY_BUFFER, 0, z);
    c.zDe = m;
    c.idxDe = "";
  }
  /** os triângulos da camada, nos dois jogos: o cheio (com o anel de fora, sem rasgo) e o rasgado (sem o anel, sem os
   *  quadrados em que a profundidade salta) */
  function triangulos(c: Camada) {
    const chave = `${malhaDe}|${c.zDe}`;
    if (chave === c.idxDe) return;
    c.idxDe = chave;
    const z = c.zs;
    if (indicesCheio.length !== (C - 1) * (L - 1) * 6) {
      indicesCheio = new Uint16Array((C - 1) * (L - 1) * 6);
      indicesRasgado = new Uint16Array((C - 1) * (L - 1) * 6);
    }
    const cheio = indicesCheio;
    const rasgado = indicesRasgado;
    let k = 0;
    let r = 0;
    for (let j = 0; j < L - 1; j++)
      for (let i = 0; i < C - 1; i++) {
        const a = j * C + i;
        const b = a + 1;
        const cc = a + C;
        const d = cc + 1;
        cheio[k++] = a;
        cheio[k++] = cc;
        cheio[k++] = b;
        cheio[k++] = b;
        cheio[k++] = cc;
        cheio[k++] = d;
        if (i === 0 || j === 0 || i === C - 2 || j === L - 2) continue;
        // sem listas: isto corre a cada troca de imagem, em ~5 mil quadrados
        const wa = z[a] > 0 ? 1 / z[a] : 0;
        const wb = z[b] > 0 ? 1 / z[b] : 0;
        const wc = z[cc] > 0 ? 1 / z[cc] : 0;
        const wd = z[d] > 0 ? 1 / z[d] : 0;
        const mx = Math.max(wa, wb, wc, wd);
        if (mx > 0 && (mx - Math.min(wa, wb, wc, wd)) / mx > RASGO) continue;
        rasgado[r++] = a;
        rasgado[r++] = cc;
        rasgado[r++] = b;
        rasgado[r++] = b;
        rasgado[r++] = cc;
        rasgado[r++] = d;
      }
    gl!.bindBuffer(gl!.ELEMENT_ARRAY_BUFFER, c.cheio.buf);
    gl!.bufferData(gl!.ELEMENT_ARRAY_BUFFER, cheio, gl!.DYNAMIC_DRAW);
    c.cheio.n = k;
    gl!.bindBuffer(gl!.ELEMENT_ARRAY_BUFFER, c.rasgado.buf);
    gl!.bufferData(gl!.ELEMENT_ARRAY_BUFFER, rasgado.subarray(0, r), gl!.DYNAMIC_DRAW);
    c.rasgado.n = r;
  }
  function texturaDa(bm: ImageBitmap, m: number, reduzir: boolean) {
    const ja = texturas.get(m);
    if (ja && ja.bm === bm) {
      texturas.delete(m);
      texturas.set(m, ja); // a mais recente por último
      return ja.tex;
    }
    if (ja) gl!.deleteTexture(ja.tex);
    texturas.delete(m);
    while (texturas.size >= 4) {
      const [k, v] = texturas.entries().next().value!;
      gl!.deleteTexture(v.tex);
      texturas.delete(k);
    }
    // com mipmaps no WebGL 2 só as do globo (o da capa fica menor que a imagem: sem eles, a hachura tremeria na redução);
    // as outras vão à tela perto de 1:1, e os mipmaps de uma imagem de 2304 × 1296 a cada troca pesavam na GPU da mesa
    const mip = doisPontoZero && reduzir;
    const tex = textura(mip ? gl!.LINEAR_MIPMAP_LINEAR : gl!.LINEAR);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, bm);
    if (mip) gl!.generateMipmap(gl!.TEXTURE_2D);
    texturas.set(m, { tex, bm });
    return tex;
  }
  function alvo(w: number, h: number) {
    if (tamFbo[0] === w && tamFbo[1] === h) return;
    tamFbo = [w, h];
    gl!.bindTexture(gl!.TEXTURE_2D, tFbo);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, w, h, 0, gl!.RGBA, gl!.UNSIGNED_BYTE, null);
    gl!.bindRenderbuffer(gl!.RENDERBUFFER, rbProf);
    gl!.renderbufferStorage(gl!.RENDERBUFFER, gl!.DEPTH_COMPONENT16, w, h);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, fbo);
    gl!.framebufferTexture2D(gl!.FRAMEBUFFER, gl!.COLOR_ATTACHMENT0, gl!.TEXTURE_2D, tFbo, 0);
    gl!.framebufferRenderbuffer(gl!.FRAMEBUFFER, gl!.DEPTH_ATTACHMENT, gl!.RENDERBUFFER, rbProf);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
  }
  /** uma camada: a imagem m levada à câmera do momento f (com a profundidade) ou pela escala (sem ela) */
  function camada(c: Camada, bm: ImageBitmap, m: number, f: Camera | null, P: Profundidade | null, d: Desenho, jogo: "cheio" | "rasgado", logLonge: number, fundo = false, atras = 0) {
    gl!.uniform1f(uM.u_fundo, fundo ? 1 : 0);
    gl!.uniform1f(uM.u_atras, atras);
    if (P && f) {
      profundidade(c, P, m);
      triangulos(c);
      const qm = P.quadros[m];
      gl!.uniformMatrix4fv(uM.u_M, false, relativa(f, daMatriz(qm.m, qm.p)));
      gl!.uniform4f(uM.u_proj, qm.p[0], qm.p[1], qm.p[2], qm.p[3]);
      gl!.uniform1f(uM.u_modo, 1);
      gl!.uniform1f(uM.u_logLonge, logLonge);
    } else {
      triangulos(c);
      const { C: Cc, P: Pp, k } = d.plano;
      const bx = (2 * Cc[0] + (d.view.W - 2 * Pp[0]) * k) / d.view.W - 1;
      const by = 1 - (2 * Cc[1] + (d.view.H - 2 * Pp[1]) * k) / d.view.H;
      gl!.uniform4f(uM.u_plano, k, bx, by, 0);
      gl!.uniform1f(uM.u_modo, 0);
      gl!.uniform1f(uM.u_logLonge, 1);
    }
    gl!.activeTexture(gl!.TEXTURE0);
    gl!.bindTexture(gl!.TEXTURE_2D, texturaDa(bm, m, d.reduzir(m)));
    gl!.uniform1i(uM.u_img, 0);
    gl!.bindBuffer(gl!.ARRAY_BUFFER, c.z);
    gl!.enableVertexAttribArray(aZ);
    gl!.vertexAttribPointer(aZ, 1, gl!.FLOAT, false, 0, 0);
    const t = c[jogo];
    gl!.bindBuffer(gl!.ELEMENT_ARRAY_BUFFER, t.buf);
    gl!.drawElements(gl!.TRIANGLES, t.n, gl!.UNSIGNED_SHORT, 0);
  }

  montar();
  const perder = (e: Event) => {
    e.preventDefault(); // pede a volta do contexto
    perdido = true;
    aoPerder();
  };
  const voltar = () => {
    perdido = false;
    try {
      montar();
      aoVoltar();
    } catch {
      perdido = true;
    }
  };
  canvas.addEventListener("webglcontextlost", perder);
  canvas.addEventListener("webglcontextrestored", voltar);

  return {
    usar(p) {
      prof = p;
      malhaDe = "";
    },
    comProfundidade: () => !!prof,
    desenhar(d) {
      if (perdido || gl.isContextLost()) return false;
      const P = prof && d.m < prof.quadros.length && d.i1 < prof.quadros.length ? prof : null;
      const cw = canvas.width;
      const ch = canvas.height;
      const direto = d.marinho >= 1 && !d.noite && !d.mascara;
      if (!direto) alvo(cw, ch);
      // 1. as camadas, na textura (ou direto na tela): a de baixo (a outra vizinha, inteira) e, por cima, a mais perto
      // (rasgada onde a profundidade salta; sem o anel, se houver a de baixo)
      gl.bindFramebuffer(gl.FRAMEBUFFER, direto ? null : fbo);
      gl.viewport(0, 0, cw, ch);
      gl.clearColor(0, 0, 0, 0);
      gl.clearDepth(1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(pMalha);
      gl.disable(gl.BLEND);
      malha(P ? P.colunas : 33, P ? P.linhas : 33);
      const [s, tx, ty] = d.tela;
      gl.uniform4f(uM.u_tela, (s * d.view.W) / d.W, (s * d.view.H) / d.H, (2 * tx + s * d.view.W) / d.W - 1, 1 - (2 * ty + s * d.view.H) / d.H);
      gl.bindBuffer(gl.ARRAY_BUFFER, bUv);
      gl.enableVertexAttribArray(aUv);
      gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 0, 0);
      let f: Camera | null = null;
      if (P) {
        const qa = P.quadros[d.i0];
        const qb = P.quadros[d.i1];
        f = cameraEntre(daMatriz(qa.m, qa.p), daMatriz(qb.m, qb.p), d.t);
        gl.enable(gl.DEPTH_TEST);
        gl.depthFunc(gl.LESS);
      } else gl.disable(gl.DEPTH_TEST);
      const embaixo = P && d.bm2 && d.m2 !== d.m && d.m2 < P.quadros.length;
      // a escala da profundidade do teste, a mesma nas duas: o ln da maior, com folga
      const logLonge = P ? Math.max(1, (Math.max(P.quadros[d.m].z[1], embaixo ? P.quadros[d.m2].z[1] : 0) + 2) / Math.LN2) : 1;
      if (embaixo) {
        // Num teste de profundidade só, da frente para trás (a GPU pinta cada pixel uma vez): a de cima rasgada; a de baixo
        // rasgada, um pouco para trás (a de cima ganha o empate; a de baixo só aparece onde a de cima se rasgou ou onde ela
        // vê algo de fato mais perto, o que a de cima perdeu no rasgo); e a de baixo inteira e esticada no fundo, o último
        // recurso, onde nenhuma das duas vê.
        camada(camadas[0], d.bm, d.m, f, P, d, "rasgado", logLonge);
        camada(camadas[1], d.bm2!, d.m2, f, P, d, "rasgado", logLonge, false, Math.log2(1 + EMPATE) / logLonge);
        camada(camadas[1], d.bm2!, d.m2, f, P, d, "cheio", logLonge, true);
      } else camada(camadas[0], d.bm, d.m, f, P, d, "cheio", logLonge);
      gl.disableVertexAttribArray(aZ);
      gl.disableVertexAttribArray(aUv);
      gl.disable(gl.DEPTH_TEST);
      if (direto) return true;
      // 2. a composição na tela
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, cw, ch);
      gl.useProgram(pTela);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tFbo);
      gl.uniform1i(uT.u_quadro, 0);
      gl.uniform1f(uT.u_marinho, d.marinho);
      gl.uniform2f(uT.u_tamanho, cw, ch);
      gl.uniform1f(uT.u_dens, d.dens);
      if (d.noite && tNoite) {
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, tNoite);
        gl.uniform1i(uT.u_noite, 1);
        gl.uniform4f(uT.u_noiteC, d.noite.x, d.noite.y, d.noite.r, d.noite.forca);
      } else gl.uniform4f(uT.u_noiteC, 0, 0, 1, 0);
      if (d.mascara) {
        if (versaoDaMascara !== d.mascara.versao || !tMascara) {
          if (!tMascara) tMascara = textura(gl.LINEAR);
          gl.bindTexture(gl.TEXTURE_2D, tMascara);
          gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, d.mascara.folha);
          versaoDaMascara = d.mascara.versao;
        }
        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, tMascara);
        gl.uniform1i(uT.u_mascara, 2);
        gl.uniform4f(uT.u_mascaraC, 1 / d.mascara.folha.width, 1 / d.mascara.folha.height, d.mascara.y, 1);
      } else gl.uniform4f(uT.u_mascaraC, 1, 1, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, bTela);
      gl.enableVertexAttribArray(aP);
      gl.vertexAttribPointer(aP, 2, gl.FLOAT, false, 0, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disableVertexAttribArray(aP);
      return true;
    },
    soltar() {
      canvas.removeEventListener("webglcontextlost", perder);
      canvas.removeEventListener("webglcontextrestored", voltar);
      for (const v of texturas.values()) gl.deleteTexture(v.tex);
      texturas.clear();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
