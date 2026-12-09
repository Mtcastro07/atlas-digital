// O globo que gira na capa (o protótipo da decisão 115, 08.12.2026; só com ?giro no endereço). O pedido: "fazer o globo se
// mexer, mesmo com a estrutura atual da animação de rolagem, sem pesar dentro da mesa e do celular".
//
// O globo da capa é o primeiro quadro gravado da viagem (a decisão 90): uma imagem, de frente para Niterói. Girar com
// imagens pediria centenas delas; girar com o motor 3D traria de volta o peso que a decisão 83 tirou do aparelho. Aqui, o
// mesmo desenho do motor (viagem-motor.ts: a esfera com a luz do pôster, a grade, as faixas da gravura e a costa no nível
// de 0,04°, o do quadro 0) sai de dois desenhos por quadro num canvas WebGL 2 do tamanho do globo:
//   1. um quadrado: cada pixel acha o ponto da esfera que a câmera do quadro 0 vê ali (a abertura de 3°), e dele a luz da
//      esfera, a grade e as faixas (linhas de latitude, com a largura e o tom do motor, pela luz da vista; onde há terra, por
//      uma folha de 4096 × 402 com a cobertura de cada faixa), a noite da hora da visita e a máscara do título (na mesa);
//   2. os ~23 mil segmentos da costa, numa chamada instanciada (4 vértices cada), com o lado de trás descartado.
// Nada de three.js: os dados assados (ferramentas/viagem/assar-giro.mjs, 109 KB) e dois programas pequenos.
//
// De frente para Niterói (LON_FINAL), o desenho é o do quadro 0: quem o mostra, parado, segue sendo a imagem gravada; o
// giro só cobre o globo enquanto ele está virado para outro lado (ilhas/viagem-quadros.ts).

const RAD = Math.PI / 180;
/** a câmera do quadro 0 (viagem-motor.ts, cameraEm em p = 0): sobre 12° de latitude, com a abertura de 3° */
const LAT_DA_VISTA = 12;
const FOV0 = 3;
/** as colunas da folha das faixas (0,088° cada: a ~0,5 px na tela da mesa) */
const COLUNAS = 4096;

/** O que o shader lê, já pronto: a cobertura das faixas e os segmentos da costa. */
export type DadosDoGiro = { faixas: Uint8Array; linhas: number; lat0: number; passo: number; costa: Float32Array; segmentos: number };

/** Baixa e prepara os dados do giro (public/viagem/giro.bin.gz). */
export async function dadosDoGiro(sinal?: AbortSignal): Promise<DadosDoGiro> {
  const r = await fetch("/viagem/giro.bin.gz", { signal: sinal });
  if (!r.ok || !r.body) throw new Error(`giro: ${r.status}`);
  const buf = await new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
  const v = new DataView(buf);
  if (String.fromCharCode(v.getUint8(0), v.getUint8(1), v.getUint8(2), v.getUint8(3)) !== "GIR1") throw new Error("giro: arquivo");
  const nF = v.getUint32(4, true);
  const nT = v.getUint32(8, true);
  const nP = v.getUint32(12, true);
  const lat0 = v.getFloat32(16, true);
  const passo = v.getFloat32(20, true);
  let o = 24;
  // a cobertura de cada faixa por coluna (a fração da coluna que ela cobre), na linha dela
  let linhas = 0;
  for (let i = 0; i < nF; i++) linhas = Math.max(linhas, v.getUint16(o + i * 6, true) + 1);
  const soma = new Float32Array(COLUNAS * linhas);
  for (let i = 0; i < nF; i++, o += 6) {
    const k = v.getUint16(o, true);
    const x0 = ((v.getInt16(o + 2, true) / 100 + 180) / 360) * COLUNAS;
    const x1 = ((v.getInt16(o + 4, true) / 100 + 180) / 360) * COLUNAS;
    for (let c = Math.max(0, Math.floor(x0)); c < Math.min(COLUNAS, Math.ceil(x1)); c++) soma[k * COLUNAS + c] += Math.min(c + 1, x1) - Math.max(c, x0);
  }
  const faixas = new Uint8Array(soma.length);
  for (let i = 0; i < soma.length; i++) faixas[i] = Math.round(255 * Math.min(1, soma[i]));
  // os trechos da costa em segmentos (lon0, lat0, lon1, lat1, em graus)
  const tamanhos: number[] = [];
  for (let i = 0; i < nT; i++, o += 2) tamanhos.push(v.getUint16(o, true));
  const segmentos = nP - nT;
  const costa = new Float32Array(segmentos * 4);
  let s = 0;
  for (const n of tamanhos) {
    for (let k = 0; k < n; k++, o += 4) {
      const lon = v.getInt16(o, true) / 100;
      const lat = v.getInt16(o + 2, true) / 100;
      if (k > 0) {
        costa[s * 4 + 2] = lon;
        costa[s * 4 + 3] = lat;
        s++;
      }
      if (k < n - 1) {
        costa[s * 4] = lon;
        costa[s * 4 + 1] = lat;
      }
    }
  }
  return { faixas, linhas, lat0, passo, costa, segmentos };
}

