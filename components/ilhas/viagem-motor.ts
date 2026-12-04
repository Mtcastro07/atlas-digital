// A viagem do globo ao balcão (o item 32; decisões 36 e 37 de registros/atlas/decisoes.md; a parte AS, 26.11.2026). O
// protótipo aprovado (direcao/prototipos/adicoes-r7/, a parte AP, a versão "presa", da decisão 38), portado: uma câmera só, em WebGL,
// ligada à rolagem, do globo da capa até o balcão de um comércio de Icaraí, sem corte e sem fusão de cor. O estudo dos
// premiados e a fórmula: direcao/prototipos/adicoes-r7/estudo.md.
//
// Desde a decisão 83 (01.12.2026), este motor não roda mais no aparelho do visitante: ele é a câmera que grava os quadros
// da viagem (ferramentas/viagem/gravar-quadros.mjs, com ?gravar=<densidade> no endereço, contra o build de produção desta
// máquina), e o site desenha os quadros gravados (ilhas/viagem-quadros.ts). Mudou a cena aqui, grave os quadros de novo.
//
// A passagem com o motor da carta (ilhas/carta-viva.tsx), que gira o globo no alto: na mesa, ele vira o globo para Niterói
// enquanto o texto da capa sobe, e a viagem o assume parado no lugar, de frente para Niterói, quando a máscara do texto já
// saiu de cima dele (Y0, abaixo); no celular, ela o assume no primeiro gesto, no ângulo em que ele estiver (lib/
// globo-da-capa.ts), e o vira para Niterói ela mesma. Este módulo só se carrega pela ilha (ilhas/viagem.tsx), depois do
// load, no ocioso: o three.js fica fora do pacote da primeira tela.
import * as THREE from "three";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";

import { globoDaCapa, subsolar } from "@/lib/globo-da-capa";
import { dprPara, EVENTO_DA_QUALIDADE, marcarQuadro, nivel } from "@/lib/qualidade";

import { AVANCO, dadosDaViagem, F1, F2, F3, passagemNoCelular, progresso, RITMO, ROLAGEM, rolagemDe } from "./viagem-comum";

export type PecasDaViagem = { jornada: HTMLElement; canvas: HTMLCanvasElement; ponto: HTMLElement; rotulo: HTMLElement };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const liso = (t: number) => t * t * (3 - 2 * t);
const lisissimo = (t: number) => t * t * t * (t * (6 * t - 15) + 10);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const norm = (l: number) => ((((l + 180) % 360) + 360) % 360) - 180;
const RAD = Math.PI / 180;

// ---- As cores: as do site (o marinho, o creme das linhas, o bronze) -------------------------------------------------
const NAVY = new THREE.Color(0x0f2a47);
const CREME = new THREE.Color(0xf3efec);
const BRONZE = new THREE.Color(0xd9a76b);
const tinta = (a: number) => NAVY.clone().lerp(CREME, a); // o traço creme já assentado no marinho (opaco: sem mistura na tela)

// ---- O mundo: em metros, no plano local de uma rua de Icaraí (x leste, y norte, z para cima); a Terra tem o centro em
// (0, 0, -R). Assim os números perto da câmera ficam pequenos (a precisão do float32 vai onde a câmera está).
const R = 6371000;
const CENTRO = new THREE.Vector3(0, 0, -R);
const O = { lon: -43.1095, lat: -22.9035 };
const sl = Math.sin(O.lon * RAD);
const cl = Math.cos(O.lon * RAD);
const sf = Math.sin(O.lat * RAD);
const cf = Math.cos(O.lat * RAD);
const E_ = [-sl, cl, 0];
const N_ = [-sf * cl, -sf * sl, cf];
const U_ = [cf * cl, cf * sl, sf];
/** a direção (unitária, a partir do centro da Terra) de um ponto [lon, lat], no plano local */
function dir(lon: number, lat: number, alvo = new THREE.Vector3()) {
  const f = lat * RAD;
  const l = lon * RAD;
  const p = [Math.cos(f) * Math.cos(l), Math.cos(f) * Math.sin(l), Math.sin(f)];
  return alvo.set(p[0] * E_[0] + p[1] * E_[1] + p[2] * E_[2], p[0] * N_[0] + p[1] * N_[1] + p[2] * N_[2], p[0] * U_[0] + p[1] * U_[1] + p[2] * U_[2]);
}
const NORTE = dir(0, 90);
// a rua: anda para o norte-noroeste (a grade de Icaraí); a loja fica do lado direito
const AZ = -25 * RAD;
const S = new THREE.Vector3(Math.sin(AZ), Math.cos(AZ), 0);
const D = new THREE.Vector3(Math.cos(AZ), -Math.sin(AZ), 0);
const Z = new THREE.Vector3(0, 0, 1);
type V3 = [number, number, number];
/** de (a: ao longo da rua, l: para a direita, z) para o mundo */
const rua = (a: number, l: number, z: number, alvo = new THREE.Vector3()) => alvo.set(a * S.x + l * D.x, a * S.y + l * D.y, z);

// O pôster da capa (Niterói embaixo, à esquerda) e o giro do motor da carta: a vista do começo e o "de frente".
const LON_FINAL = -36;
/** de 1 (Niterói de frente) a 0 (a mais de 32°), como o perto() do motor da carta: o ponto e o rótulo só na frente */
const perto = (lon: number) => 1 - liso(clamp((Math.abs(norm(lon - LON_FINAL)) - 18) / 14));

// A rota (F1, F2, F3), o ritmo da rolagem (TRECHOS, TELAS) e o progresso moram em viagem-comum.ts (as decisões 74 e 83): a
// viagem provisória do HTML e o motor dos quadros (ilhas/viagem-quadros.ts) precisam deles sem o three.js.

/** Baixa um dos arquivos da viagem (gravados em gzip: o servidor não comprime o binário) e o devolve descomprimido. */
/** Devolve a vez ao navegador entre os passos da montagem: nenhum vira uma tarefa longa só (a parte BA; antes, 416 ms
 *  numa tarefa na mesa larga e 829 ms no celular a 4×). */
const ceder = () => new Promise<void>((r) => setTimeout(r, 0));

/** a grade do relevo pronta (prepararRelevo, dentro de iniciarViagem): sobrevive à troca de página, com o módulo */
let relevoGuardado: { pos: Float32Array; idx: Uint32Array; nor: Float32Array | null } | null = null;

/**
 * As normais de uma malha indexada: o mesmo cálculo de `BufferGeometry.computeVertexNormals` do three (a soma, em
 * float32, do produto cb × ab de cada face nos três vértices, e a normalização), sem um Vector3 por leitura: a grade do
 * relevo levava 329 ms numa tarefa só no perfil largo a 4× (a parte BA). O resultado é o mesmo bit a bit
 * (fluidez-ba/normais.teste.mjs).
 */
/**
 * Douglas-Peucker (a costa leve do globo; a decisão 71): dos n pontos de uma linha, os índices que ficam para que nenhum
 * ponto tirado se afaste mais de `tol` do traço simplificado. Em graus de longitude e latitude: perto dos polos, o grau de
 * longitude é mais curto, e a conta só erra para o lado de guardar ponto a mais.
 */
export function simplificar(n: number, x: (k: number) => number, y: (k: number) => number, tol: number) {
  if (n < 3) return Array.from({ length: n }, (_, k) => k);
  const fica = new Uint8Array(n);
  fica[0] = fica[n - 1] = 1;
  const pilha = [0, n - 1];
  while (pilha.length) {
    const b = pilha.pop()!;
    const a = pilha.pop()!;
    const ax = x(a);
    const ay = y(a);
    const dx = x(b) - ax;
    const dy = y(b) - ay;
    const L = Math.hypot(dx, dy);
    let maior = 0;
    let qual = -1;
    for (let k = a + 1; k < b; k++) {
      const d = L < 1e-9 ? Math.hypot(x(k) - ax, y(k) - ay) : Math.abs(dy * (x(k) - ax) - dx * (y(k) - ay)) / L;
      if (d > maior) {
        maior = d;
        qual = k;
      }
    }
    if (maior > tol) {
      fica[qual] = 1;
      pilha.push(a, qual, qual, b);
    }
  }
  const r: number[] = [];
  for (let k = 0; k < n; k++) if (fica[k]) r.push(k);
  return r;
}

export function normaisIndexadas(pos: Float32Array, idx: ArrayLike<number>) {
  const n = new Float32Array(pos.length);
  for (let f = 0; f < idx.length; f += 3) {
    const a = idx[f] * 3;
    const b = idx[f + 1] * 3;
    const c = idx[f + 2] * 3;
    const cbx = pos[c] - pos[b];
    const cby = pos[c + 1] - pos[b + 1];
    const cbz = pos[c + 2] - pos[b + 2];
    const abx = pos[a] - pos[b];
    const aby = pos[a + 1] - pos[b + 1];
    const abz = pos[a + 2] - pos[b + 2];
    const x = cby * abz - cbz * aby;
    const y = cbz * abx - cbx * abz;
    const z = cbx * aby - cby * abx;
    n[a] += x;
    n[a + 1] += y;
    n[a + 2] += z;
    n[b] += x;
    n[b + 1] += y;
    n[b + 2] += z;
    n[c] += x;
    n[c + 1] += y;
    n[c + 2] += z;
  }
  for (let i = 0; i < n.length; i += 3) {
    const s = 1 / (Math.sqrt(n[i] * n[i] + n[i + 1] * n[i + 1] + n[i + 2] * n[i + 2]) || 1);
    n[i] *= s;
    n[i + 1] *= s;
    n[i + 2] *= s;
  }
  return n;
}

/**
 * Monta a viagem nas peças dadas e a liga à rolagem. Resolve depois do primeiro quadro pronto (a ilha só então troca a
 * reserva pela viagem); devolve a função que desliga tudo.
 */
