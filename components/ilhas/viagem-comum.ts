// O que a viagem do globo ao balcão divide entre o HTML (secoes/viagem.tsx), a ilha (ilhas/viagem.tsx) e o motor
// (ilhas/viagem-motor.ts), sem o three.js: a rota em telas de rolagem, o download dos dados e a viagem provisória.
// 01.12.2026 (decisão 74): o condutor viu, no ar, o balcão parado embaixo da capa e o globo desdobrando por cima dele.
// Era a reserva, que a página mostrava enquanto o motor carregava (cerca de 5 s no 4G): a capa sem a viagem desdobra o
// globo na carta, sobre a imagem do balcão; e, pronta a viagem, a rolagem saltava para o fim dela.

// ---- A rota (as fases em p, de 0 a 1) e o ritmo da rolagem -----------------------------------------------------------
// 0–0,16 o globo vira para Niterói e a câmera se aproxima; 0,16–0,40 a descida (o globo se abre em Niterói, no relevo);
// 0,40–0,62 o voo baixo sobre o relevo e a cidade; 0,62–0,82 a rua, até a porta; 0,82–1 a porta passa e o balcão.
export const F1 = 0.16;
export const F2 = 0.4;
export const F3 = 0.62;
// cada trecho: [telas de rolagem, p no começo, p no fim] (o compasso dos premiados: o trânsito rápido, os capítulos devagar).
// Sem as paradas desde a decisão 89 (02.12.2026): a versão "presa" (a decisão 38, item 1) segurava a cena no globo de
// frente para Niterói (0,3 tela), na porta (0,25) e no balcão (0,45); no iPhone, o condutor leu as três como a rolagem
// travada ("nesses pontos estão travando a rolagem"). A imagem anda em toda a rolagem; os quadros gravados, indexados
// pelo avanço (só os trechos que andam), não mudam. O palco ainda segura o balcão uma tela antes de soltar (a altura).
export const TRECHOS: [number, number, number][] = [
  [0.5, 0, F1],
  [0.55, F1, F2],
  [0.55, F2, F3],
  [0.6, F3, 0.82],
  [0.55, 0.82, 1],
];
export const TELAS = TRECHOS.reduce((s, t) => s + t[0], 0);
// O ritmo da rolagem (a decisão 106, 03.12.2026: "está muito rápido a rolagem, deixe um pouco mais fluido e detalhado"):
// cada tela da rota (TRECHOS, as telas em que os quadros foram gravados) pede RITMO telas de rolagem. A rota não muda, só
// a distância que a rolagem percorre nela: de 2,75 para 3,85 telas, e cada dente da roda (ou cada px do dedo) anda 29%
// menos da viagem. As contas de px em telas da rota (os dois motores) dividem pela tela vezes o RITMO.
export const RITMO = 1.4;
export const ROLAGEM = TELAS * RITMO;

/**
 * A altura da tela para as contas da rolagem: a da tela grande (100lvh, a barra do Safari recolhida), que não muda quando
 * a barra aparece ou some. Com o innerHeight, cada troca da barra mudava a altura da viagem em ~300 px no meio da rolagem,
 * e o iOS cortava a inércia (a decisão 89). A mesma conta vai, escrita de novo, na viagem provisória (abaixo).
 */
export function alturaDaTela() {
  const sonda = document.createElement("div");
  sonda.style.cssText = "position:fixed;top:0;left:0;width:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none";
  document.body.append(sonda);
  const h = sonda.getBoundingClientRect().height;
  sonda.remove();
  return h > 0 ? h : window.innerHeight;
}
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const liso = (t: number) => t * t * (3 - 2 * t);

/** O progresso p da rota em u telas de rolagem depois da passagem: em cada trecho, nunca de todo parado (o mínimo, 35%). */
export function progresso(u: number) {
  let acc = 0;
  for (const [n, a, b] of TRECHOS) {
    if (u <= acc + n) {
      const t = clamp((u - acc) / n);
      return a + (b - a) * (0.35 * t + 0.65 * liso(t));
    }
    acc += n;
  }
  return 1;
}