/** a direção (unitária) de um ponto [lon, lat], com x em (0, 0), y em (90, 0) e z no polo norte */
function direcao(lon: number, lat: number): [number, number, number] {
  const f = lat * RAD;
  const l = lon * RAD;
  return [Math.cos(f) * Math.cos(l), Math.cos(f) * Math.sin(l), Math.sin(f)];
}
/** a base da câmera de frente para a longitude lon (as colunas: direita, cima e para a câmera), como o lookAt do three */
function base(lon: number) {
  const c = direcao(lon, LAT_DA_VISTA);
  // cima: o norte, tirado o componente da vista; direita: cima × para a câmera
  const nz = c[2];
  const cima = [-nz * c[0], -nz * c[1], 1 - nz * c[2]];
  const L = Math.hypot(cima[0], cima[1], cima[2]);
  for (let i = 0; i < 3; i++) cima[i] /= L;
  const dir = [cima[1] * c[2] - cima[2] * c[1], cima[2] * c[0] - cima[0] * c[2], cima[0] * c[1] - cima[1] * c[0]];
  return { dir, cima, c };
}

/** A geometria: o centro e o raio do globo no canvas (px CSS), a densidade do canvas e a abertura do quadro 0. */
export type GeometriaDoGiro = {
  /** o centro do globo no canvas e o raio, em px CSS */
  cx: number;
  cy: number;
  r: number;
  /** o tamanho do canvas, em px CSS, e a densidade dele */
  w: number;
  h: number;
  dens: number;
  /** o raio do globo sobre a meia altura da janela gravada (a abertura do quadro 0: viagem-motor.ts, rho em p = 0) */
  rho: number;
  /** as larguras do motor na janela gravada, em px CSS, já na escala daqui: a faixa mais clara, a costa e a grade */
  faixa: number;
  costa: number;
  grade: number;
};
/** A máscara do título (na mesa): a folha em px CSS da página e onde o canvas está na página agora. */
export type MascaraDoGiro = { folha: TexImageSource & { width: number; height: number }; versao: number; x: number; y: number } | null;

export type Giro = {
  /** o nome da placa de vídeo que o WebGL informa */
  placa: string;
  medir: (g: GeometriaDoGiro) => void;
  /** desenha o globo com a vista sobre a longitude lon; sol: o ponto subsolar; noite: a força da noite (0 a 1) */
  desenhar: (lon: number, sol: { lon: number; lat: number }, noite: number, mascara: MascaraDoGiro) => void;
  /** o ponto [lon, lat] no canvas (px CSS) com a vista sobre lonDaVista, e o quanto ele está de frente (> 0: à vista) */
  projetar: (lonDaVista: number, lon: number, lat: number) => { x: number; y: number; frente: number };
  desligar: () => void;
};