export async function iniciarViagem(pecas: PecasDaViagem, sinal: AbortSignal, aoPerderContexto: () => void, opcoes: { gravar?: number } = {}) {
  // a gravação dos quadros (a decisão 83): a densidade fixa, o antisserrilhado, o buffer guardado para a leitura, sem o
  // dia e a noite (a carta apaga a noite até a passagem) e sem o laço da rolagem; a ferramenta chama window.__viagem
  const gravar = opcoes.gravar;
  // a seção muda a cada volta a / (religar, abaixo); o canvas, não: é o mesmo, recolocado na página nova pela ilha
  let { jornada, ponto, rotulo } = pecas;
  const { canvas } = pecas;
  // escondido até o primeiro quadro de verdade (o laço o mostra): com a viagem provisória (a decisão 74), o palco já está
  // à vista enquanto o motor aquece, e os quadros do aquecimento (a rua, a loja, o balcão) passariam pela tela
  canvas.style.visibility = "hidden";
  let aoPerderAgora = aoPerderContexto;
  let perdido = false;
  const mesa = window.matchMedia("(min-width: 64rem)");
  // shortcut: o protótipo G1 (a decisão 54; a parte BQ) só com ?g1 no endereço, para a foto e a medida; o site não liga a
  // chave. Sai daqui quando o condutor decidir: aprovado, o código fica sem a chave; recusado, sai inteiro.
  const G1 = new URLSearchParams(location.search).has("g1");
  // o protótipo da viagem leve (a decisão 104, a E2 aprovada): só com ?leve no endereço, para as telas-chave e a medida;
  // o site não liga a chave. O relevo a cada 3 pontos da grade, as curvas de 160 em 160 m simplificadas, a cidade enxuta.
  const LEVE = new URLSearchParams(location.search).has("leve");
  const PASSO_DO_RELEVO = LEVE ? 3 : 1;

  // ---- O desenho ---------------------------------------------------------------------------------------------------
  // com alfa: no começo, atrás do globo, aparece o fundo da capa (o do palco, viagem.module.css), e o marinho entra aos poucos
  // o antisserrilhado só na qualidade cheia (lib/qualidade.ts): é o maior custo de memória da GPU numa tela grande
  const comAntisserrilhado = gravar !== undefined || nivel() === 2;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: comAntisserrilhado, logarithmicDepthBuffer: false, powerPreference: "high-performance", preserveDrawingBuffer: gravar !== undefined });
  renderer.setClearColor(NAVY, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  // O diagnóstico ao vivo (a decisão 105), só com ?diagnostico (e fora da gravação): a placa de vídeo que o navegador usa (o
  // nome que o WebGL dá; "SwiftShader", "llvmpipe", "WARP" ou "Basic Render" querem dizer sem a placa), o ritmo dos quadros
  // enquanto a viagem anda, o tempo de cada desenho no processador e o tamanho da cena. Para medir no aparelho do condutor.
  const diagAoVivo =
    gravar === undefined && new URLSearchParams(location.search).has("diagnostico")
      ? { intervalos: [] as number[], desenho: [] as number[], antes: 0, placa: "", painel: null as HTMLElement | null }
      : null;
  if (diagAoVivo) {
    const gl = renderer.getContext();
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    diagAoVivo.placa = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
  }
  const cena = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 1e9); // no começo, a câmera fica a 3,5 × 10⁸ m (a lente de 3°); o perto e o longe vêm de cada quadro (desenhar)
  cena.add(new THREE.AmbientLight(0xffffff, 1.7));
  const sol = new THREE.DirectionalLight(0xffffff, 2.6);
  sol.position.set(-0.45, 0.55, 0.85); // de cima, do noroeste (a luz do globo da capa vem de cima e da esquerda)
  cena.add(sol);

  // os uniformes que a gravura compartilha: o raio da abertura em Niterói e o sol de agora (o dia e a noite da capa)
  const s0 = subsolar(new Date());
  const U = {
    uRaio: { value: 0 },
    uCentro: { value: CENTRO },
    uLuz: { value: new THREE.Vector3(-0.8, 0.42, 0.42).normalize() },
    uSol: { value: dir(s0.lon, s0.lat) },
    // a gravura do globo fora da abertura, que se apaga enquanto ela se abre (a parte BJ: de perto, as linhas do globo
    // viravam retas grossas atravessando a tela em volta do relevo; a rodada 4, quatro críticos)
    uFora: { value: 1 },
  };
  type Shader = THREE.WebGLProgramParametersWithUniforms;
  /** prepara um material de linha: modo 1 some dentro da abertura (o globo), -1 some fora (o relevo); tom: a gravura da
   *  capa; dia: a noite a 40%, como o motor da carta (a adição 15) */
  function gravura(mat: LineMaterial, { modo = 0, tom = false, dia = false } = {}) {
    mat.onBeforeCompile = (sh: Shader) => {
      Object.assign(sh.uniforms, U);
      const decl = "uniform vec3 uCentro; uniform vec3 uLuz; uniform vec3 uSol; varying vec3 vMundo; varying float vT; varying float vDia;\n";
      sh.vertexShader = sh.vertexShader.replace(
        "void main() {",
        decl +
          `void main() {
      vec3 pObj = ( position.y < 0.5 ) ? instanceStart : instanceEnd;
      vMundo = ( modelMatrix * vec4( pObj, 1.0 ) ).xyz;
      vec3 nM = normalize( vMundo - uCentro );
      vDia = ${dia && gravar === undefined ? "0.4 + 0.6 * smoothstep( -0.1, 0.05, dot( nM, uSol ) )" : "1.0"};
      ${
        tom
          ? `vec3 nV = normalize( ( viewMatrix * vec4( nM, 0.0 ) ).xyz );
      vT = pow( clamp( ( dot( nV, uLuz ) + 0.05 ) / 0.85, 0.0, 1.0 ), 1.25 ) * ( 0.45 + 0.55 * sqrt( max( nV.z, 0.0 ) ) );`
          : "vT = 1.0;"
      }`
      );
      if (tom) sh.vertexShader = sh.vertexShader.replace("offset *= linewidth;", "offset *= linewidth * ( 1.1 + 4.2 * pow( vT, 1.2 ) ) / 5.3;");
      sh.fragmentShader = sh.fragmentShader
        .replace("void main() {", "uniform float uRaio; uniform float uFora; varying vec3 vMundo; varying float vT; varying float vDia;\nvoid main() {")
        .replace(
          "#include <clipping_planes_fragment>",
          `#include <clipping_planes_fragment>
        float dO = length( vMundo.xy );
        ${modo === 1 ? "if ( vMundo.z > -3.0e6 && dO < uRaio ) discard;" : modo === -1 ? "if ( dO > uRaio ) discard;" : ""}`
        );
      sh.fragmentShader = sh.fragmentShader.replace(
        "gl_FragColor = vec4( diffuseColor.rgb, alpha );",
        `gl_FragColor = vec4( diffuseColor.rgb, alpha * vDia${modo === 1 ? " * uFora" : ""}${tom ? " * ( 0.14 + 0.84 * pow( vT, 0.85 ) )" : ""} );`
      );
    };
    mat.customProgramCacheKey = () => `gravura${modo}${tom}${dia}`;
    return mat;
  }
  type OpcoesDeLinha = { cor: THREE.Color; largura?: number; modo?: number; tom?: boolean; dia?: boolean; transparente?: boolean; ordem?: number };
  const linhas = (pos: ArrayLike<number>, { cor, largura = 1, modo = 0, tom = false, dia = false, transparente = false, ordem = 0 }: OpcoesDeLinha) => {
    const g = new LineSegmentsGeometry().setPositions(pos instanceof Float32Array ? pos : new Float32Array(pos));
    const m = gravura(new LineMaterial({ color: cor, linewidth: largura, transparent: transparente, depthWrite: !transparente }), { modo, tom, dia });
    const l = new LineSegments2(g, m);
    l.renderOrder = ordem;
    l.frustumCulled = false;
    return l;
  };

  // ---- O descarte por ladrilhos (01.12.2026, decisão 71). Medido no build de produção: até 281 mil segmentos de linha e
  // os 434 mil triângulos do relevo iam à GPU a cada quadro, inclusive o que estava fora da tela ou fora da abertura (o
  // frustumCulled desligado em tudo). O relevo, as curvas e a cidade passam a ladrilhos, cada um com a caixa dele: o three
  // descarta o que está fora da vista, e o relevo e as curvas, o que está fora da abertura (onde o discard do raio apagaria
  // tudo de qualquer jeito). O desenho é o mesmo: só deixa de ir à GPU o que não aparece. ----
  /** um ladrilho da abertura: o objeto e o retângulo (x e y do mundo) de tudo o que ele desenha */
  type Ladrilho = { obj: THREE.Object3D; x0: number; x1: number; y0: number; y1: number };
  const ladrilhosDaAbertura: Ladrilho[] = [];
  /** tudo o que tem o descarte pela vista ligado: o aquecimento o desliga, para todo buffer subir à GPU antes da rolagem */
  const comDescarte: THREE.Object3D[] = [];
  let aquecendo = false;
  /** o aquecimento da segunda etapa, fora da tela (a decisão 79): desenhar não mexe no DOM */
  let fora = false;
  /** a segunda etapa montada: antes dela, a viagem fica na parada do globo (F1) */
  let completo = false;
  /** o motor desligado de vez (e não só dormindo fora de /): a segunda etapa para; dormindo, ela segue, para a volta a / */
  let desligado = false;
  /** a menor distância do centro da abertura (a origem, em x e y) ao retângulo: o ladrilho só aparece se ela for menor que o
   *  raio. Vale também para as linhas: um segmento fica dentro do retângulo das pontas dele. */
  const distanciaAoCentro = (l: Ladrilho) => Math.hypot(Math.max(l.x0, 0, -l.x1), Math.max(l.y0, 0, -l.y1));
  /** as linhas de `pos` (pares de pontos, no mundo) repartidas em ladrilhos de `lado` metros pelo meio de cada segmento */
  function repartir(pos: ArrayLike<number>, lado: number) {
    const partes = new Map<string, { pos: number[]; x0: number; x1: number; y0: number; y1: number }>();
    for (let i = 0; i < pos.length; i += 6) {
      const k = `${Math.floor((pos[i] + pos[i + 3]) / 2 / lado)},${Math.floor((pos[i + 1] + pos[i + 4]) / 2 / lado)}`;
      let p = partes.get(k);
      if (!p) partes.set(k, (p = { pos: [], x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity }));
      for (let v = 0; v < 6; v++) p.pos.push(pos[i + v]);
      for (const v of [i, i + 3]) {
        p.x0 = Math.min(p.x0, pos[v]);
        p.x1 = Math.max(p.x1, pos[v]);
        p.y0 = Math.min(p.y0, pos[v + 1]);
        p.y1 = Math.max(p.y1, pos[v + 1]);
      }
    }
    return [...partes.values()];
  }
  /** as linhas em ladrilhos, com o descarte pela vista (o three usa a esfera de cada geometria) */
  function linhasEmLadrilhos(pos: ArrayLike<number>, lado: number, opcoes: OpcoesDeLinha, daAbertura: boolean) {
    const grupo = new THREE.Group();
    for (const p of repartir(pos, lado)) {
      const l = linhas(p.pos, opcoes);
      l.frustumCulled = true;
      comDescarte.push(l);
      if (daAbertura) ladrilhosDaAbertura.push({ obj: l, x0: p.x0, x1: p.x1, y0: p.y0, y1: p.y1 });
      grupo.add(l);
    }
    return grupo;
  }
  /** as linhas finas (a linha nativa de 1 px) em ladrilhos da abertura, recortadas fora dela (a viagem leve; a decisão 104) */
  function linhasFinasEmLadrilhos(pos: ArrayLike<number>, lado: number, cor: THREE.Color) {
    const mat = new THREE.LineBasicMaterial({ color: cor });
    mat.onBeforeCompile = (sh: Shader) => {
      sh.uniforms.uRaio = U.uRaio;
      sh.vertexShader = sh.vertexShader.replace("void main() {", "varying vec3 vMundoL;\nvoid main() {\nvMundoL = ( modelMatrix * vec4( position, 1.0 ) ).xyz;");
      sh.fragmentShader = sh.fragmentShader.replace("void main() {", "uniform float uRaio; varying vec3 vMundoL;\nvoid main() {\nif ( length( vMundoL.xy ) > uRaio ) discard;");
    };
    mat.customProgramCacheKey = () => "linha-fina-recortada";
    const grupo = new THREE.Group();
    for (const p of repartir(pos, lado)) {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p.pos), 3));
      const l = new THREE.LineSegments(g, mat);
      comDescarte.push(l);
      ladrilhosDaAbertura.push({ obj: l, x0: p.x0, x1: p.x1, y0: p.y0, y1: p.y1 });
      grupo.add(l);
    }
    return grupo;
  }
  /** recorta um material de face na abertura (o relevo e o mar só existem dentro dela); costa: a terra só onde a máscara
   *  da costa passa de 0,5, no mesmo traço da costa desenhada (a parte BN: a grade de 180 m dava degraus e um halo) */
  type Costa = { tex: THREE.DataTexture; x0: number; y0: number; dx: number; dy: number; w: number; h: number };
  function recortaFace<M extends THREE.Material>(mat: M, costa?: Costa) {
    mat.onBeforeCompile = (sh: Shader) => {
      sh.uniforms.uRaio = U.uRaio;
      let v = "varying vec3 vMundoF;\nvoid main() {\nvMundoF = ( modelMatrix * vec4( position, 1.0 ) ).xyz;";
      let f = "uniform float uRaio; varying vec3 vMundoF;\nvoid main() {\nif ( length( vMundoF.xy ) > uRaio ) discard;";
      if (costa) {
        Object.assign(sh.uniforms, { uCosta: { value: costa.tex }, uCostaG: { value: new THREE.Vector4(costa.x0, costa.y0, costa.dx, costa.dy) }, uCostaN: { value: new THREE.Vector2(costa.w, costa.h) } });
        v = "uniform vec4 uCostaG; uniform vec2 uCostaN; varying vec2 vCosta;\n" + v + "\nvCosta = ( ( position.xy - uCostaG.xy ) / uCostaG.zw + 0.5 ) / uCostaN;";
        f = "uniform sampler2D uCosta; varying vec2 vCosta;\n" + f + "\nif ( texture2D( uCosta, vCosta ).r < 0.5 ) discard;";
      }
      sh.vertexShader = sh.vertexShader.replace("void main() {", v);
      sh.fragmentShader = sh.fragmentShader.replace("void main() {", f);
    };
    mat.customProgramCacheKey = () => (costa ? "recorte-costa" : "recorte");
    return mat;
  }

  // ---- 1. O globo da capa, em 3D: a esfera com a luz e a sombra do pôster, a gravura (as faixas de latitude), a costa e a grade
  const globo = new THREE.Group();
  cena.add(globo);
  // as camadas: cada uma só vai à GPU no trecho em que pode aparecer (o resto do tempo, nada dela se desenha)
  const G = { relevo: new THREE.Group(), curvas: new THREE.Group(), cidade: new THREE.Group(), rua: new THREE.Group(), loja: new THREE.Group() };
  for (const g of Object.values(G)) cena.add(g);
  const esfera = new THREE.Mesh(
    new THREE.SphereGeometry(R, 192, 128),
    new THREE.ShaderMaterial({
      uniforms: { uNavy: { value: new THREE.Vector3(15, 42, 71).divideScalar(255) } }, // em sRGB: a conta é a do pôster
      vertexShader: `#include <common>
    #include <logdepthbuf_pars_vertex>
    varying vec3 vN;
    void main() { vN = normalize( normalMatrix * normal ); vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * mvPosition;
    #include <logdepthbuf_vertex>
    }`,
      // a luz e a sombra do pôster da capa (public/capa/globo-24.svg): os dois degradês radiais e o aro escuro, em coordenadas do disco
      fragmentShader: `#include <logdepthbuf_pars_fragment>
    uniform vec3 uNavy; varying vec3 vN;
    void main() {
      #include <logdepthbuf_fragment>
      vec3 n = normalize( vN ); vec2 q = n.xy;
      vec3 c = uNavy;
      float ds = length( q - vec2( 0.53, -0.279 ) ) / 1.2;
      c = mix( c, vec3( 4.0, 14.0, 28.0 ) / 255.0, ds < 0.6 ? mix( 0.62, 0.3, ds / 0.6 ) : mix( 0.3, 0.0, clamp( ( ds - 0.6 ) / 0.4, 0.0, 1.0 ) ) );
      float dl = length( q - vec2( -0.442, 0.232 ) ) / 1.5;
      vec3 cl = dl < 0.38 ? mix( vec3( 58.0, 104.0, 152.0 ), vec3( 30.0, 70.0, 112.0 ), dl / 0.38 ) / 255.0 : vec3( 30.0, 70.0, 112.0 ) / 255.0;
      c = mix( c, cl, dl < 0.38 ? mix( 0.45, 0.3, dl / 0.38 ) : mix( 0.3, 0.0, clamp( ( dl - 0.38 ) / 0.62, 0.0, 1.0 ) ) );
      float r = length( q ); c = mix( c, vec3( 6.0, 23.0, 41.0 ) / 255.0, 0.45 * smoothstep( 0.86, 1.0, r ) );
      gl_FragColor = vec4( c, 1.0 );
    }`,
    })
  );
  esfera.position.copy(CENTRO);
  esfera.frustumCulled = false;
  globo.add(esfera);

  const _t = new THREE.Vector3();
  const sup = (lon: number, lat: number, k: number) => _t.copy(dir(lon, lat, _t)).multiplyScalar(R * k).add(CENTRO);
  // os níveis de detalhe do globo (a decisão 76): cada um vale até os px por grau dele (o ponto do globo mais perto da câmera)
  type Nivel = { obj: THREE.Object3D; ate: number };
  const niveisDasFaixas: Nivel[] = [];
  const niveisDaCosta: Nivel[] = [];
  const escolherNivel = (niveis: Nivel[], px: number) => {
    let de = 0;
    for (const n of niveis) {
      n.obj.visible = aquecendo || (px >= de && px < n.ate);
      de = n.ate;
    }
  };
  // As calotas do globo (a decisão 71): as faixas e a costa em 24 pedaços (as seis faces de um cubo em volta do globo, em
  // quatro cada), cada um com o centro e o raio angular dele. O pedaço inteiro atrás do horizonte não vai à GPU: a esfera
  // já o cobria (as linhas testam a profundidade). Medido antes: a metade de trás das 64 mil linhas ia a cada quadro.
  type Calota = { obj: THREE.Object3D; c: THREE.Vector3; raio: number };
  const calotas: Calota[] = [];
  const _u = new THREE.Vector3();
  function linhasNoGlobo(pos: number[], opcoes: OpcoesDeLinha, opacidade = 1) {
    const grupo = new THREE.Group();
    const partes = new Map<number, number[]>();
    for (let i = 0; i < pos.length; i += 6) {
      _u.set((pos[i] + pos[i + 3]) / 2, (pos[i + 1] + pos[i + 4]) / 2, (pos[i + 2] + pos[i + 5]) / 2).sub(CENTRO);
      const m = [Math.abs(_u.x), Math.abs(_u.y), Math.abs(_u.z)];
      const eixo = m[0] >= m[1] && m[0] >= m[2] ? 0 : m[1] >= m[2] ? 1 : 2;
      const c = [_u.x, _u.y, _u.z];
      const [a, b] = [c[(eixo + 1) % 3], c[(eixo + 2) % 3]];
      const k = (eixo * 2 + (c[eixo] > 0 ? 0 : 1)) * 4 + (a > 0 ? 1 : 0) + (b > 0 ? 2 : 0);
      let p = partes.get(k);
      if (!p) partes.set(k, (p = []));
      for (let v = 0; v < 6; v++) p.push(pos[i + v]);
    }
    for (const arr of partes.values()) {
      const c = new THREE.Vector3();
      for (let i = 0; i < arr.length; i += 3) c.add(_u.set(arr[i], arr[i + 1], arr[i + 2]).sub(CENTRO).normalize());
      c.normalize();
      let raio = 0;
      for (let i = 0; i < arr.length; i += 3) raio = Math.max(raio, c.angleTo(_u.set(arr[i], arr[i + 1], arr[i + 2]).sub(CENTRO)));
      const l = linhas(arr, opcoes);
      l.material.opacity = opacidade;
      calotas.push({ obj: l, c, raio });
      grupo.add(l);
    }
    return grupo;
  }
  // em três passos (as faixas, a costa e a grade), com a vez devolvida entre eles (a parte BE: um passo só, a 4×, ~130 ms)
  function montarGlobo(buf: ArrayBuffer, escala: number, parte: 0 | 1 | 2) {
    const [nF, nC] = new Uint32Array(buf, 0, 2);
    const F = new Float32Array(buf, 8, nF * 3);
    const C = new Float32Array(buf, 8 + nF * 12, nC * 4);
    if (parte === 0) {
    // as faixas (o traço do buril), um ponto a cada 2° de longitude. A decisão 76 tentou cordas de 4° e 6° com o globo
    // pequeno: a espessura de cada faixa varia com a luz em cada ponta (o tom), e, em cordas longas, a hachura virava
    // tracinhos à vista. Ficam os 2°
    for (const [passo, ate] of [[2, Infinity]]) {
      const pf: number[] = [];
      for (let i = 0; i < nF; i++) {
        const lat = F[i * 3];
        const a = F[i * 3 + 1];
        const b = F[i * 3 + 2];
        const n = Math.max(1, Math.ceil((b - a) / passo));
        for (let k = 0; k < n; k++) {
          sup(a + ((b - a) * k) / n, lat, 1.0002);
          pf.push(_t.x, _t.y, _t.z);
          sup(a + ((b - a) * (k + 1)) / n, lat, 1.0002);
          pf.push(_t.x, _t.y, _t.z);
        }
      }
      const g = linhasNoGlobo(pf, { cor: CREME, largura: 1.66 * escala, modo: 1, tom: true, dia: true, transparente: true, ordem: 2 });
      niveisDasFaixas.push({ obj: g, ate });
      globo.add(g);
    }
    return;
    }
    if (parte === 1) {
    const pc: number[] = [];
    for (let i = 0; i < nC; i++) {
      sup(C[i * 4], C[i * 4 + 1], 1.0003);
      pc.push(_t.x, _t.y, _t.z);
      sup(C[i * 4 + 2], C[i * 4 + 3], 1.0003);
      pc.push(_t.x, _t.y, _t.z);
    }
    // a costa em cinco níveis (as decisões 71 e 76): a mesma costa simplificada (Douglas-Peucker em cada trecho contínuo)
    // a 0,25°, 0,1°, 0,04° e 0,02°, e a cheia. Cada uma vale enquanto o desvio dela fica abaixo de 0,6 px (px/° ×
    // tolerância): a de 0,25° até 2,4 px/°, a de 0,1° até 6, a de 0,04° até 15, a de 0,02° até 30; dali, a cheia. Medido
    // na GPU (Apple M5, DPR 2): a costa era a parte mais pesada do globo, 40% do tempo dele. Segmentos: 6,4 mil, 12,6 mil,
    // 23,2 mil, 32,7 mil e 50,6 mil. Os 82 quadros da viagem, com e sem os níveis: iguais
    for (const [tol, ate] of [
      [0.25, 2.4],
      [0.1, 6],
      [0.04, 15],
      [0.02, 30],
    ]) {
      const pl: number[] = [];
      let ini = 0;
      for (let i = 1; i <= nC; i++) {
        // um trecho contínuo acaba onde o segmento seguinte não começa no fim deste (1 405 trechos)
        if (i < nC && C[i * 4] === C[i * 4 - 2] && C[i * 4 + 1] === C[i * 4 - 1]) continue;
        const n = i - ini + 1; // os pontos do trecho: o começo de cada segmento e o fim do último
        const lon = (k: number) => (k < n - 1 ? C[(ini + k) * 4] : C[(i - 1) * 4 + 2]);
        const lat = (k: number) => (k < n - 1 ? C[(ini + k) * 4 + 1] : C[(i - 1) * 4 + 3]);
        const fica = simplificar(n, lon, lat, tol);
        for (let k = 0; k < fica.length - 1; k++) {
          sup(lon(fica[k]), lat(fica[k]), 1.0003);
          pl.push(_t.x, _t.y, _t.z);
          sup(lon(fica[k + 1]), lat(fica[k + 1]), 1.0003);
          pl.push(_t.x, _t.y, _t.z);
        }
        ini = i;
      }
      const g = linhasNoGlobo(pl, { cor: CREME, largura: 0.9 * escala, modo: 1, dia: true, transparente: true, ordem: 3 }, 0.55);
      niveisDaCosta.push({ obj: g, ate });
      globo.add(g);
    }
    const cheia = linhasNoGlobo(pc, { cor: CREME, largura: 0.9 * escala, modo: 1, dia: true, transparente: true, ordem: 3 }, 0.55);
    niveisDaCosta.push({ obj: cheia, ate: Infinity });
    globo.add(cheia);
    return;
    }
    // a grade: os 24 meridianos e os paralelos a cada 15°
    const pg: number[] = [];
    for (let lon = -180; lon < 180; lon += 15)
      for (let lat = -75; lat < 75; lat += 3) {
        sup(lon, lat, 1.0004);
        pg.push(_t.x, _t.y, _t.z);
        sup(lon, lat + 3, 1.0004);
        pg.push(_t.x, _t.y, _t.z);
      }
    for (let lat = -75; lat <= 75; lat += 15)
      for (let lon = -180; lon < 180; lon += 3) {
        sup(lon, lat, 1.0004);
        pg.push(_t.x, _t.y, _t.z);
        sup(lon + 3, lat, 1.0004);
        pg.push(_t.x, _t.y, _t.z);
      }
    const grade = linhas(pg, { cor: CREME, largura: 0.6 * Math.max(1, escala), modo: 1, transparente: true, ordem: 1 });
    grade.material.opacity = 0.2;
    globo.add(grade);
    // o fio de luz na borda do dia (a adição 15) saiu, como no motor da carta (decisoes.md, item 42; a parte AZ)
  }

  // ---- 2. O relevo de Niterói (e do Rio, do outro lado da baía): a superfície sólida e as curvas de nível, só dentro da abertura
  const EXAG = 1.5;
  const BASE = 25; // o relevo um pouco exagerado; abaixo de 25 m, a planície da cidade (o DEM de superfície inclui os prédios)
  // os ladrilhos do relevo e das curvas (a decisão 71): 8 × 4 na janela de ~113 × 61 km, cada um de ~14 × 15 km
  const LADRILHOS_DO_RELEVO = [8, 4] as const;
  // a terra 0,3 m abaixo do zero: a planície ficava no plano do asfalto da rua (z = 0) e, com o buffer de profundidade
  // logarítmico (onde o polygonOffset não age), as duas superfícies brigavam em listras (a parte BJ; a rodada 4). Sem o
  // logaritmo (a decisão 72), os 0,3 m ficam: com o perto e o longe de cada quadro, as listras não voltaram
  const zDe = (h: number) => (h < 0 ? -1 : Math.max(0, h - BASE) * EXAG - 0.3);
  let grelha: { w: number; h: number; x0: number; y0: number; dx: number; dy: number; G: Int16Array } | null = null;
  let borda: LineSegments2 | null = null;
  let marDisco: THREE.Mesh | null = null;
  let mascaraDaCosta: THREE.DataTexture | null = null;
  let costaDaMascara: Costa | null = null;
  /** a grade do relevo em arrays (a posição, os índices e, num passo à parte, as normais): o mesmo arquivo sempre, então
   *  fica guardada no módulo e a volta a / não a refaz (a parte BE; a 4×, 510 ms de tarefas longas a cada volta) */
  /** a grade do relevo, inteira ou a cada PASSO_DO_RELEVO pontos (a viagem leve) */
  function gradeDoRelevo(buf: ArrayBuffer) {
    const [W0, H0, x0, y0, dx0, dy0] = new Float32Array(buf, 0, 8);
    const GR0 = new Int16Array(buf, 32, W0 * H0);
    if (PASSO_DO_RELEVO === 1) return { w: W0, h: H0, x0, y0, dx: dx0, dy: dy0, GR: GR0 };
    const k = PASSO_DO_RELEVO;
    const w = Math.floor((W0 - 1) / k) + 1;
    const h = Math.floor((H0 - 1) / k) + 1;
    const GR = new Int16Array(w * h);
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) GR[j * w + i] = GR0[j * k * W0 + i * k];
    return { w, h, x0, y0, dx: dx0 * k, dy: dy0 * k, GR };
  }
  function prepararRelevo(buf: ArrayBuffer) {
    if (relevoGuardado) return;
    const { w, h, x0, y0, dx, dy, GR } = gradeDoRelevo(buf);
    const pos = new Float32Array(w * h * 3);
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const k = j * w + i;
        pos[k * 3] = x0 + i * dx;
        pos[k * 3 + 1] = y0 + j * dy;
        pos[k * 3 + 2] = zDe(GR[k]);
      }
    // os índices já em Uint32Array (a grade passa de 65 535 vértices: o three usaria o mesmo tipo), sem 1,3 milhão de push
    const idx = new Uint32Array((w - 1) * (h - 1) * 6);
    let n = 0;
    for (let j = 0; j < h - 1; j++)
      for (let i = 0; i < w - 1; i++) {
        const a = j * w + i;
        const b = a + 1;
        const c = a + w;
        const d = c + 1;
        idx[n++] = a;
        idx[n++] = c;
        idx[n++] = b;
        idx[n++] = b;
        idx[n++] = c;
        idx[n++] = d;
      }
    relevoGuardado = { pos, idx, nor: null };
  }
  function normaisDoRelevo() {
    if (relevoGuardado && !relevoGuardado.nor) relevoGuardado.nor = normaisIndexadas(relevoGuardado.pos, relevoGuardado.idx);
  }
  function montarRelevo(buf: ArrayBuffer) {
    // a grelha (as alturas para a cidade e para o perto da câmera) é sempre a inteira; a malha, a da grade de agora
    const [W0, H0, X0, Y0, DX0, DY0] = new Float32Array(buf, 0, 8);
    grelha = { w: W0, h: H0, x0: X0, y0: Y0, dx: DX0, dy: DY0, G: new Int16Array(buf, 32, W0 * H0) };
    const { w, h, x0, y0, dx, dy } = gradeDoRelevo(buf);
    prepararRelevo(buf);
    normaisDoRelevo();
    const { pos, nor } = relevoGuardado!;
    // a máscara da costa (~30 m, suavizada), depois das curvas: [mw, mh, x0, y0, dx, dy] e os bytes (arte/dados.mjs)
    const fimCurvas = 32 + W0 * H0 * 2 + new Float32Array(buf, 0, 8)[6] * 24;
    const [mw, mh, mx0, my0, mdx, mdy] = new Float32Array(buf.slice(fimCurvas, fimCurvas + 24));
    mascaraDaCosta = new THREE.DataTexture(new Uint8Array(buf, fimCurvas + 24, mw * mh), mw, mh, THREE.RedFormat, THREE.UnsignedByteType);
    mascaraDaCosta.unpackAlignment = 1;
    mascaraDaCosta.magFilter = THREE.LinearFilter;
    mascaraDaCosta.minFilter = THREE.LinearMipmapLinearFilter;
    mascaraDaCosta.generateMipmaps = true;
    mascaraDaCosta.needsUpdate = true;
    // a superfície: a terra no marinho do site, com a luz do sol, só onde a máscara diz terra; no resto, o mar (o disco)
    const costa = (costaDaMascara = { tex: mascaraDaCosta, x0: mx0, y0: my0, dx: mdx, dy: mdy, w: mw, h: mh });
    // sem o polygonOffset (a decisão 72): com o logaritmo, ele nunca agiu (o gl_FragDepth o ignora); ligado sem o
    // logaritmo, mudaria o encontro das arestas com as faces, que o desenho aprovado tem sem ele
    const terra = recortaFace(new THREE.MeshLambertMaterial({ color: 0x173b60, side: THREE.DoubleSide }), costa);
    // em 8 × 4 ladrilhos (a decisão 71), com a posição e as normais compartilhadas (um buffer só na GPU) e um índice cada;
    // a caixa de cada um, da grade, e não do buffer inteiro (o computeBoundingSphere leria a grade toda)
    const aPos = new THREE.BufferAttribute(pos, 3);
    const aNor = new THREE.BufferAttribute(nor!, 3);
    for (let ty = 0; ty < LADRILHOS_DO_RELEVO[1]; ty++)
      for (let tx = 0; tx < LADRILHOS_DO_RELEVO[0]; tx++) {
        const i0 = Math.floor((tx * (w - 1)) / LADRILHOS_DO_RELEVO[0]);
        const i1 = Math.floor(((tx + 1) * (w - 1)) / LADRILHOS_DO_RELEVO[0]);
        const j0 = Math.floor((ty * (h - 1)) / LADRILHOS_DO_RELEVO[1]);
        const j1 = Math.floor(((ty + 1) * (h - 1)) / LADRILHOS_DO_RELEVO[1]);
        const sub = new Uint32Array((i1 - i0) * (j1 - j0) * 6);
        let n = 0;
        for (let j = j0; j < j1; j++)
          for (let i = i0; i < i1; i++) {
            const a = j * w + i;
            const b = a + 1;
            const c = a + w;
            const d = c + 1;
            sub[n++] = a;
            sub[n++] = c;
            sub[n++] = b;
            sub[n++] = b;
            sub[n++] = c;
            sub[n++] = d;
          }
        let zMin = Infinity;
        let zMax = -Infinity;
        for (let j = j0; j <= j1; j++)
          for (let i = i0; i <= i1; i++) {
            const z = pos[(j * w + i) * 3 + 2];
            zMin = Math.min(zMin, z);
            zMax = Math.max(zMax, z);
          }
        const xa = x0 + i0 * dx;
        const xb = x0 + i1 * dx;
        const ya = y0 + j0 * dy;
        const yb = y0 + j1 * dy;
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", aPos);
        geo.setAttribute("normal", aNor);
        geo.setIndex(new THREE.BufferAttribute(sub, 1));
        geo.boundingBox = new THREE.Box3(new THREE.Vector3(Math.min(xa, xb), Math.min(ya, yb), zMin), new THREE.Vector3(Math.max(xa, xb), Math.max(ya, yb), zMax));
        geo.boundingSphere = geo.boundingBox.getBoundingSphere(new THREE.Sphere());
        const terreno = new THREE.Mesh(geo, terra);
        G.relevo.add(terreno);
        comDescarte.push(terreno);
        ladrilhosDaAbertura.push({ obj: terreno, x0: Math.min(xa, xb), x1: Math.max(xa, xb), y0: Math.min(ya, yb), y1: Math.max(ya, yb) });
      }
    // o mar em volta, além da janela do relevo (o Atlântico ao sul): um disco do tamanho da abertura
    marDisco = new THREE.Mesh(new THREE.CircleGeometry(1, 128), recortaFace(new THREE.MeshLambertMaterial({ color: 0x0c2340 })));
    marDisco.position.z = -1.5;
    marDisco.frustumCulled = false;
    G.relevo.add(marDisco);
  }
  // as curvas, num passo à parte da superfície (a montagem cede a vez entre os dois; a parte BA)
  // em cinco passos: a separação das curvas, cada um dos três traços e a borda (a parte BE: um passo só, ~125 ms a 4×)
  let tracos: number[][] = [];
  function montarCurvas(buf: ArrayBuffer, parte: number) {
    if (parte === 1 || parte === 2 || parte === 3) {
      const [cor, largura] = ([[0.8, 1.3], [0.55, 1.0], [0.32, 0.7]] as const)[parte - 1];
      // em ladrilhos de 20 km (a decisão 71): o descarte pela vista e pela abertura; na viagem leve, a mestra e a fina em
      // linha nativa de 1 px (elas já eram de 1,0 e 0,7 px), e só a costa no traço grosso
      if (LEVE && parte > 1) G.curvas.add(linhasFinasEmLadrilhos(tracos[parte - 1], 20000, tinta(cor)));
      else G.curvas.add(linhasEmLadrilhos(tracos[parte - 1], 20000, { cor: tinta(cor), largura, modo: -1 }, true));
      tracos[parte - 1] = []; // o traço já está no Float32Array da geometria
      return;
    }
    if (parte === 4) {
      montarBorda();
      return;
    }
    // as curvas, do formato compacto (ferramentas/compactar-curvas.mjs; a decisão 79): as linhas encadeadas, em passos de
    // 0,25 m, cada ponto como a diferença do anterior, em inteiros de tamanho variável (7 bits por byte; os com sinal em
    // zigue-zague). Antes, 242 716 segmentos em float32 (1,77 MB comprimido); agora, 589 KB
    const d = new DataView(buf);
    const nLinhas = d.getUint32(4, true);
    const passo = d.getFloat32(12, true);
    const nNiveis = d.getUint8(16);
    const niveis: number[] = [];
    for (let i = 0; i < nNiveis; i++) niveis.push(d.getFloat32(17 + i * 4, true));
    const b = new Uint8Array(buf);
    let o = 17 + nNiveis * 4;
    const ler = () => {
      let v = 0;
      let m = 1;
      let c: number;
      do {
        c = b[o++];
        v += (c & 127) * m;
        m *= 128;
      } while (c & 128);
      return v;
    };
    const comSinal = () => {
      const u = ler();
      return u % 2 ? -(u + 1) / 2 : u / 2;
    };
    // as curvas: a costa mais forte; a cada 100 m, a mestra; as demais, finas
    const costa: number[] = [];
    const mestra: number[] = [];
    const fina: number[] = [];
    let px = 0;
    let py = 0;
    for (let l = 0; l < nLinhas; l++) {
      const z = niveis[ler()];
      const n = ler();
      let ax = px + comSinal();
      let ay = py + comSinal();
      px = ax;
      py = ay;
      // na viagem leve, as mesmas curvas, simplificadas (Douglas-Peucker: a costa a 3 m, as outras a 5 m), e desenhadas em
      // linha fina (montarCurvas, partes 2 e 3)
      const pula = z > 0 && z < BASE + 10; // dentro da cidade, as curvas baixas são os prédios do DEM
      const alvo = z === 0 ? costa : Math.round(z) % 100 === 0 ? mestra : fina;
      const zz = z === 0 ? 0.6 : zDe(z) + 0.6;
      if (LEVE) {
        const xs = [ax];
        const ys = [ay];
        for (let j = 1; j < n; j++) {
          xs.push(xs[j - 1] + comSinal());
          ys.push(ys[j - 1] + comSinal());
        }
        if (!pula) {
          const fica = simplificar(n, (k) => xs[k] * passo, (k) => ys[k] * passo, z === 0 ? 3 : 5);
          for (let j = 1; j < fica.length; j++) alvo.push(xs[fica[j - 1]] * passo, ys[fica[j - 1]] * passo, zz, xs[fica[j]] * passo, ys[fica[j]] * passo, zz);
        }
        continue;
      }
      for (let j = 1; j < n; j++) {
        const bx = ax + comSinal();
        const by = ay + comSinal();
        if (!pula) alvo.push(ax * passo, ay * passo, zz, bx * passo, by * passo, zz);
        ax = bx;
        ay = by;
      }
    }
    tracos = [costa, mestra, fina];
  }
  function montarBorda() {
    // a borda da abertura: um traço só, no creme, onde a gravura do globo dá lugar ao relevo
    const anel: number[] = [];
    for (let i = 0; i < 360; i++) {
      const a = (i * 2 * Math.PI) / 360;
      const b = ((i + 1) * 2 * Math.PI) / 360;
      anel.push(Math.cos(a), Math.sin(a), 0, Math.cos(b), Math.sin(b), 0);
    }
    // a rodada 5, item 3: a 0,75 e 1,4 px, lia-se como uma borda branca dura em volta do disco
    borda = linhas(anel, { cor: tinta(0.4), largura: 1 });
    borda.position.z = 2;
    G.relevo.add(borda);
  }
  /** a terra pela máscara da costa (~30 m), a mesma do traço: a grade de 180 m deixava prédios sobre o mar (a parte BN) */
  function naTerra(x: number, y: number) {
    const c = costaDaMascara;
    if (!c) return alturaEm(x, y) >= 0;
    const i = Math.round((x - c.x0) / c.dx);
    const j = Math.round((y - c.y0) / c.dy);
    return i >= 0 && j >= 0 && i < c.w && j < c.h && (c.tex.image.data as Uint8Array)[j * c.w + i] > 127;
  }
  /** a maior altura no raio em volta de (x, y): o relevo exagerado (a grade de ~180 m) e, no mínimo, as torres da cidade */
  function topoEmVolta(x: number, y: number, raio: number) {
    if (!grelha) return 700;
    const { w, h, x0, y0, dx, dy, G: GR } = grelha;
    const i0 = Math.max(0, Math.floor((x - raio - x0) / dx));
    const i1 = Math.min(w - 1, Math.ceil((x + raio - x0) / dx));
    const ja = (y - raio - y0) / dy;
    const jb = (y + raio - y0) / dy;
    const j0 = Math.max(0, Math.floor(Math.min(ja, jb)));
    const j1 = Math.min(h - 1, Math.ceil(Math.max(ja, jb)));
    let topo = 75;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) topo = Math.max(topo, zDe(GR[j * w + i]));
    return topo;
  }
  function alturaEm(x: number, y: number) {
    if (!grelha) return 0;
    const i = Math.round((x - grelha.x0) / grelha.dx);
    const j = Math.round((y - grelha.y0) / grelha.dy);
    if (i < 0 || j < 0 || i >= grelha.w || j >= grelha.h) return -1;
    return grelha.G[j * grelha.w + i];
  }

  // ---- 3. A cidade e a rua: caixas sólidas no marinho, com as arestas gravadas ----------------------------------------
  type Tinta = { n: string; c: THREE.Color; l: number };
  type Lote = { faces: Map<THREE.Material, number[]>; arestas: Map<Tinta, number[]> };
  const novoLote = (): Lote => ({ faces: new Map(), arestas: new Map() });
  const _a = new THREE.Vector3();
  const _b = new THREE.Vector3();
  function face(lote: Lote, mat: THREE.Material, tris: number[]) {
    let arr = lote.faces.get(mat);
    if (!arr) lote.faces.set(mat, (arr = []));
    for (const v of tris) arr.push(v);
  }
  function aresta(lote: Lote, cor: Tinta, a: V3, b: V3) {
    let arr = lote.arestas.get(cor);
    if (!arr) lote.arestas.set(cor, (arr = []));
    rua(a[0], a[1], a[2], _a);
    rua(b[0], b[1], b[2], _b);
    arr.push(_a.x, _a.y, _a.z, _b.x, _b.y, _b.z);
  }
  /** uma caixa alinhada à rua: a de a0 a a1, l de l0 a l1, z de z0 a z1; arestas: a tinta (ou null) */
  function caixa(lote: Lote, mat: THREE.Material, cor: Tinta | null, a0: number, a1: number, l0: number, l1: number, z0: number, z1: number) {
    const v: V3[] = [
      [a0, l0, z0],
      [a1, l0, z0],
      [a1, l1, z0],
      [a0, l1, z0],
      [a0, l0, z1],
      [a1, l0, z1],
      [a1, l1, z1],
      [a0, l1, z1],
    ];
    const quad = (i: number, j: number, k: number, m: number) => [v[i], v[j], v[k], v[i], v[k], v[m]];
    const tris = [...quad(4, 5, 6, 7), ...quad(0, 1, 5, 4), ...quad(1, 2, 6, 5), ...quad(2, 3, 7, 6), ...quad(3, 0, 4, 7)];
    face(lote, mat, tris.flat());
    if (cor)
      for (const [i, j] of [
        [0, 1],
        [1, 2],
        [2, 3],
        [3, 0],
        [4, 5],
        [5, 6],
        [6, 7],
        [7, 4],
        [0, 4],
        [1, 5],
        [2, 6],
        [3, 7],
      ])
        aresta(lote, cor, v[i], v[j]);
  }
  /** um retângulo só de arestas, num plano de fachada (l fixo) */
  function janela(lote: Lote, cor: Tinta, l: number, a0: number, a1: number, z0: number, z1: number) {
    aresta(lote, cor, [a0, l, z0], [a1, l, z0]);
    aresta(lote, cor, [a1, l, z0], [a1, l, z1]);
    aresta(lote, cor, [a1, l, z1], [a0, l, z1]);
    aresta(lote, cor, [a0, l, z1], [a0, l, z0]);
  }
  /** um cilindro em pé (os produtos, o pote, as luminárias): faces e as bordas de cima e de baixo, mais quatro geratrizes */
  function cilindro(lote: Lote, mat: THREE.Material, cor: Tinta | null, a: number, l: number, z0: number, rBaixo: number, rCima: number, alt: number, n = 14) {
    const tris: V3[] = [];
    const p = (t: number, r: number, z: number): V3 => [a + Math.cos(t) * r, l + Math.sin(t) * r, z];
    for (let i = 0; i < n; i++) {
      const t0 = (i / n) * 2 * Math.PI;
      const t1 = ((i + 1) / n) * 2 * Math.PI;
      tris.push(p(t0, rBaixo, z0), p(t1, rBaixo, z0), p(t1, rCima, z0 + alt), p(t0, rBaixo, z0), p(t1, rCima, z0 + alt), p(t0, rCima, z0 + alt));
      tris.push([a, l, z0 + alt], p(t0, rCima, z0 + alt), p(t1, rCima, z0 + alt));
      if (cor) {
        aresta(lote, cor, p(t0, rCima, z0 + alt), p(t1, rCima, z0 + alt));
        aresta(lote, cor, p(t0, rBaixo, z0), p(t1, rBaixo, z0));
        if (i % Math.round(n / 4) === 0) aresta(lote, cor, p(t0, rBaixo, z0), p(t0, rCima, z0 + alt));
      }
    }
    face(lote, mat, tris.flat());
  }
  /** fecha o lote em malhas e linhas; com `lado` (metros), em ladrilhos com o descarte pela vista (a cidade; a decisão 71) */
  function fecharLote(lote: Lote, lado = 0, fino = false) {
    const grupo = new THREE.Group();
    for (const [mat, arr] of lote.faces) {
      const pos = new Float32Array(arr.length);
      for (let i = 0; i < arr.length; i += 3) {
        rua(arr[i], arr[i + 1], arr[i + 2], _a);
        pos[i] = _a.x;
        pos[i + 1] = _a.y;
        pos[i + 2] = _a.z;
      }
      // os triângulos de cada ladrilho, pelo centro de cada um (as normais são as da face: a partilha não as muda)
      const partes = new Map<string, number[]>();
      if (lado)
        for (let i = 0; i < pos.length; i += 9) {
          const k = `${Math.floor((pos[i] + pos[i + 3] + pos[i + 6]) / 3 / lado)},${Math.floor((pos[i + 1] + pos[i + 4] + pos[i + 7]) / 3 / lado)}`;
          let p = partes.get(k);
          if (!p) partes.set(k, (p = []));
          for (let v = 0; v < 9; v++) p.push(pos[i + v]);
        }
      for (const parte of lado ? [...partes.values()].map((p) => new Float32Array(p)) : [pos]) {
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.BufferAttribute(parte, 3));
        g.computeVertexNormals();
        const m = new THREE.Mesh(g, mat);
        m.frustumCulled = lado > 0;
        if (lado) comDescarte.push(m);
        grupo.add(m);
      }
    }
    for (const [cor, arr] of lote.arestas) {
      if (fino && lado) {
        // a viagem leve (a decisão 104): a linha nativa de 1 px, uma por aresta, em vez do traço grosso (dois triângulos
        // por aresta); nos mesmos ladrilhos, com o descarte pela vista
        for (const p of repartir(arr, lado)) {
          const g = new THREE.BufferGeometry();
          g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(p.pos), 3));
          const l = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: cor.c }));
          comDescarte.push(l);
          grupo.add(l);
        }
        continue;
      }
      grupo.add(lado ? linhasEmLadrilhos(arr, lado, { cor: cor.c, largura: cor.l }, false) : linhas(arr, { cor: cor.c, largura: cor.l }));
    }
    return grupo;
  }
  const solido = (hex: number) => {
    const m = new THREE.MeshLambertMaterial({ color: hex, side: THREE.DoubleSide }); // sem o polygonOffset (a decisão 72; ver a terra)
    return G1 ? hachura(m) : m;
  };
  /** G1: a gravura do globo nas faces sólidas. Traços creme paralelos (nas paredes, como as faixas de latitude; no chão e nos
   *  tampos, no sentido da rua), mais grossos e mais claros onde a luz bate, como no globo. Só conta no fragmento. */
  function hachura(mat: THREE.MeshLambertMaterial) {
    mat.onBeforeCompile = (sh: Shader) => {
      Object.assign(sh.uniforms, { uLuzH: { value: sol.position.clone().normalize() }, uCremeH: { value: CREME }, uEixoH: { value: new THREE.Vector2(D.x, D.y) } });
      sh.vertexShader = sh.vertexShader
        .replace("void main() {", "varying vec3 vMundoH; varying vec3 vNormH;\nvoid main() {")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvMundoH = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz; vNormH = normalize( mat3( modelMatrix ) * objectNormal );");
      sh.fragmentShader = sh.fragmentShader
        .replace("void main() {", "uniform vec3 uLuzH; uniform vec3 uCremeH; uniform vec2 uEixoH; varying vec3 vMundoH; varying vec3 vNormH;\nvoid main() {")
        .replace(
          "#include <opaque_fragment>",
          `#include <opaque_fragment>
      {
        vec3 n = normalize( vNormH );
        float luz = clamp( abs( dot( n, uLuzH ) ), 0.0, 1.0 );
        // o passo segue a tela (cerca de 14 px, entre dois degraus de 2×, misturados): perto e longe, o mesmo traço de gravura
        float c = abs( n.z ) > 0.6 ? dot( vMundoH.xy, uEixoH ) : vMundoH.z;
        float nv = log2( max( fwidth( c ), 1e-5 ) * 14.0 );
        float k = fract( nv );
        float w = mix( 0.05, 0.24, luz * luz );
        float t = 0.0;
        for ( int i = 0; i < 2; i++ ) {
          float u = c / exp2( floor( nv ) + float( i ) );
          float d = abs( fract( u + 0.5 ) - 0.5 ) * 2.0;
          float aa = fwidth( u ) * 1.5;
          t += ( 1.0 - smoothstep( w - aa, w + aa, d ) ) * ( i == 0 ? 1.0 - k : k );
        }
        // no chão e nos tampos, o traço bem mais leve: de través da rua, ele corria até o ponto de fuga e enchia a tela
        float peso = abs( n.z ) > 0.6 ? 0.3 : 1.0;
        vec3 traco = mix( gl_FragColor.rgb, uCremeH, 0.2 + 0.36 * luz );
        gl_FragColor.rgb = mix( gl_FragColor.rgb * 0.92, traco, t * peso );
      }`
        );
    };
    mat.customProgramCacheKey = () => "hachura";
    return mat;
  }
  const M = {
    predio: solido(0x1b3f66),
    predio2: solido(0x183a5f),
    chao: solido(0x10294a),
    calcada: solido(0x16365a),
    faixa: solido(0x8d97a3),
    fachada: solido(0x1d446d),
    vidro: solido(0x12304f),
    toldo: solido(0x173a5e),
    parede: solido(0x1a3d63),
    piso: solido(0x122f50),
    balcao: solido(0x214670),
    tampo: solido(0x27507b),
    prateleira: solido(0x234a74),
    produto: solido(0x1f4670),
    produto2: solido(0x2a5583),
    bronze: solido(0x8a6438),
    teto: solido(0x14324f),
  };
  // o asfalto recua na profundidade (a decisão 72): as faixas pintadas ficam 1 cm acima dele, e sem o logaritmo, vistas
  // do voo baixo, brigavam com ele (o tracejado e a faixa de pedestres sumiam). O asfalto não tem arestas desenhadas
  M.chao.polygonOffset = true;
  M.chao.polygonOffsetFactor = 1;
  M.chao.polygonOffsetUnits = 4;
  const T: Record<string, Tinta> = {
    // as tintas das arestas
    cidade: { n: "cidade", c: tinta(0.42), l: 0.7 },
    rua: { n: "rua", c: tinta(0.62), l: 1.0 },
    fino: { n: "fino", c: tinta(0.4), l: 0.75 },
    bronze: { n: "bronze", c: BRONZE, l: 1.5 },
    forte: { n: "forte", c: tinta(0.8), l: 1.2 },
  };
  function aleatorio(semente: number) {
    let s = semente >>> 0;
    return () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // a grade de Icaraí, em (a, l): as ruas ao longo de S a cada 90 m (eixo em l = -7 + 90k), as transversais a cada 110 m
  // (eixo em a = 40 + 110m), todas com 14 m de largura; a loja fica na quadra (k = 0, m = -1), na esquina da face da rua
  const RAIO_CIDADE = 1700;
  const linhasDaCidade: (LineMaterial | THREE.LineBasicMaterial)[] = [];
  // em três passos (duas metades das quadras e o fechamento do lote), com o mesmo sorteio (a parte BE: um passo só, ~135 ms a 4×)
  const loteCidade = novoLote();
  const rndCidade = aleatorio(36);
  function montarCidade(k0: number, k1: number) {
    const lote = loteCidade;
    const rnd = rndCidade;
    const mar = (a: number, l: number) => {
      rua(a, l, 0, _a);
      return alturaEm(_a.x, _a.y) < 0;
    };
    const alto = (a: number, l: number) => {
      rua(a, l, 0, _a);
      return alturaEm(_a.x, _a.y) > 22;
    };
    // perto do mar (a orla de Icaraí), mais torres
    const pertoDoMar = (a: number, l: number) => {
      for (const [da, dl] of [
        [0, 400],
        [0, -400],
        [400, 0],
        [-400, 0],
        [280, 280],
        [-280, -280],
        [280, -280],
        [-280, 280],
      ])
        if (mar(a + da, l + dl)) return true;
      return false;
    };
    for (let k = k0; k <= k1; k++)
      for (let m = -16; m <= 16; m++) {
        const L0 = 90 * k;
        const L1 = 90 * k + 76;
        const A0 = 47 + 110 * m;
        const A1 = 143 + 110 * m;
        const ca = (A0 + A1) / 2;
        const clat = (L0 + L1) / 2;
        if (Math.hypot(ca, clat) > (LEVE ? 1500 : RAIO_CIDADE) || mar(ca, clat) || alto(ca, clat)) continue;
        const orla = pertoDoMar(ca, clat);
        // os lotes ao redor da quadra: frentes de 10 a 22 m, fundos de 14 a 28 m
        const lados: [number, number, number, number, "l" | "a"][] = [
          [A0, A1, L0, +1, "l"],
          [A0, A1, L1, -1, "l"],
          [L0, L1, A0, +1, "a"],
          [L0, L1, A1, -1, "a"],
        ];
        for (const [s0, s1, f, sentido, eixo] of lados) {
          let s = s0 + (eixo === "a" ? 14 : 0);
          const fim = s1 - (eixo === "a" ? 14 : 0);
          while (s < fim - 6) {
            // na viagem leve, lotes com o dobro da frente e sem os andares das torres (a decisão 104)
            const frente = Math.min(fim - s, LEVE ? 22 + rnd() * 18 : 10 + rnd() * 12);
            const fundo = LEVE ? 22 + rnd() * 12 : 14 + rnd() * 14;
            const r = rnd();
            const alt = r < (orla ? 0.32 : 0.1) ? 34 + rnd() * 36 : r < 0.32 ? 15 + rnd() * 15 : 6 + rnd() * 8;
            let a0: number, a1: number, l0: number, l1: number;
            if (eixo === "l") {
              a0 = s;
              a1 = s + frente;
              l0 = sentido > 0 ? f : f - fundo;
              l1 = sentido > 0 ? f + fundo : f;
            } else {
              l0 = s;
              l1 = s + frente;
              a0 = sentido > 0 ? f : f - fundo;
              a1 = sentido > 0 ? f + fundo : f;
            }
            s += frente + 0.4;
            // a rua desenhada à mão: as frentes das duas quadras dela (de a = -173 a 33, a 22 m da rua) ficam de fora
            const naRua = a1 > -176 && a0 < 36 && ((l0 < 22 && l1 > 0) || (l1 > -36 && l0 < -14));
            if (naRua) continue;
            if (mar((a0 + a1) / 2, (l0 + l1) / 2)) continue;
            const mat = rnd() < 0.5 ? M.predio : M.predio2; // o sorteio antes do corte da costa: o resto da cidade fica igual
            if (![a0, a1].every((a) => [l0, l1].every((l) => naTerra(rua(a, l, 0, _a).x, _a.y)))) continue;
            caixa(lote, mat, T.cidade, a0, a1, l0, l1, 0, alt);
            // as janelas das torres, de longe: as linhas dos andares numa das faces
            if (alt > 30 && !LEVE)
              for (let z = 3; z < alt - 2; z += 3) {
                const lf = eixo === "l" && sentido < 0 ? l1 : l0;
                aresta(lote, T.fino, [a0, lf, z], [a1, lf, z]);
              }
          }
        }
      }
  }
  function fecharCidade() {
    // em ladrilhos de 850 m (4 × 4 no raio de 1,7 km; a decisão 71): da rua, a vista pega só uma faixa da cidade
    const g = fecharLote(loteCidade, 850, LEVE);
    // as arestas da cidade só aparecem quando a câmera desce (de longe, viram poeira): opacidade pela altura
    g.traverse((o) => {
      if (o instanceof LineSegments2 || o instanceof THREE.LineSegments) {
        const m = o.material as LineMaterial | THREE.LineBasicMaterial;
        m.transparent = true;
        m.depthWrite = false;
        linhasDaCidade.push(m);
      }
    });
    G.cidade.add(g);
  }

  // a rua desenhada: o chão, as calçadas, as faixas, os postes e as fachadas das duas quadras; a loja, com a porta aberta
  function montarRua() {
    const lote = novoLote();
    const rnd = aleatorio(7);
    // o asfalto da rua e das transversais; as calçadas de 3 m, com o meio-fio
    caixa(lote, M.chao, null, -260, 140, -14, 0, -0.02, 0.0);
    caixa(lote, M.chao, null, 33, 47, -110, 90, -0.02, 0.0);
    caixa(lote, M.chao, null, -77, -63, -110, 90, -0.02, 0.0);
    for (const [l0, l1] of [
      [-3, 0],
      [-14, -11],
    ])
      for (const [a0, a1] of [
        [-173, -77],
        [-63, 33],
        [47, 140],
        [-260, -187],
      ])
        caixa(lote, M.calcada, T.fino, a0, a1, l0, l1, 0, 0.15);
    // a faixa do meio, tracejada, e as faixas de pedestre nas esquinas
    for (let a = -255; a < 135; a += 6) caixa(lote, M.faixa, null, a, a + 3, -7.06, -6.94, 0.0, 0.01);
    for (const a0 of [33, -63]) for (let l = -10.6; l < -3.5; l += 1.0) caixa(lote, M.faixa, null, a0 - 0.2, a0 + 3.2, l, l + 0.5, 0.0, 0.012);
    // os postes, a cada 25 m nas duas calçadas, com a luminária
    for (let a = -165; a < 30; a += 25)
      for (const l of [-1.2, -12.8]) {
        caixa(lote, M.parede, T.rua, a - 0.08, a + 0.08, l - 0.08, l + 0.08, 0.15, 6.2);
        const braco = l > -7 ? -1.4 : 1.4;
        caixa(lote, M.parede, T.rua, a - 0.05, a + 0.05, Math.min(l, l + braco), Math.max(l, l + braco), 6.1, 6.2);
        caixa(lote, M.bronze, T.bronze, a - 0.25, a + 0.25, l + braco - 0.18, l + braco + 0.18, 5.95, 6.1);
      }
    // as fachadas: sobrados e prédios baixos, cada um com o térreo de loja; lado direito (l >= 0) e esquerdo (l <= -14)
    const fachadas = (a0: number, a1: number, lado: number) => {
      let a = a0;
      while (a < a1 - 4) {
        const loja = lado > 0 && a0 === -3.5; // a loja ocupa o seu trecho inteiro
        let largura = loja ? 7 : Math.min(a1 - a, 7 + Math.floor(rnd() * 3) * 2.5);
        if (loja) a = -3.5;
        const andares = loja ? 2 : 1 + Math.floor(rnd() * 3);
        const alt = 4.2 + andares * 3.1 + 0.6;
        const lf = lado > 0 ? 0 : -14;
        const prof = 20;
        const lfundo = lado > 0 ? lf + prof : lf - prof;
        const la = Math.min(lf, lfundo);
        const lb = Math.max(lf, lfundo);
        const fora = lado > 0 ? -0.02 : 0.02;
        if (!loja) {
          caixa(lote, M.fachada, T.rua, a, a + largura - 0.3, la, lb, 0, alt);
          // o térreo: a vitrine e a porta, recuadas (o vidro escuro), e o toldo
          caixa(lote, M.vidro, T.fino, a + 0.6, a + largura - 0.9, lf - 0.3 * lado + (lado > 0 ? 0.25 : -0.25), lf + (lado > 0 ? 0.25 : -0.25), 0.4, 3.4);
          if (rnd() < 0.6) caixa(lote, M.toldo, T.rua, a + 0.3, a + largura - 0.6, lado > 0 ? lf - 1.4 : lf, lado > 0 ? lf : lf + 1.4, 3.6, 3.75);
        } else {
          // a loja: as paredes da sala (com a porta e a vitrine abertas), o andar de cima fechado
          const A0 = -3.5;
          const A1 = 3.5;
          caixa(lote, M.fachada, T.rua, A0, A1, 0, 9.3, 3.6, alt); // o andar de cima (a laje sobre a sala)
          caixa(lote, M.parede, T.rua, A0 - 0.3, A0, 0, 9.3, 0, 3.6); // a parede lateral esquerda
          caixa(lote, M.parede, T.rua, A1, A1 + 0.3, 0, 9.3, 0, 3.6); // a direita
          caixa(lote, M.parede, T.rua, A0, A1, 9.0, 9.3, 0, 3.6); // o fundo
          // a frente: o pilar da esquerda, a vitrine (aberta, só o caixilho e o peitoril), a porta e o pilar da direita
          caixa(lote, M.fachada, T.rua, A0, A0 + 0.5, 0, 0.3, 0, 3.6);
          caixa(lote, M.fachada, T.rua, -0.8, -0.6, 0, 0.3, 0, 3.6);
          caixa(lote, M.fachada, T.rua, A0 + 0.5, -0.8, 0, 0.3, 0, 0.6); // o peitoril da vitrine
          janela(lote, T.rua, -0.01, A0 + 0.6, -0.9, 0.7, 2.9);
          aresta(lote, T.fino, [-2.05, -0.01, 0.7], [-2.05, -0.01, 2.9]);
          caixa(lote, M.fachada, T.rua, 0.8, A1, 0, 0.3, 0, 3.6);
          caixa(lote, M.fachada, T.rua, -0.8, 0.8, 0, 0.3, 2.65, 3.6); // a verga sobre a porta
          // o batente da porta e o toldo, no bronze
          aresta(lote, T.bronze, [-0.6, -0.02, 0], [-0.6, -0.02, 2.65]);
          aresta(lote, T.bronze, [0.8, -0.02, 0], [0.8, -0.02, 2.65]);
          aresta(lote, T.bronze, [-0.6, -0.02, 2.65], [0.8, -0.02, 2.65]);
          caixa(lote, M.toldo, T.bronze, A0 + 0.2, A1 - 0.2, -1.6, 0, 3.7, 3.85);
          aresta(lote, T.bronze, [A0 + 0.2, -1.62, 3.68], [A1 - 0.2, -1.62, 3.68]);
          // a placa da loja, sem letreiro (nenhum texto novo): só o quadro sobre o toldo
          janela(lote, T.bronze, -0.03, -2.4, 2.4, 4.0, 4.7);
          // G1: o poste de barbeiro na fachada, à direita da porta, com as listras em hélice no bronze
          if (G1) {
            cilindro(lote, M.vidro, T.rua, 2.6, -0.22, 1.75, 0.1, 0.1, 0.95, 18);
            for (const zc of [1.7, 2.7]) cilindro(lote, M.bronze, T.bronze, 2.6, -0.22, zc, 0.12, 0.12, 0.05, 18);
            for (let k = 0; k < 3; k++)
              for (let i = 0; i < 24; i++) {
                const ang = (t: number) => (k / 3) * 2 * Math.PI + t * 2.2 * Math.PI;
                const p = (t: number): V3 => [2.6 + Math.cos(ang(t)) * 0.102, -0.22 + Math.sin(ang(t)) * 0.102, 1.78 + t * 0.89];
                aresta(lote, T.bronze, p(i / 24), p((i + 1) / 24));
              }
          }
          largura = 7;
        }
        // as janelas dos andares de cima, na fachada
        for (let n = 0; n < andares; n++) {
          const z0 = 4.4 + n * 3.1;
          const nj = Math.max(1, Math.floor((largura - 1.2) / 2.4));
          for (let j = 0; j < nj; j++) {
            const ja = a + 0.8 + j * ((largura - 1.6) / nj);
            const jb = ja + (largura - 1.6) / nj - 0.7;
            janela(lote, T.rua, lf + fora * 2, ja, jb, z0 + 0.6, z0 + 2.3);
            caixa(lote, M.fachada, null, ja - 0.08, jb + 0.08, lado > 0 ? lf - 0.18 : lf, lado > 0 ? lf : lf + 0.18, z0 + 0.5, z0 + 0.6);
          }
        }
        // a cornija
        caixa(lote, M.fachada, T.rua, a - 0.05, a + largura - 0.25, lado > 0 ? lf - 0.35 : lf - 0.05, lado > 0 ? lf + 0.05 : lf + 0.35, alt - 0.35, alt);
        a += largura;
      }
    };
    for (const [a0, a1, lado] of [
      [-173, -77, 1],
      [-173, -77, -1],
      [-63, -3.5, 1],
      [-3.5, 3.5, 1],
      // o vizinho da direita começa por fora da parede da loja (A1 + 0,3): a face dele no plano de dentro da parede brigava
      // com ela no buffer de profundidade, a faixa de ruído da parede (a parte BN; a rodada 5, item 6)
      [3.8, 33, 1],
      [-63, 33, -1],
    ])
      fachadas(a0, a1, lado);
    // atrás das fachadas da rua, o miolo das quadras: prédios mais altos (a silhueta vista da calçada)
    for (const [a0, a1] of [
      [-170, -80],
      [-60, 30],
    ])
      for (const lado of [1, -1]) {
        let a = a0;
        while (a < a1 - 8) {
          const w = 12 + rnd() * 14;
          const alt = 14 + rnd() * 40;
          const l0 = lado > 0 ? 24 + rnd() * 6 : -40 - rnd() * 6;
          caixa(lote, rnd() < 0.5 ? M.predio : M.predio2, T.cidade, a, Math.min(a1, a + w), l0, l0 + 18, 0, alt);
          a += w + 3;
        }
      }
    G.rua.add(fecharLote(lote));
  }

  // o interior da loja: o piso, o teto, as prateleiras do fundo com os produtos, a vitrine lateral, o balcão e as luminárias
  function montarLoja() {
    const lote = novoLote();
    const rnd = aleatorio(11);
    caixa(lote, M.piso, null, -3.5, 3.5, 0.3, 9.0, -0.02, 0.0);
    for (let a = -3.5; a <= 3.5; a += 0.5) aresta(lote, T.fino, [a, 0.3, 0.002], [a, 9.0, 0.002]);
    for (let l = 0.5; l <= 9.0; l += 0.5) aresta(lote, T.fino, [-3.5, l, 0.002], [3.5, l, 0.002]);
    caixa(lote, M.teto, null, -3.5, 3.5, 0.3, 9.0, 3.55, 3.6);
    // G1: a Barbearia Santa Rosa, a do celular. No fundo, os dois espelhos com a moldura de bronze e o selo entre eles (os
    // dois aros, sem letra: nenhum texto novo), a prateleira dos frascos e as duas cadeiras de costas para quem entra
    if (G1) {
      for (const [e0, e1] of [
        [-2.7, -0.9],
        [0.9, 2.7],
      ]) {
        caixa(lote, M.vidro, T.bronze, e0, e1, 8.9, 9.0, 1.2, 2.75);
        janela(lote, T.fino, 8.88, e0 + 0.12, e1 - 0.12, 1.32, 2.63);
        // a prateleira dos frascos, sob o espelho
        caixa(lote, M.tampo, T.rua, e0, e1, 8.62, 9.0, 1.06, 1.1);
        for (let a = e0 + 0.15; a < e1 - 0.1; a += 0.17 + rnd() * 0.1)
          cilindro(lote, rnd() < 0.5 ? M.produto : M.produto2, T.fino, a, 8.8, 1.1, 0.04, rnd() < 0.5 ? 0.02 : 0.04, 0.12 + rnd() * 0.1, 10);
        // a cadeira: o pé de bronze, a coluna, o assento, o encosto e o apoio da cabeça, os braços e o descanso dos pés
        const ac = (e0 + e1) / 2;
        cilindro(lote, M.bronze, T.bronze, ac, 7.95, 0, 0.3, 0.26, 0.06, 20);
        cilindro(lote, M.bronze, T.bronze, ac, 7.95, 0.06, 0.06, 0.06, 0.4, 12);
        caixa(lote, M.produto2, T.rua, ac - 0.3, ac + 0.3, 7.7, 8.2, 0.46, 0.6);
        caixa(lote, M.produto2, T.rua, ac - 0.28, ac + 0.28, 7.62, 7.72, 0.6, 1.3);
        caixa(lote, M.produto2, T.rua, ac - 0.12, ac + 0.12, 7.64, 7.72, 1.36, 1.52);
        for (const lado of [-1, 1]) caixa(lote, M.produto, T.rua, ac + lado * 0.3, ac + lado * 0.36, 7.7, 8.15, 0.76, 0.81);
        caixa(lote, M.bronze, T.bronze, ac - 0.2, ac + 0.2, 8.3, 8.45, 0.16, 0.19);
      }
      // o selo da casa entre os espelhos: dois aros de bronze na parede
      for (const r of [0.3, 0.25])
        for (let i = 0; i < 40; i++) {
          const p = (t: number): V3 => [Math.cos(t) * r, 8.88, 2.62 + Math.sin(t) * r];
          aresta(lote, T.bronze, p((i / 40) * 2 * Math.PI), p(((i + 1) / 40) * 2 * Math.PI));
        }
    }
    // as prateleiras do fundo, de parede a parede, com os produtos sem marca
    for (const z of G1 ? [] : [1.25, 1.7, 2.15, 2.6, 3.05]) {
      caixa(lote, M.prateleira, T.rua, -3.3, 3.3, 8.62, 9.0, z - 0.04, z);
      let a = -3.2;
      while (a < 3.1) {
        const t = rnd();
        const w = 0.12 + rnd() * 0.16;
        if (t < 0.45) cilindro(lote, rnd() < 0.5 ? M.produto : M.produto2, T.fino, a + w / 2, 8.8, z, w / 2, (w / 2) * (rnd() < 0.3 ? 0.55 : 1), 0.14 + rnd() * 0.2, 10);
        else caixa(lote, rnd() < 0.5 ? M.produto : M.produto2, T.fino, a, a + w, 8.68, 8.96, z, z + 0.12 + rnd() * 0.22);
        a += w + 0.03 + rnd() * 0.05;
      }
    }
    caixa(lote, M.prateleira, T.rua, -3.32, -3.28, 8.6, 9.0, 0.2, 3.1);
    caixa(lote, M.prateleira, T.rua, 3.28, 3.32, 8.6, 9.0, 0.2, 3.1);
    // a vitrine lateral (à direita de quem entra), com as prateleiras de vidro
    caixa(lote, M.balcao, T.rua, 2.6, 3.4, 2.2, 5.6, 0, 0.9);
    for (const z of [0.9, 1.45, 2.0]) janela(lote, T.fino, 2.62, 2.25, 5.55, z, z);
    for (const l of [2.2, 5.6]) aresta(lote, T.rua, [2.6, l, 0.9], [2.6, l, 2.4]);
    aresta(lote, T.rua, [2.6, 2.2, 2.4], [2.6, 5.6, 2.4]);
    for (let l = 2.4; l < 5.4; l += 0.35) cilindro(lote, M.produto2, T.fino, 2.95, l, 1.45, 0.07, 0.07, 0.18, 8);
    // o balcão: o corpo com o ripado, o tampo com a borda; em cima, a maquininha, o pote, a campainha e o bloco
    caixa(lote, M.balcao, T.rua, -1.9, 1.9, 6.2, 6.9, 0, 1.0);
    for (let a = -1.8; a < 1.85; a += 0.12) aresta(lote, T.fino, [a, 6.19, 0.08], [a, 6.19, 0.92]);
    caixa(lote, M.tampo, T.forte, -2.0, 2.0, 6.12, 6.95, 1.0, 1.05);
    caixa(lote, M.produto, T.rua, -1.35, -1.17, 6.35, 6.47, 1.05, 1.08); // a maquininha deitada
    caixa(lote, M.produto2, T.rua, -1.33, -1.19, 6.37, 6.42, 1.08, 1.09);
    if (!G1) {
      cilindro(lote, M.produto2, T.rua, -0.55, 6.5, 1.05, 0.075, 0.075, 0.16, 16); // o pote
      cilindro(lote, M.tampo, T.rua, -0.55, 6.5, 1.21, 0.082, 0.06, 0.03, 16);
    } else {
      // G1: no tampo, a navalha aberta, o pente e a tesoura, no traço do bronze
      caixa(lote, M.produto, T.rua, -0.75, -0.5, 6.42, 6.46, 1.05, 1.065); // o cabo da navalha
      aresta(lote, T.bronze, [-0.5, 6.44, 1.066], [-0.32, 6.5, 1.066]); // a lâmina
      aresta(lote, T.bronze, [-0.5, 6.47, 1.066], [-0.33, 6.52, 1.066]);
      caixa(lote, M.produto2, T.rua, -0.72, -0.52, 6.6, 6.63, 1.05, 1.058); // o pente
      for (let a = -0.71; a < -0.52; a += 0.012) aresta(lote, T.fino, [a, 6.63, 1.054], [a, 6.67, 1.054]);
      for (const lado of [-1, 1]) {
        // a tesoura: os dois aros e as lâminas em X
        for (let i = 0; i < 12; i++) {
          const p = (t: number): V3 => [-0.1 + lado * 0.03 + Math.cos(t) * 0.022, 6.56 + Math.sin(t) * 0.022, 1.056];
          aresta(lote, T.bronze, p((i / 12) * 2 * Math.PI), p(((i + 1) / 12) * 2 * Math.PI));
        }
        aresta(lote, T.bronze, [-0.1 + lado * 0.022, 6.585, 1.056], [-0.1 - lado * 0.02, 6.72, 1.056]);
      }
    }
    cilindro(lote, M.bronze, T.bronze, 0.35, 6.48, 1.05, 0.055, 0.055, 0.012, 16); // a campainha: a base
    for (let k = 0; k < 4; k++) {
      const r0 = 0.045 * Math.cos(((k / 4) * Math.PI) / 2);
      const r1 = 0.045 * Math.cos((((k + 1) / 4) * Math.PI) / 2);
      cilindro(lote, M.bronze, T.bronze, 0.35, 6.48, 1.062 + 0.045 * Math.sin(((k / 4) * Math.PI) / 2), r0, r1, 0.045 * (Math.sin((((k + 1) / 4) * Math.PI) / 2) - Math.sin(((k / 4) * Math.PI) / 2)), 16);
    }
    caixa(lote, M.produto, T.rua, 0.9, 1.15, 6.35, 6.53, 1.05, 1.065); // o bloco de recibos
    aresta(lote, T.fino, [0.95, 6.4, 1.067], [1.12, 6.47, 1.067]);
    // as duas luminárias pendentes sobre o balcão: o fio, a cúpula de bronze
    for (const a of [-0.9, 0.9]) {
      aresta(lote, T.rua, [a, 6.55, 3.55], [a, 6.55, 2.42]);
      cilindro(lote, M.bronze, T.bronze, a, 6.55, 2.24, 0.24, 0.05, 0.18, 18);
    }
    // a porta do depósito, no fundo, à direita
    janela(lote, T.rua, 8.6, 2.6, 3.3, 0, 2.2);
    const g = fecharLote(lote);
    // a luz das luminárias: um cone claro, sem cor nova (o creme, bem baixo)
    for (const a of [-0.9, 0.9]) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.2, 32, 1, true), new THREE.MeshBasicMaterial({ color: CREME, transparent: true, opacity: 0.05, depthWrite: false, side: THREE.DoubleSide }));
      cone.position.copy(rua(a, 6.55, 1.64));
      cone.rotation.set(Math.PI / 2, 0, 0); // o eixo do cone em z
      cone.frustumCulled = false;
      g.add(cone);
    }
    G.loja.add(g);
  }

  // ---- A câmera: uma rota só, em função do progresso p (0 a 1) ---------------------------------------------------------
  let VIEW = { W: 1440, H: 900, cx: 712.5, cy: 510, r: 312.5, escala: 1 };
  // O começo é quase ortográfico, como o pôster da capa (abertura de 3°, a câmera longe); a câmera se aproxima e a lente
  // abre até 30° (um travelling com zoom contrário): a esfera ganha perspectiva enquanto gira.
  const D1 = 3.2 * R;
  const H2 = 30000;
  const RMAX = 48000;
  const FOV0 = 3;
  const RHO1 = R / Math.sqrt(D1 * D1 - R * R) / Math.tan(15 * RAD);
  const _p = new THREE.Vector3();
  const _alvo = new THREE.Vector3();
  const _up = new THREE.Vector3();
  const _d = new THREE.Vector3();
  const _v = new THREE.Vector3();
  const NORTE_PLANO = new THREE.Vector3(0, 1, 0);
  function slerp(a: THREE.Vector3, b: THREE.Vector3, t: number, out: THREE.Vector3) {
    const w = Math.acos(clamp(a.dot(b), -1, 1));
    if (w < 1e-6) return out.copy(b);
    const s = Math.sin(w);
    return out
      .copy(a)
      .multiplyScalar(Math.sin((1 - t) * w) / s)
      .addScaledVector(b, Math.sin(t * w) / s);
  }
  // a rua: os pontos-chave (a, l, z) e para onde a câmera olha, com o p de cada um
  const CHAVES: [number, V3, V3][] = [
    [F3, [-216.5, 0, 125], [0, 0, 0]],
    [0.7, [-150, -7, 30], [0, -2, 6]],
    [0.765, [-72, -6.6, 1.7], [10, -3, 2.4]],
    [0.82, [-12, -5.6, 1.65], [0, 0.5, 1.5]],
    [0.885, [-0.3, -1.6, 1.62], [0, 6.5, 1.15]],
    [0.93, [0, 1.2, 1.6], [0, 6.5, 1.2]],
    [1.0, [0, 3.3, 1.62], [0, 6.6, 1.3]],
  ];
  const curvaP = new THREE.CatmullRomCurve3(
    CHAVES.map((c) => rua(...c[1])),
    false,
    "centripetal"
  );
  const curvaA = new THREE.CatmullRomCurve3(
    CHAVES.map((c) => rua(...c[2])),
    false,
    "centripetal"
  );
  function naRota(p: number) {
    let i = 0;
    while (i < CHAVES.length - 2 && p > CHAVES[i + 1][0]) i++;
    return (i + clamp((p - CHAVES[i][0]) / (CHAVES[i + 1][0] - CHAVES[i][0]))) / (CHAVES.length - 1);
  }
  // O pouso na altura do olho (01.12.2026, decisão 70). A curva desce de 30 m (p 0,70) a 1,7 m (0,765) e segue a 1,65 m
  // (0,82); a Catmull-Rom chegava a 1,7 m ainda descendo (a tangente em z, -12 m por trecho) e passava do ponto: a câmera
  // mergulhava até 5 cm do asfalto em p 0,78, logo depois da faixa de pedestres de a = -63, e as listras da faixa enchiam
  // meia tela, e o tracejado do meio virava placas. Nos dois trechos em volta do pouso, a altura passa a ser uma Hermite
  // cúbica: chega a 1,7 m com a tangente zero (sem passar do ponto, monótona: a tangente de saída, 2× a queda, fica abaixo
  // de 3×) e sai dela no mesmo passo; nas pontas, as derivadas da própria curva, que não muda fora dali (nem a e l).
  const POUSO = 2; // a chave em que a câmera chega à altura do olho
  const TRECHOS_DA_RUA = CHAVES.length - 1;
  const alturaDaChave = (k: number) => CHAVES[k][1][2];
  const derivadaZ = (t: number, lado: 1 | -1) => {
    const e = 1e-4;
    const a = curvaP.getPoint(clamp(t + lado * e)).z;
    const b = curvaP.getPoint(clamp(t + lado * 2 * e)).z;
    return (lado * (b - a)) / e / TRECHOS_DA_RUA; // por unidade de trecho
  };
  const entraNoPouso = derivadaZ((POUSO - 1) / TRECHOS_DA_RUA, 1);
  const saiDoPouso = derivadaZ((POUSO + 1) / TRECHOS_DA_RUA, -1);
  const hermite = (z0: number, z1: number, m0: number, m1: number, s: number) => {
    const s2 = s * s;
    const s3 = s2 * s;
    return (2 * s3 - 3 * s2 + 1) * z0 + (s3 - 2 * s2 + s) * m0 + (3 * s2 - 2 * s3) * z1 + (s3 - s2) * m1;
  };
  function alturaNaRua(t: number, z: number) {
    const s = t * TRECHOS_DA_RUA - (POUSO - 1);
    if (s <= 0 || s >= 2) return z;
    return s < 1 ? hermite(alturaDaChave(POUSO - 1), alturaDaChave(POUSO), entraNoPouso, 0, s) : hermite(alturaDaChave(POUSO), alturaDaChave(POUSO + 1), 0, saiDoPouso, s - 1);
  }
  // o ângulo em que a viagem assumiu o globo (do motor da carta) e o de agora, na volta a Niterói
  let lonInicio = LON_FINAL;
  let lonAgora = LON_FINAL;
  /** a câmera no progresso p: posição, alvo, cima, abertura, e o lugar do alvo na tela; sobe: o quanto o globo do motor
   *  da carta já subiu com a página no momento da passagem (no celular ele rola com a capa; na mesa, fica parado) */
  function cameraEm(p: number, sobe: number) {
    let fov = 30;
    let alvoTela: [number, number] = [VIEW.W / 2, VIEW.H / 2];
    let raio = 0;
    lonAgora = LON_FINAL;
    if (p <= F1) {
      const e = lisissimo(p / F1);
      // primeiro o globo vira para Niterói (o caminho mais curto, de onde estava), depois a câmera desce sobre ele
      lonAgora = lonInicio + norm(LON_FINAL - lonInicio) * lisissimo(clamp(p / F1 / 0.6));
      slerp(dir(lonAgora, 12, _v), Z, e, _d);
      fov = Math.exp(lerp(Math.log(FOV0), Math.log(30), liso(p / F1)));
      const rho = lerp(VIEW.r / (VIEW.H / 2), RHO1, liso(p / F1));
      const Dd = R / Math.sin(Math.atan(rho * Math.tan((fov / 2) * RAD)));
      _p.copy(_d).multiplyScalar(Dd).add(CENTRO);
      _alvo.copy(CENTRO);
      _up.copy(NORTE).addScaledVector(_d, -NORTE.dot(_d)).normalize();
      alvoTela = [lerp(VIEW.cx, VIEW.W / 2, e), lerp(VIEW.cy - sobe, VIEW.H / 2, e)];
    } else if (p <= F3) {
      // a descida e o voo baixo: a distância cai em progressão geométrica; a inclinação cresce perto do chão
      let h: number;
      let th: number;
      // a descida em três marchas: do espaço à órbita baixa (lenta), a abertura (rápida: o globo de perto é só o traço), o voo até 30 km
      if (p <= F2) {
        const t = seg(p, F1, F2);
        const e = 0.35 * t + 0.65 * lisissimo(t);
        const L =
          e < 0.38 ? lerp(Math.log(D1 - R), Math.log(3e6), e / 0.38) : e < 0.55 ? lerp(Math.log(3e6), Math.log(2.5e5), (e - 0.38) / 0.17) : lerp(Math.log(2.5e5), Math.log(H2), (e - 0.55) / 0.45);
        h = Math.exp(L);
        th = 20 * RAD * liso(seg(t, 0.55, 1));
      } else {
        const t = seg(p, F2, F3);
        const e = 0.3 * t + 0.7 * lisissimo(t);
        h = Math.exp(lerp(Math.log(H2), Math.log(250), e));
        th = lerp(20, 60, liso(t)) * RAD;
        fov = lerp(30, 42, liso(t));
      }
      _p.copy(Z)
        .multiplyScalar(Math.cos(th) * h)
        .addScaledVector(S, -Math.sin(th) * h);
      _alvo.set(0, 0, 0);
      // de cima, a tela tem o norte para cima; ao inclinar, a rua passa a ser o "para a frente"
      const giro = liso(seg(p, F1 + 0.06, F2 + 0.02));
      _up.copy(NORTE_PLANO).lerp(S, giro).normalize();
      if (th > 0) _up.lerp(Z, liso(clamp(th / (25 * RAD)))).normalize();
      // a abertura: o globo se abre em volta de Niterói e revela o relevo, de dentro para fora
      raio = RMAX * liso(seg(Math.log(h), Math.log(3.5e6), Math.log(2.5e5)));
    } else {
      const t = naRota(p);
      curvaP.getPoint(t, _p);
      _p.z = alturaNaRua(t, _p.z);
      curvaA.getPoint(t, _alvo);
      _up.copy(Z);
      fov = lerp(42, 52, liso(seg(p, F3, 0.8)));
      raio = RMAX;
    }
    return { fov, alvoTela, raio };
  }

  // ---- A cada quadro (só quando a rolagem muda) -----------------------------------------------------------------------
  let vh = 900;
  const ANTES = 120; // a dissolução da mesa, em px de rolagem (a mesma de ilhas/carta-viva.tsx)
  let Y0 = 0; // a rolagem em que a viagem assume o globo (ver medir)
  const _proj = new THREE.Vector3();
  // o fim (a decisão 52): o celular que voa do balcão até o dos Destaques; os lugares medidos em medir(), fora da rolagem
  let voo: HTMLElement | null = null;
  let real: HTMLElement | null = null;
  let alvo = { x: 0, y: 0, w: 1, h: 1 }; // o celular dos Destaques, na página
  let Yu = Infinity; // a rolagem em que o palco solta do alto e sobe (o fim da jornada)
  let Yh = Infinity; // a rolagem da entrega: o celular dos Destaques inteiro na tela
  let chegada = 0;
  const balcao = [0, 0]; // o pé do celular no tampo, na tela, com o palco preso
  let emVoo = false;
  const sobre = { x: 0, y: 0, o: 0, r: 0 }; // o ponto e o rótulo do último quadro (para a gravação)
  function voar(y: number) {
    if (!voo || !real) return;
    const mostra = jornada.dataset.parada === undefined && chegada > 0 && y < Yh;
    const esconde = mostra && y >= Yu; // o dos Destaques já pode estar na tela: fica escondido até a entrega
    if (esconde !== emVoo) {
      emVoo = esconde;
      real.style.opacity = esconde ? "0" : "";
      real.toggleAttribute("data-em-voo", esconde);
      // a página da tela volta ao alto, como a do que voa (na entrega, ela volta a rolar daí)
      if (esconde) for (const a of real.querySelector(".vd-rola > img")?.getAnimations() ?? []) a.currentTime = 0;
    }
    if (!mostra) {
      if (voo.style.opacity !== "0") voo.style.opacity = "0";
      return;
    }
    const t = liso(seg(y, Yu, Yh));
    const k0 = (mesa.matches ? 92 : 64) / alvo.w; // o tamanho no balcão, o de antes
    const k = lerp(k0, 1, t);
    const x = lerp(balcao[0] - (alvo.w * k0) / 2, alvo.x, t);
    const yy = lerp(balcao[1] - alvo.h * k0 - Math.max(0, y - Yu), alvo.y - y, t); // o balcão sobe com o palco
    voo.style.transform = `translate3d(${x.toFixed(1)}px,${yy.toFixed(1)}px,0) scale(${k.toFixed(4)})`;
    voo.style.opacity = (y < Yu ? chegada : 1).toFixed(3);
  }
  function desenhar(p: number, y: number) {
    // o globo parte do lugar da tela em que o da capa ficou: na mesa e, desde a decisão 82, também no celular (até ali, no
    // celular, ele rolava com a página até a viagem o centrar)
    const { fov, alvoTela, raio } = cameraEm(p, 0);
    camera.position.copy(_p);
    camera.up.copy(_up);
    camera.lookAt(_alvo);
    camera.fov = fov;
    // A profundidade sem o logaritmo (01.12.2026, decisão 72). O logarithmicDepthBuffer escreve o gl_FragDepth em todo
    // fragmento, e isso desliga o descarte do que fica escondido antes de pintar (o early-z; nas GPUs da Apple, o HSR):
    // medido na GPU desta máquina (Apple M5), de 23% a 55% do tempo da GPU por fase. No lugar dele, o perto e o longe de
    // cada quadro, justos à cena: o perto, um quarto da altura acima do ponto mais alto que pode estar por perto (o relevo
    // exagerado chega a ~600 m; no chão, 5 cm); o longe, o horizonte do globo enquanto ele aparece, a janela do relevo
    // depois e 600 m dentro da loja, onde o relevo e a cidade não vão à GPU. Os 82 quadros da viagem, com e sem: só as
    // arestas das caixas mudam, por um ou dois pixels; o tremido entre quadros, igual (de 3% a 9% de diferença).
    // Abaixo dos 12 km, o perto vem do relevo em volta da câmera: metade da folga entre ela e o ponto mais alto num raio
    // da altura dela (até 2,5 km); o que fica fora do raio está pelo menos a essa distância. Com o pior caso do mapa
    // inteiro (os ~600 m do relevo exagerado), o perto caía a 5 cm no voo baixo, e as faixas da rua brigavam com o asfalto.
    const naEsfera = camera.position.distanceTo(CENTRO) - R;
    if (naEsfera > 12000) {
      camera.near = 0.25 * (naEsfera - 700);
      camera.far = Math.sqrt((R + naEsfera) ** 2 - R * R) + 2e5; // o horizonte do globo
    } else {
      const z0 = Math.min(naEsfera, camera.position.z);
      const raio = Math.min(Math.max(z0, 1), 2500);
      camera.near = Math.max(0.05, 0.5 * Math.min(z0 - topoEmVolta(camera.position.x, camera.position.y, raio), raio));
      camera.far = p >= 0.9 ? 600 : 1.5e5; // a janela do relevo; dentro da loja, só a rua
    }
    camera.setViewOffset(VIEW.W, VIEW.H, VIEW.W / 2 - alvoTela[0], VIEW.H / 2 - alvoTela[1], VIEW.W, VIEW.H);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld(); // o ponto de Niterói se projeta com a câmera deste quadro, não a do anterior
    U.uRaio.value = raio;
    // o globo segue em volta da abertura até o disco cobrir a tela (a rodada 5, item 3: entre 0,15 e 0,55, ele se apagava com o
    // disco ainda pequeno, e a câmera parecia se afastar)
    U.uFora.value = 1 - liso(seg(raio / RMAX, 0.45, 0.85));
    renderer.setClearAlpha(gravar !== undefined && p < F1 ? 0 : liso(seg(p, 0.04, F1)));
    // a altura sobre a Terra (e não o z do plano local de Icaraí, que fica negativo com a câmera do outro lado do globo)
    const z = camera.position.distanceTo(CENTRO) - R;
    globo.visible = z > 12000;
    // dentro da loja (a decisão 71), o relevo não aparece: o chão e as paredes dela o cobrem
    G.relevo.visible = raio > 0 && (aquecendo || p < 0.9);
    G.curvas.visible = raio > 0 && z > 150;
    // os ladrilhos fora da abertura não vão à GPU (o discard do raio os apagaria inteiros)
    for (const l of ladrilhosDaAbertura) l.obj.visible = aquecendo || distanciaAoCentro(l) < raio;
    // as calotas atrás do horizonte: o ângulo do horizonte, visto do centro, mais 0,05 rad (as linhas ficam até 0,04% acima
    // da esfera, e o traço tem largura)
    if (globo.visible) {
      _u.copy(camera.position).sub(CENTRO);
      const horizonte = Math.acos(Math.min(1, R / _u.length())) + 0.05;
      for (const k of calotas) k.obj.visible = aquecendo || k.c.angleTo(_u) - k.raio < horizonte;
    }
    // a costa leve enquanto o globo é pequeno: os px de um grau no ponto mais perto da câmera
    const pxPorGrau = ((VIEW.H / 2 / Math.tan((fov / 2) * RAD)) * R * RAD) / Math.max(1, z);
    escolherNivel(niveisDasFaixas, pxPorGrau);
    escolherNivel(niveisDaCosta, pxPorGrau);
    // a cidade nasce do chão na descida: de longe, os prédios de 1 a 2 px viravam uma mancha de pontos escuros sobre Icaraí
    // (a parte BN; a rodada 5, item 6); até 9 km ela fica sob o relevo, e aos 4 km já está inteira
    const ergue = liso(seg(z, 9000, 4000));
    G.cidade.visible = ergue > 0 && p < 0.9;
    G.cidade.scale.z = Math.max(ergue, 1e-3);
    G.cidade.position.z = ergue - 1;
    G.rua.visible = z < 5000;
    G.loja.visible = z < 800;
    for (const m of linhasDaCidade) m.opacity = 1 - liso(seg(z, 1400, 4500));
    if (borda) {
      borda.scale.setScalar(Math.max(raio, 1));
      // sem o traço enquanto o disco é pequeno: ali ele o emoldurava, e lia-se como um disco solto (a rodada 5, item 3)
      borda.visible = raio > 0.35 * RMAX && raio < RMAX - 1;
    }
    if (marDisco) marDisco.scale.setScalar(Math.max(raio, 1));
    // o ponto e o rótulo: presos a Niterói, só na frente do globo; somem quando a câmera chega perto do chão. O rótulo
    // entra depois da passagem (o da capa já se apagou com a subida do texto)
    // no aquecimento fora da tela (a segunda etapa), o DOM fica como está: só a GPU recebe o quadro
    if (fora) return void renderer.render(cena, camera);
    _proj.set(0, 0, 0).project(camera);
    const x = (_proj.x * 0.5 + 0.5) * VIEW.W;
    const yy = (-_proj.y * 0.5 + 0.5) * VIEW.H;
    const vis = (1 - liso(seg(p, F2 - 0.04, F2 + 0.05))) * perto(lonAgora);
    ponto.style.transform = `translate3d(${x.toFixed(1)}px,${yy.toFixed(1)}px,0) scale(${(0.6 + 0.4 * vis).toFixed(3)})`;
    ponto.style.opacity = vis.toFixed(3);
    sobre.x = x;
    sobre.y = yy;
    sobre.o = vis;
    rotulo.style.transform = `translate3d(${(x + 16).toFixed(1)}px,${yy.toFixed(1)}px,0)`; // à direita do ponto, como na capa
    // o rótulo sai antes do ponto e depressa: no meio da saída do ponto, sobre o relevo, ele ficava a ~1,4:1 (a parte BJ)
    sobre.r = vis * liso(seg(p, 0.005, 0.04)) * (1 - liso(seg(p, F2 - 0.07, F2 - 0.045)));
    rotulo.style.opacity = sobre.r.toFixed(3);
    // o fim (a decisão 52): o celular acende em pé no meio do tampo do balcão, na chegada
    chegada = liso(seg(p, 0.95, 1));
    if (chegada > 0) {
      rua(0, 6.5, 1.05, _proj).project(camera);
      balcao[0] = (_proj.x * 0.5 + 0.5) * VIEW.W;
      balcao[1] = (-_proj.y * 0.5 + 0.5) * VIEW.H;
    }
    voar(y);
    renderer.render(cena, camera);
  }

  let pedido = 0;
  let ultimo = -1;
  let dentro = false;
  function quadro() {
    pedido = 0;
    marcarQuadro();
    const y = window.scrollY;
    if (jornada.dataset.viva !== "1") return;
    // na pausa e com movimento reduzido, o balcão parado: a capa volta a ter o fundo e sobe sobre ele (viagem.module.css)
    if (jornada.dataset.parada !== undefined) {
      if (ultimo !== 1) {
        ultimo = 1;
        dentro = true;
        canvas.style.visibility = "";
        desenhar(1, y);
        ponto.style.opacity = rotulo.style.opacity = "0";
      }
      return;
    }
    const u = (y - Y0) / (vh * RITMO); // em telas da rota (a decisão 106)
    // antes da passagem (o motor da carta ainda desenha o globo), nada se desenha; na mesa, nos 120 px antes dela, o globo
    // daqui já fica pronto, parado, embaixo do da carta, que se apaga por cima dele (a emenda vira uma dissolução)
    if (y < Y0 - (mesa.matches ? ANTES : 0)) {
      if (dentro) {
        dentro = false;
        canvas.style.visibility = "hidden";
        ponto.style.opacity = rotulo.style.opacity = "0";
        chegada = 0;
        voar(y);
      }
      return;
    }
    if (!dentro) {
      dentro = true;
      lonInicio = globoDaCapa.lon; // continua de onde o motor da carta deixou o globo
      ultimo = -1;
      canvas.style.visibility = "";
    }
    if (u <= 0) lonInicio = globoDaCapa.lon; // até a passagem, o motor da carta ainda vira o globo
    // antes da segunda etapa (o relevo, a cidade, a rua e a loja), a viagem para no globo de frente para Niterói (a decisão 79)
    const p = completo ? progresso(Math.max(0, u)) : Math.min(progresso(Math.max(0, u)), F1);
    if (p === ultimo && u > 0) {
      voar(y); // depois da chegada, o palco fica parado e só o celular anda
      return;
    }
    ultimo = p;
    if (diagAoVivo) {
      const t0 = performance.now();
      if (diagAoVivo.antes && t0 - diagAoVivo.antes < 200) diagAoVivo.intervalos.push(t0 - diagAoVivo.antes);
      diagAoVivo.antes = t0;
      desenhar(p, y);
      diagAoVivo.desenho.push(performance.now() - t0);
      return;
    }
    desenhar(p, y);
  }
  const pedir = () => {
    if (!pedido) pedido = requestAnimationFrame(quadro);
  };

  function medir() {
    vh = window.innerHeight;
    const W = window.innerWidth;
    // o globo da capa, do pôster (como o motor da carta): a esfera tem raio 100 numa caixa de 208
    const poster = document.querySelector("[data-carta='poster']");
    const r = poster?.getBoundingClientRect();
    if (r && r.width > 0) {
      const w = r.width;
      VIEW = { W, H: vh, cx: r.left + w / 2, cy: r.top + window.scrollY + r.height / 2, r: (w * 100) / 208, escala: w / 650 };
    } else VIEW = { ...VIEW, W, H: vh };
    const K = VIEW.r / 100;
    // A passagem: na mesa, quando a máscara do texto da capa (que o motor da carta aplica até 56 unidades abaixo do centro
    // do globo, na página) já subiu acima do alto do globo, que fica parado; no celular, no primeiro gesto.
    Y0 = mesa.matches ? Math.round(156 * K) : passagemNoCelular(); // no celular, as ações da capa fora da tela (a decisão 82)
    // a densidade no orçamento de pixels da qualidade (igual até 1440 × 900 a DPR 2); no celular, até 1,5 (a decisão 72:
    // de 1,32 para 0,74 milhão de pixels no iPhone, com o traço um pouco mais macio; o antisserrilhado fica)
    renderer.setPixelRatio(gravar ?? (mesa.matches ? dprPara(W, vh) : Math.min(1.5, dprPara(W, vh))));
    renderer.setSize(W, vh, false);
    camera.aspect = W / vh;
    jornada.style.setProperty("--altura-da-viagem", `${Math.round(Y0 + (ROLAGEM + 1) * vh)}px`);
    const capa = jornada.querySelector("[data-carta-cena='capa']");
    if (capa) jornada.style.setProperty("--altura-da-capa", `${Math.round(capa.getBoundingClientRect().height)}px`);
    // o celular que voa e o alvo dele (a decisão 52): medidos aqui, no redimensionar, e não a cada quadro
    voo = jornada.querySelector("[data-viagem='voo']");
    real = document.querySelector("[data-ancora='demonstrativo'] .vd-aparelho");
    if (voo && real) {
      const r = real.getBoundingClientRect();
      const j = jornada.getBoundingClientRect();
      alvo = { x: r.left, y: r.top + window.scrollY, w: r.width, h: r.height };
      jornada.style.setProperty("--largura-do-voo", `${r.width}px`);
      Yu = j.bottom + window.scrollY - vh;
      // a entrega com o celular dos Destaques inteiro na tela (o pé a 92% da altura), entre 0,3 e 2 telas depois do palco
      Yh = clamp(alvo.y + alvo.h - 0.92 * vh, Yu + 0.3 * vh, Yu + 2 * vh);
    }
    ultimo = -1;
    dentro = false;
    pedir();
  }

  // ---- A montagem --------------------------------------------------------------------------------------------------
  // os dados já vêm a caminho desde o load (a ilha começa o download; viagem-comum.ts), em etapas: o globo primeiro
  const dados = dadosDaViagem();
  const bufGlobo = await dados.globo;
  if (sinal.aborted) {
    renderer.dispose();
    throw new DOMException("desligada", "AbortError");
  }
  medir();
  // A montagem em duas etapas (a decisão 79). A primeira, só o globo: a viagem fica pronta com ele (~0,5 MB baixados, com
  // o three.js e o motor), e a rolagem anda até a parada do globo de frente para Niterói (F1). A segunda, em segundo
  // plano: o relevo, as curvas, a cidade, a rua e a loja, que só aparecem depois da abertura; até ela terminar, a viagem
  // fica na parada do globo (desenhar, completo). Antes, tudo esperava os 2,5 MB e a montagem inteira (cerca de 4 s no 4G).
  for (const montar of [0, 1, 2].map((parte) => () => montarGlobo(bufGlobo, VIEW.escala, parte as 0 | 1 | 2))) {
    montar();
    await ceder();
  }
  // os shaders do globo em paralelo e o aquecimento dele no canvas, ainda escondido: nenhum buffer sobe à GPU na rolagem
  await renderer.compileAsync(cena, camera);
  aquecendo = true;
  for (const o of comDescarte) o.frustumCulled = false;
  desenhar(0, 0);
  aquecendo = false;
  for (const o of comDescarte) o.frustumCulled = true;
  canvas.style.visibility = "hidden";
  chegada = 0;
  voar(window.scrollY);
  // a segunda etapa, sem esperar: o motor volta já com o globo
  const montarResto = async () => {
    const [bufRelevo, bufCurvas] = await Promise.all([dados.relevo, dados.curvas]);
    const passos = [
      () => prepararRelevo(bufRelevo),
      normaisDoRelevo,
      () => montarRelevo(bufRelevo),
      ...[0, 1, 2, 3, 4].map((parte) => () => montarCurvas(bufCurvas, parte)),
      () => montarCidade(-20, 0),
      () => montarCidade(1, 20),
      fecharCidade,
      montarRua,
      montarLoja,
    ];
    for (const montar of passos) {
      if (desligado || perdido) return;
      montar();
      await ceder();
    }
    await renderer.compileAsync(cena, camera);
    if (desligado || perdido) return;
    // o aquecimento do resto fora da tela, num alvo de 64 × 64: o canvas já está à vista com o globo, e os quadros da rua,
    // da loja e do balcão passariam por ele (fora: desenhar não mexe no DOM)
    // (cada quadro numa tarefa só: entre eles, a rolagem desenha o globo normalmente)
    const alvoDoAquecimento = new THREE.WebGLRenderTarget(64, 64);
    for (const q of [0.3, 0.45, 0.6, 0.7, 0.85, 1]) {
      aquecendo = fora = true;
      for (const o of comDescarte) o.frustumCulled = false;
      renderer.setRenderTarget(alvoDoAquecimento);
      desenhar(q, 0);
      renderer.setRenderTarget(null);
      aquecendo = fora = false;
      for (const o of comDescarte) o.frustumCulled = true;
      await ceder();
      if (desligado || perdido) return void alvoDoAquecimento.dispose();
    }
    alvoDoAquecimento.dispose();
    completo = true;
    jornada.dataset.completa = "1"; // para a conferência (a régua e os testes esperam a viagem inteira)
    // a gravação (a decisão 83): a ferramenta pede cada quadro pelo avanço v (as telas que andam) e recebe a imagem do
    // canvas, o ponto e o rótulo de Niterói e o pé do celular no balcão, na tela desta janela
    if (gravar !== undefined)
      (window as unknown as { __viagem: unknown }).__viagem = {
        view: { ...VIEW },
        avanco: AVANCO,
        quadro(v: number, semImagem = false) {
          const u = rolagemDe(v);
          const p = progresso(u);
          lonInicio = LON_FINAL;
          desenhar(p, Y0 + u * vh * RITMO);
          // o alinhamento (viagem-quadros.ts): até F1, o círculo do globo na tela (o centro e o raio, do ângulo que a esfera
          // ocupa vista da câmera); depois, o foco da câmera e a escala ali
          const tela = (v: THREE.Vector3) => [(v.x * 0.5 + 0.5) * VIEW.W, (-v.y * 0.5 + 0.5) * VIEW.H];
          let globo: number[] | null = null;
          let foco: number[] | null = null;
          if (p <= F1) {
            const d = camera.position.distanceTo(CENTRO);
            const [x, y] = tela(_proj.copy(CENTRO).project(camera));
            const r = ((VIEW.H / 2) * Math.tan(Math.asin(Math.min(1, R / d)))) / Math.tan((camera.fov / 2) * RAD);
            globo = [x, y, r];
          } else {
            // o alvo da câmera (Niterói, a origem, até F3; na rua, o ponto da rota) e a escala ali: os px de 1 m para a
            // direita da câmera, na distância do alvo (a decisão 85: também no voo baixo, na rua e na loja)
            const [x, y] = tela(_proj.copy(_alvo).project(camera));
            const direita = _u.setFromMatrixColumn(camera.matrixWorld, 0);
            const [x1, y1] = tela(_proj.copy(_alvo).add(direita).project(camera));
            foco = [x, y, Math.hypot(x1 - x, y1 - y)];
          }
          return { p, png: semImagem ? "" : canvas.toDataURL("image/png"), ponto: [sobre.x, sobre.y, sobre.o, sobre.r], balcao: chegada > 0 ? [balcao[0], balcao[1], chegada] : null, globo, foco };
        },
        /** o custo do momento v (a decisão 104, a medida da cena leve): as chamadas e os triângulos, no todo e por camada */
        custo(v: number) {
          const p = progresso(rolagemDe(v));
          lonInicio = LON_FINAL;
          desenhar(p, Y0 + rolagemDe(v) * vh * RITMO);
          const ler = () => ({ chamadas: renderer.info.render.calls, triangulos: renderer.info.render.triangles, linhas: renderer.info.render.lines });
          const todo = ler();
          const camadas: Record<string, THREE.Object3D> = { globo, ...G };
          const visivel = Object.fromEntries(Object.entries(camadas).map(([k, o]) => [k, o.visible]));
          const porCamada: Record<string, { chamadas: number; triangulos: number; linhas: number }> = {};
          for (const [k, o] of Object.entries(camadas)) {
            if (!visivel[k]) continue;
            for (const [k2, o2] of Object.entries(camadas)) o2.visible = k2 === k;
            renderer.render(cena, camera);
            porCamada[k] = ler();
          }
          for (const [k, o] of Object.entries(camadas)) o.visible = visivel[k];
          return { p, todo, porCamada };
        },
        /** o tempo de GPU do momento v, em ms (a mediana de `vezes` desenhos), no todo e por camada (a decisão 104) */
        async gpu(v: number, vezes = 9) {
          const gl = renderer.getContext() as WebGL2RenderingContext;
          const ext = gl.getExtension("EXT_disjoint_timer_query_webgl2") as { TIME_ELAPSED_EXT: number; GPU_DISJOINT_EXT: number } | null;
          if (!ext) return null;
          const p = progresso(rolagemDe(v));
          lonInicio = LON_FINAL;
          desenhar(p, Y0 + rolagemDe(v) * vh * RITMO);
          const medirAgora = async () => {
            const qs: WebGLQuery[] = [];
            for (let k = 0; k < vezes; k++) {
              const q = gl.createQuery()!;
              gl.beginQuery(ext.TIME_ELAPSED_EXT, q);
              renderer.render(cena, camera);
              gl.endQuery(ext.TIME_ELAPSED_EXT);
              qs.push(q);
            }
            gl.flush();
            for (let t = 0; t < 200 && !gl.getQueryParameter(qs[qs.length - 1], gl.QUERY_RESULT_AVAILABLE); t++) await new Promise((r) => setTimeout(r, 10));
            const ms = qs.map((q) => Number(gl.getQueryParameter(q, gl.QUERY_RESULT)) / 1e6).sort((a, b) => a - b);
            qs.forEach((q) => gl.deleteQuery(q));
            return +ms[ms.length >> 1].toFixed(2);
          };
          const todo = await medirAgora();
          const camadas: Record<string, THREE.Object3D> = { globo, ...G };
          const visivel = Object.fromEntries(Object.entries(camadas).map(([k, o]) => [k, o.visible]));
          const porCamada: Record<string, number> = {};
          for (const [k] of Object.entries(camadas)) {
            if (!visivel[k]) continue;
            for (const [k2, o2] of Object.entries(camadas)) o2.visible = k2 === k;
            porCamada[k] = await medirAgora();
          }
          for (const [k, o] of Object.entries(camadas)) o.visible = visivel[k];
          return { p, todo, porCamada };
        },
      };
    // o quadro de agora, agora sem o limite da parada do globo
    ultimo = -1;
    pedir();
  };
  void montarResto().catch(() => {
    // sem o resto (a rede, a memória), a viagem segue presa à parada do globo
  });
  if (sinal.aborted) {
    renderer.dispose(); // desligada no meio da montagem (agora em pedaços)
    throw new DOMException("desligada", "AbortError");
  }

  const aoPerder = (e: Event) => {
    e.preventDefault();
    perdido = true;
    aoPerderAgora();
  };
  canvas.addEventListener("webglcontextlost", aoPerder);
  let relogioDoDiagnostico = 0;
  if (diagAoVivo) {
    const painel = document.createElement("div");
    painel.style.cssText =
      "position:fixed;left:8px;bottom:8px;z-index:99;padding:6px 8px;border-radius:8px;background:rgb(0 0 0/.75);color:#fff;font:11px/1.4 ui-monospace,monospace;white-space:pre;pointer-events:none;max-width:calc(100vw - 16px);overflow:hidden";
    document.body.append(painel);
    diagAoVivo.painel = painel;
    const media = (v: number[]) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0);
    const p95 = (v: number[]) => (v.length ? [...v].sort((a, b) => a - b)[Math.floor(0.95 * (v.length - 1))] : 0);
    relogioDoDiagnostico = window.setInterval(() => {
      const iv = diagAoVivo.intervalos.slice(-120);
      const de = diagAoVivo.desenho.slice(-120);
      const emDia = iv.length ? iv.filter((x) => x <= 20).length / iv.length : 0;
      const r = renderer.info.render;
      painel.textContent = [
        `placa: ${diagAoVivo.placa}`,
        `intervalo ${media(iv).toFixed(1)} ms · p95 ${p95(iv).toFixed(1)} · em dia ${(100 * emDia).toFixed(0)}%`,
        `desenho ${media(de).toFixed(1)} ms · p95 ${p95(de).toFixed(1)} (processador)`,
        `tela ${canvas.width} × ${canvas.height} · dens ${renderer.getPixelRatio().toFixed(2)} · nível ${nivel()} · ${comAntisserrilhado ? "com" : "sem"} antisserrilhado`,
        `cena ${LEVE ? "leve" : "inteira"}: ${Math.round(r.triangles / 1000)} mil triângulos, ${Math.round(r.lines / 1000)} mil linhas, ${r.calls} chamadas`,
      ].join("\n");
    }, 500);
  }
  let espera = 0;
  const aoMudar = () => {
    window.clearTimeout(espera);
    espera = window.setTimeout(medir, 120);
  };
  const ouvir = () => {
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", aoMudar);
    window.addEventListener(EVENTO_DA_QUALIDADE, aoMudar);
    mesa.addEventListener("change", aoMudar);
  };
  const calar = () => {
    cancelAnimationFrame(pedido);
    pedido = 0;
    window.clearTimeout(espera);
    window.removeEventListener("scroll", pedir);
    window.removeEventListener("resize", aoMudar);
    window.removeEventListener(EVENTO_DA_QUALIDADE, aoMudar);
    mesa.removeEventListener("change", aoMudar);
    jornada.style.removeProperty("--altura-da-viagem");
    jornada.style.removeProperty("--altura-da-capa");
    jornada.style.removeProperty("--largura-do-voo");
    if (real) {
      real.style.opacity = "";
      real.removeAttribute("data-em-voo");
    }
    emVoo = false;
  };
  if (gravar === undefined) ouvir();
  medir();
  // o alvo do celular (a decisão 52) depende das fontes no leiaute dos Destaques do celular: mede de novo quando chegam
  void document.fonts?.ready.then(() => !sinal.aborted && aoMudar());

  return {
    /** fora de /, o motor dorme com a cena montada e o contexto vivo, num quadro de 1 × 1 (a parte BE): a volta não remonta
     *  nada (a 4×, de 0,5 a 0,8 s de tarefas a cada volta) */
    dormir: () => {
      calar();
      renderer.setSize(1, 1, false);
    },
    /** a volta a /: as peças da página nova; false se o contexto se perdeu ou a qualidade baixou do antisserrilhado */
    religar: (novas: Omit<PecasDaViagem, "canvas">, aoPerderNovo: () => void) => {
      if (perdido || (comAntisserrilhado && nivel() !== 2)) return false;
      ({ jornada, ponto, rotulo } = novas);
      if (completo) jornada.dataset.completa = "1";
      aoPerderAgora = aoPerderNovo;
      ultimo = -1;
      dentro = false;
      ouvir();
      medir();
      return true;
    },
    /** a pausa e o movimento reduzido mudaram (o atributo data-parada, da ilha): o próximo quadro decide */
    acordar: () => {
      ultimo = -1;
      dentro = false;
      pedir();
    },
    desligar: () => {
    desligado = true;
    window.clearInterval(relogioDoDiagnostico);
    diagAoVivo?.painel?.remove();
    calar();
    canvas.removeEventListener("webglcontextlost", aoPerder);
    cena.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof LineSegments2) {
        o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m: THREE.Material) => m.dispose());
      }
    });
    mascaraDaCosta?.dispose();
    renderer.dispose();
    },
  };
}