// ---- O avanço: as telas de rolagem em que a imagem anda (a decisão 83) ----------------------------------------------------
// Os quadros gravados (ilhas/viagem-quadros.ts) só cobrem os trechos que andam: nas paradas (o globo de frente para
// Niterói, a porta, o balcão), a imagem fica no mesmo quadro. O avanço v conta só as telas desses trechos.
export const AVANCO = TRECHOS.reduce((s, [n, a, b]) => s + (a === b ? 0 : n), 0);

/** O avanço v (em telas que andam) na rolagem u (em telas depois da passagem). */
export function avancoDe(u: number) {
  let acc = 0;
  let v = 0;
  for (const [n, a, b] of TRECHOS) {
    const aqui = Math.min(Math.max(u - acc, 0), n);
    if (a !== b) v += aqui;
    acc += n;
  }
  return v;
}

/** A rolagem u (em telas depois da passagem) do avanço v: o começo do trecho que anda, quando v cai na emenda de uma parada. */
export function rolagemDe(v: number) {
  let acc = 0;
  let resto = Math.max(0, v);
  for (const [n, a, b] of TRECHOS) {
    if (a !== b) {
      if (resto <= n) return acc + resto;
      resto -= n;
    }
    acc += n;
  }
  return acc;
}

// ---- O download dos dados do motor 3D, um só na visita -------------------------------------------------------------------
// Desde a decisão 83, só na gravação dos quadros (?gravar; a ferramenta os serve de ferramentas/viagem/dados/). A ilha o
// começava no load (a decisão 74), e o motor, quando chegava, pegava as mesmas promessas. Em etapas (a decisão 79): o
// globo primeiro (378 KB), que é tudo o que a viagem desenha no começo; o relevo (a grade e a máscara, 402 KB) e as curvas
// (589 KB, no formato compacto de ferramentas/compactar-curvas.mjs) só depois dele, para não dividirem a banda. Antes,
// um arquivo só de 2,17 MB e o globo, juntos. Os arquivos vão em gzip (o servidor não comprime o binário).
type Dados = { globo: Promise<ArrayBuffer>; relevo: Promise<ArrayBuffer>; curvas: Promise<ArrayBuffer> };
let dados: Dados | null = null;