/** a placa que desenha sem a GPU (o Firefox sem a aceleração, a decisão 105): nela, o giro não liga */
export const SEM_PLACA = /swiftshader|llvmpipe|softpipe|warp|basic render|microsoft basic|software/i;

const COMUM = `#version 300 es
precision highp float;
const vec3 CREME = vec3(243.0, 239.0, 236.0) / 255.0;
const vec3 MAR = vec3(36.0, 64.0, 95.0) / 255.0;
uniform vec2 uTam;      // o canvas, em px do dispositivo
uniform vec3 uSol;      // o sol, na direção do mundo
uniform float uNoite;
uniform sampler2D uMasc;
uniform float uMascOn;
uniform vec4 uMascA;    // do pixel do canvas (y para baixo) à folha da máscara: uv = px * xy + zw
// a cobertura de um pixel (uma caixa de 1 px) por uma linha de largura w, com o centro a d px dele
float cobre(float d, float w) { return max(0.0, min(d + 0.5, 0.5 * w) - max(d - 0.5, -0.5 * w)); }
// a noite (viagem-quadros.ts, a folha da noite): escurece até o mar mais claro, nunca abaixo
vec3 noite(vec3 c, vec3 mundo) {
  float a = 0.6 * (1.0 - smoothstep(-0.1, 0.05, dot(normalize(mundo), uSol))) * uNoite;
  return mix(c, min(c, MAR), a);
}
float mascara() {
  if (uMascOn < 0.5) return 1.0;
  vec2 px = vec2(gl_FragCoord.x, uTam.y - gl_FragCoord.y);
  return 1.0 - texture(uMasc, px * uMascA.xy + uMascA.zw).a;
}
`;