async function baixar(caminho: string) {
  const r = await fetch(caminho);
  if (!r.ok) throw new Error(`${caminho}: ${r.status}`);
  const bruto = new Uint8Array(await r.arrayBuffer());
  // um proxy que já desfez o gzip entrega o binário puro: só descomprime o que começa com a assinatura do gzip
  if (bruto[0] !== 0x1f || bruto[1] !== 0x8b) return bruto.buffer;
  return new Response(new Blob([bruto]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
}

/** O globo, o relevo e as curvas, cada um na sua promessa; numa falha, a próxima chamada tenta de novo. */
export function dadosDaViagem(): Dados {
  if (!dados) {
    const globo = baixar("/viagem/globo.bin.gz");
    const depois = globo.catch(() => null);
    const relevo = depois.then(() => baixar("/viagem/relevo-grade.bin.gz"));
    const curvas = depois.then(() => baixar("/viagem/curvas.bin.gz"));
    dados = { globo, relevo, curvas };
    for (const p of [globo, relevo, curvas]) p.catch(() => (dados = null));
  }
  return dados;
}

// ---- Os quadros gravados (a decisão 83) ---------------------------------------------------------------------------------
// A viagem não roda mais em 3D no aparelho: o motor 3D (viagem-motor.ts) gravou os quadros, e o site os desenha (viagem-
// quadros.ts). Dois conjuntos, gravados em ferramentas/viagem/gravar-quadros.mjs: "celular" (em pé) e "mesa" (deitada).
// Cada um num arquivo só, lido aos poucos: "QDR1", o tamanho do cabeçalho (uint32), o cabeçalho em JSON e as imagens, na
// ordem do cabeçalho (primeiro um quadro a cada tantos, da rota inteira; depois os do meio), para a viagem andar inteira,
// em passos largos, antes de o arquivo terminar.
export type Conjunto = "celular" | "mesa";
export type CabecaDosQuadros = {
  conjunto: Conjunto;
  /** o tamanho das imagens, em pixels, e a densidade da gravação (pixels da imagem por pixel CSS da janela gravada) */
  w: number;
  h: number;
  densidade: number;
  tipo: string;
  /** a janela gravada, em px CSS: o tamanho e o globo da capa nela (o centro e o raio), de onde a viagem parte */
  view: { W: number; H: number; cx: number; cy: number; r: number };
  /** por quadro, em ordem: o avanço v, o progresso p, o ponto de Niterói [x, y, opacidade, a do rótulo], o pé do celular
   *  no balcão [x, y, chegada] e o alinhamento da dissolução: até F1, o círculo do globo [x, y, raio]; de F1 a F2, o foco
   *  em Niterói [x, y, px por 100 m]; tudo na janela gravada */
  quadros: { v: number; p: number; ponto: [number, number, number, number]; balcao?: [number, number, number]; globo?: [number, number, number]; foco?: [number, number, number] }[];
  /** a ordem dos quadros no arquivo e o tamanho de cada imagem, na mesma ordem */
  ordem: number[];
  tamanhos: number[];
};
export type Quadros = {
  cabeca: Promise<CabecaDosQuadros>;
  /** as imagens já chegadas, pelo índice do quadro */
  imagens: (Blob | undefined)[];
  /** avisa a cada imagem que chega */
  ouvintes: Set<(i: number) => void>;
  inteiro: Promise<void>;
};
const baixados = new Map<Conjunto, Quadros>();

/** O conjunto para a janela: deitada, o da mesa; em pé, o do celular. */
export const conjuntoPara = (w: number, h: number): Conjunto => (w >= h ? "mesa" : "celular");

/** Os quadros de um conjunto, baixados uma vez na visita; numa falha, a próxima chamada tenta de novo. */
export function quadrosDaViagem(conjunto: Conjunto): Quadros {
  const ja = baixados.get(conjunto);
  if (ja) return ja;
  const imagens: (Blob | undefined)[] = [];
  const ouvintes = new Set<(i: number) => void>();
  let darCabeca: (c: CabecaDosQuadros) => void = () => {};
  let negar: (e: unknown) => void = () => {};
  const cabeca = new Promise<CabecaDosQuadros>((r, n) => {
    darCabeca = r;
    negar = n;
  });
  cabeca.catch(() => {});
  const inteiro = (async () => {
    const r = await fetch(`/viagem/quadros-${conjunto}.bin`);
    if (!r.ok || !r.body) throw new Error(`quadros-${conjunto}: ${r.status}`);
    const leitor = r.body.getReader();
    const pedacos: Uint8Array[] = [];
    let guardados = 0;
    let acabou = false;
    /** os próximos n bytes, quando já chegaram */
    const tirar = async (n: number) => {
      while (guardados < n && !acabou) {
        const { done, value } = await leitor.read();
        if (done) acabou = true;
        else {
          pedacos.push(value);
          guardados += value.length;
        }
      }
      if (guardados < n) throw new Error(`quadros-${conjunto}: o arquivo acabou antes`);
      const saida = new Uint8Array(n);
      let k = 0;
      while (k < n) {
        const p = pedacos[0];
        const usa = Math.min(p.length, n - k);
        saida.set(p.subarray(0, usa), k);
        k += usa;
        if (usa === p.length) pedacos.shift();
        else pedacos[0] = p.subarray(usa);
      }
      guardados -= n;
      return saida;
    };
    const topo = await tirar(8);
    if (String.fromCharCode(...topo.subarray(0, 4)) !== "QDR1") throw new Error(`quadros-${conjunto}: formato`);
    const tamanho = new DataView(topo.buffer).getUint32(4, true);
    const c = JSON.parse(new TextDecoder().decode(await tirar(tamanho))) as CabecaDosQuadros;
    darCabeca(c);
    for (let k = 0; k < c.ordem.length; k++) {
      const i = c.ordem[k];
      imagens[i] = new Blob([await tirar(c.tamanhos[k])], { type: c.tipo });
      for (const f of ouvintes) f(i);
    }
  })();
  const q: Quadros = { cabeca, imagens, ouvintes, inteiro };
  baixados.set(conjunto, q);
  inteiro.catch((e) => {
    negar(e);
    if (baixados.get(conjunto) === q) baixados.delete(conjunto);
  });
  return q;
}

// ---- A viagem provisória ------------------------------------------------------------------------------------------------
/**
 * Põe a seção no desenho da viagem (data-viva e as alturas que o motor mediria) antes da primeira pintura, quando ela
 * vai rodar: com script, com o createImageBitmap e a leitura aos poucos (os quadros, a decisão 83), sem a economia de
 * dados, sem menos movimento e sem a pausa. Assim a reserva (o
 * balcão parado embaixo da capa) só aparece onde a viagem nunca roda, e a página não muda de altura quando o motor chega.
 * Vai ao HTML pelo toString, como script bloqueante no fim da seção (secoes/viagem.tsx), e roda de novo na ilha na volta a
 * / pela navegação do cliente (o React não executa o script): por isso, nada de fora dela além dos argumentos.
 * As contas são as do motor (medir, em viagem-quadros.ts): Y0 a 156 unidades do pôster na mesa (o raio de 100 numa caixa
 * de 208) e, no celular, o pé das ações da capa (passagemNoCelular); a altura, Y0 mais as telas da rota e a do balcão.
 */
export function viagemProvisoria(jornada: HTMLElement, telas: number) {
  try {
    const n = navigator as Navigator & { connection?: { saveData?: boolean } };
    const h = document.documentElement;
    if (
      n.connection?.saveData ||
      typeof createImageBitmap === "undefined" ||
      typeof ReadableStream === "undefined" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      h.classList.contains("movimento-reduzido") ||
      h.classList.contains("ambiente-pausado")
    )
      return false;
    jornada.setAttribute("data-viva", "1");
    const mesa = matchMedia("(min-width: 64rem)").matches;
    const w = jornada.querySelector("[data-carta='poster']")?.getBoundingClientRect().width ?? 0;
    // no celular, a passagem quando as ações da capa saem da tela (a decisão 82; passagemNoCelular, abaixo)
    const acoes = jornada.querySelector("[data-ancora='capa-acoes']");
    const y0 = mesa ? Math.round(156 * (w > 0 ? w / 208 : 3.125)) : acoes ? Math.round(acoes.getBoundingClientRect().bottom + scrollY) : 4;
    // a altura da tela grande (100lvh; alturaDaTela, acima, escrita de novo: este script vai sozinho ao HTML)
    const sonda = document.createElement("div");
    sonda.style.cssText = "position:fixed;top:0;left:0;width:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none";
    document.body.append(sonda);
    const tela = sonda.getBoundingClientRect().height || innerHeight;
    sonda.remove();
    jornada.style.setProperty("--altura-da-viagem", `${Math.round(y0 + (telas + 1) * tela)}px`);
    const capa = jornada.querySelector("[data-carta-cena='capa']");
    if (capa) jornada.style.setProperty("--altura-da-capa", `${Math.round(capa.getBoundingClientRect().height)}px`);
    return true;
  } catch {
    return false;
  }
}

/**
 * A passagem no celular (a decisão 82): a rolagem em que as ações da capa saem do alto da tela. Até ela, o globo da capa
 * fica no lugar e gira (carta-viva.tsx), e o texto e as ações sobem por cima; dali, a viagem o assume e o amplia. Antes,
 * 4 px: a viagem ampliava o globo com as ações ainda na tela. A mesma conta vai na viagem provisória, acima.
 */
export function passagemNoCelular() {
  const acoes = document.querySelector("[data-ancora='capa-acoes']");
  return acoes ? Math.round(acoes.getBoundingClientRect().bottom + window.scrollY) : 4;
}