const VERT_QUADRADO = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID & 1) << 2) - 1.0, float((gl_VertexID & 2) << 1) - 1.0);
  gl_Position = vec4(p, 0.0, 1.0);
}`;

const FRAG_ESFERA = `${COMUM}
uniform vec3 uC;        // o centro do globo (px do dispositivo, y para baixo) e o raio
uniform vec3 uAbertura; // tan α, sen α e a distância da câmera (em raios)
uniform mat3 uBase;     // da câmera ao mundo
uniform vec3 uLarg;     // a faixa mais clara, a grade (px do dispositivo)
uniform sampler2D uFaixas;
uniform vec3 uGrade;    // as linhas da folha das faixas, a latitude da primeira e o passo
out vec4 cor;
const float PI = 3.14159265359;
const vec3 LUZ = vec3(-0.8, 0.42, 0.42) / 0.9849;
void main() {
  vec2 px = vec2(gl_FragCoord.x, uTam.y - gl_FragCoord.y);
  vec2 p = (px - uC.xy) / uC.z;
  p.y = -p.y;
  float s = length(p);
  float borda = clamp((1.0 - s) * uC.z + 0.5, 0.0, 1.0);
  if (borda <= 0.0) { cor = vec4(0.0); return; }
  // o raio da câmera (a 1 / sen α do centro) até a esfera
  vec3 d = normalize(vec3(p * uAbertura.x, -1.0));
  float b = uAbertura.z * d.z;
  float t = -b - sqrt(max(b * b - (uAbertura.z * uAbertura.z - 1.0), 0.0));
  vec3 n = normalize(vec3(0.0, 0.0, uAbertura.z) + t * d);
  // a luz e a sombra do pôster (viagem-motor.ts, a esfera), no disco
  vec2 q = n.xy;
  vec3 c = vec3(15.0, 42.0, 71.0) / 255.0;
  float ds = length(q - vec2(0.53, -0.279)) / 1.2;
  c = mix(c, vec3(4.0, 14.0, 28.0) / 255.0, ds < 0.6 ? mix(0.62, 0.3, ds / 0.6) : mix(0.3, 0.0, clamp((ds - 0.6) / 0.4, 0.0, 1.0)));
  float dl = length(q - vec2(-0.442, 0.232)) / 1.5;
  vec3 cl = dl < 0.38 ? mix(vec3(58.0, 104.0, 152.0), vec3(30.0, 70.0, 112.0), dl / 0.38) / 255.0 : vec3(30.0, 70.0, 112.0) / 255.0;
  c = mix(c, cl, dl < 0.38 ? mix(0.45, 0.3, dl / 0.38) : mix(0.3, 0.0, clamp((dl - 0.38) / 0.62, 0.0, 1.0)));
  c = mix(c, vec3(6.0, 23.0, 41.0) / 255.0, 0.45 * smoothstep(0.86, 1.0, length(q)));
  // o ponto no mundo
  vec3 m = uBase * n;
  float lat = degrees(asin(clamp(m.z, -1.0, 1.0)));
  float lon = degrees(atan(m.y, m.x));
  // a grade: os paralelos e os meridianos a cada 15°, de -75° a 75° (a 20%)
  float gp = sin(lat * PI / 15.0);
  float gm = sin(lon * PI / 15.0);
  float dp = abs(gp) / max(length(vec2(dFdx(gp), dFdy(gp))), 1e-6);
  float dm = abs(gm) / max(length(vec2(dFdx(gm), dFdy(gm))), 1e-6);
  float ag = 0.2 * cobre(dp, uLarg.y) * step(abs(lat), 75.5);
  float am = 0.2 * cobre(dm, uLarg.y) * step(abs(lat), 75.0);
  c = mix(c, CREME, ag);
  c = mix(c, CREME, am);
  // as faixas da gravura: a linha de latitude mais perto, onde há terra; a largura e o tom pela luz da vista (o motor)
  float x = (lat - uGrade.y) / uGrade.z;
  float k = floor(x + 0.5);
  float gx = max(length(vec2(dFdx(x), dFdy(x))), 1e-6);
  float vt = pow(clamp((dot(n, LUZ) + 0.05) / 0.85, 0.0, 1.0), 1.25) * (0.45 + 0.55 * sqrt(max(n.z, 0.0)));
  float w = uLarg.x * (1.1 + 4.2 * pow(vt, 1.2)) / 5.3;
  float terra = (k >= 0.0 && k < uGrade.x) ? texture(uFaixas, vec2((lon + 180.0) / 360.0, (k + 0.5) / uGrade.x)).r : 0.0;
  float cob = cobre(abs(x - k) / gx, w);
  // com as faixas a menos de ~2 px umas das outras (na borda de cima e de baixo), a média delas, sem o moiré
  cob = mix(cob, min(1.0, w * gx), smoothstep(0.45, 0.8, gx));
  c = mix(c, CREME, terra * cob * (0.14 + 0.84 * pow(vt, 0.85)));
  c = noite(c, m);
  float a = borda * mascara();
  cor = vec4(c * a, a);
}`;

const VERT_COSTA = `#version 300 es
in vec4 aSeg;           // lon0, lat0, lon1, lat1 (graus)
uniform vec2 uTam;
uniform vec3 uC;
uniform vec3 uAbertura;
uniform mat3 uParaCamera;
uniform float uLarg;
out float vLado;
out float vFrente;
out vec3 vMundo;
vec3 esfera(vec2 g) { float f = radians(g.y), l = radians(g.x); return vec3(cos(f) * cos(l), cos(f) * sin(l), sin(f)); }
vec2 tela(vec3 pc) { vec2 s = pc.xy / (uAbertura.z - pc.z) / uAbertura.x; return uC.xy + vec2(s.x, -s.y) * uC.z; }
void main() {
  float t = float(gl_VertexID & 1);
  float lado = float(gl_VertexID & 2) - 1.0;
  vec3 a = esfera(aSeg.xy);
  vec3 b = esfera(aSeg.zw);
  vec3 ca = uParaCamera * a;
  vec3 cb = uParaCamera * b;
  // inteiro atrás do horizonte: fora do recorte, sem desenho
  if (ca.z < uAbertura.y && cb.z < uAbertura.y) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 A = tela(ca);
  vec2 B = tela(cb);
  vec2 u = B - A;
  float L = length(u);
  u = L > 1e-4 ? u / L : vec2(1.0, 0.0);
  vec2 nr = vec2(-u.y, u.x);
  float meia = 0.5 * uLarg + 1.0;
  vec2 P = mix(A, B, t) + nr * lado * meia;
  vLado = lado * meia;
  vFrente = mix(ca.z, cb.z, t) - uAbertura.y;
  vMundo = mix(a, b, t);
  gl_Position = vec4(P.x / uTam.x * 2.0 - 1.0, 1.0 - P.y / uTam.y * 2.0, 0.0, 1.0);
}`;

const FRAG_COSTA = `${COMUM}
uniform float uLarg;
in float vLado;
in float vFrente;
in vec3 vMundo;
out vec4 cor;
void main() {
  if (vFrente <= 0.0) discard;
  float a = 0.55 * cobre(abs(vLado), uLarg) * mascara();
  cor = vec4(noite(CREME, vMundo) * a, a);
}`;

/** Cria o giro no canvas; null sem WebGL 2, sem a placa de vídeo (o desenho pela CPU) ou numa falha. */
export function criarGiro(canvas: HTMLCanvasElement, dados: DadosDoGiro): Giro | null {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: "low-power" });
  if (!gl) return null;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const placa = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
  const soltar = () => gl.getExtension("WEBGL_lose_context")?.loseContext();
  if (SEM_PLACA.test(placa)) {
    soltar();
    return null;
  }
  const programa = (vs: string, fs: string) => {
    const p = gl.createProgram();
    for (const [tipo, fonte] of [
      [gl.VERTEX_SHADER, vs],
      [gl.FRAGMENT_SHADER, fs],
    ] as const) {
      const s = gl.createShader(tipo)!;
      gl.shaderSource(s, fonte);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(`giro: ${gl.getShaderInfoLog(s)}`);
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, "aSeg");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`giro: ${gl.getProgramInfoLog(p)}`);
    const u: Record<string, WebGLUniformLocation | null> = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) as number;
    for (let i = 0; i < n; i++) {
      const nome = gl.getActiveUniform(p, i)!.name;
      u[nome] = gl.getUniformLocation(p, nome);
    }
    return { p, u };
  };
  let esfera: ReturnType<typeof programa>;
  let costa: ReturnType<typeof programa>;
  try {
    esfera = programa(VERT_QUADRADO, FRAG_ESFERA);
    costa = programa(VERT_COSTA, FRAG_COSTA);
  } catch {
    soltar();
    return null;
  }
  // a folha das faixas (R8) e a da máscara (RGBA, trocada quando a versão muda)
  const texFaixas = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, texFaixas);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, COLUNAS, dados.linhas, 0, gl.RED, gl.UNSIGNED_BYTE, dados.faixas);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const texMasc = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, texMasc);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  let versaoDaMascara = -1;
  let tamanhoDaMascara = [1, 1];
  // a costa: um segmento por instância, 4 vértices em tira
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, dados.costa, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  gl.vertexAttribDivisor(0, 1);
  gl.bindVertexArray(null);
  const vazio = gl.createVertexArray();

  let G: GeometriaDoGiro = { cx: 0, cy: 0, r: 1, w: 1, h: 1, dens: 1, rho: 0.72, faixa: 0.66, costa: 0.36, grade: 0.24 };
  let abertura = [0, 0, 1];
  const medir = (g: GeometriaDoGiro) => {
    G = g;
    const w = Math.max(1, Math.round(g.w * g.dens));
    const h = Math.max(1, Math.round(g.h * g.dens));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    // a abertura do quadro 0: o meio-ângulo α que o globo ocupa visto da câmera (viagem-motor.ts, Dd = R / sen α)
    const a = Math.atan(g.rho * Math.tan((FOV0 / 2) * RAD));
    abertura = [Math.tan(a), Math.sin(a), 1 / Math.sin(a)];
  };
  const projetar = (lonDaVista: number, lon: number, lat: number) => {
    const { dir, cima, c } = base(lonDaVista);
    const p = direcao(lon, lat);
    const pc = [0, 1, 2].map((i) => [dir, cima, c][i][0] * p[0] + [dir, cima, c][i][1] * p[1] + [dir, cima, c][i][2] * p[2]);
    const k = 1 / (abertura[2] - pc[2]) / abertura[0];
    return { x: G.cx + pc[0] * k * G.r, y: G.cy - pc[1] * k * G.r, frente: pc[2] - abertura[1] };
  };

  const desenhar = (lon: number, sol: { lon: number; lat: number }, noite: number, mascara: MascaraDoGiro) => {
    const { dir, cima, c } = base(lon);
    const W = canvas.width;
    const H = canvas.height;
    const d = W / G.w; // a densidade real do canvas
    gl.viewport(0, 0, W, H);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const s = direcao(sol.lon, sol.lat);
    // a máscara: a folha nova sobe à GPU uma vez por versão
    if (mascara && mascara.versao !== versaoDaMascara) {
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texMasc);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mascara.folha);
      versaoDaMascara = mascara.versao;
      tamanhoDaMascara = [mascara.folha.width, mascara.folha.height];
    }
    const mascA = mascara ? [1 / d / tamanhoDaMascara[0], 1 / d / tamanhoDaMascara[1], mascara.x / tamanhoDaMascara[0], mascara.y / tamanhoDaMascara[1]] : [0, 0, 0, 0];
    const comuns = (u: Record<string, WebGLUniformLocation | null>) => {
      gl.uniform2f(u.uTam, W, H);
      gl.uniform3f(u.uSol, s[0], s[1], s[2]);
      gl.uniform1f(u.uNoite, noite);
      gl.uniform1i(u.uMasc, 1);
      gl.uniform1f(u.uMascOn, mascara ? 1 : 0);
      gl.uniform4f(u.uMascA, mascA[0], mascA[1], mascA[2], mascA[3]);
      gl.uniform3f(u.uC, G.cx * d, G.cy * d, G.r * d);
      gl.uniform3f(u.uAbertura, abertura[0], abertura[1], abertura[2]);
    };
    // 1. a esfera, a grade e as faixas
    gl.disable(gl.BLEND);
    gl.useProgram(esfera.p);
    comuns(esfera.u);
    gl.uniformMatrix3fv(esfera.u.uBase, false, [...dir, ...cima, ...c]);
    gl.uniform3f(esfera.u.uLarg, G.faixa * d, G.grade * d, 0);
    gl.uniform1i(esfera.u.uFaixas, 0);
    gl.uniform3f(esfera.u.uGrade, dados.linhas, dados.lat0, dados.passo);
    gl.bindVertexArray(vazio);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    // 2. a costa, por cima
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(costa.p);
    comuns(costa.u);
    // do mundo à câmera: a transposta da base (as linhas)
    gl.uniformMatrix3fv(costa.u.uParaCamera, true, [...dir, ...cima, ...c]);
    gl.uniform1f(costa.u.uLarg, G.costa * d);
    gl.bindVertexArray(vao);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, dados.segmentos);
    gl.bindVertexArray(null);
  };

  return {
    placa,
    medir,
    desenhar,
    projetar,
    desligar: () => {
      gl.deleteBuffer(vbo);
      gl.deleteVertexArray(vao);
      gl.deleteVertexArray(vazio);
      gl.deleteTexture(texFaixas);
      gl.deleteTexture(texMasc);
      gl.deleteProgram(esfera.p);
      gl.deleteProgram(costa.p);
      soltar();
    },
  };
}
