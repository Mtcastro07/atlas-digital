// A viagem do globo ao balcão em quadros gravados (01.12.2026, a decisão 83). O motor 3D (viagem-motor.ts) travava no
// aparelho em economia de bateria: a GPU na rua e no balcão, a parada no globo à espera da segunda etapa e a emenda de dois
// motores na passagem. Agora ele só grava os quadros (ferramentas/viagem/gravar-quadros.mjs), um arquivo por conjunto
// (viagem-comum.ts, quadrosDaViagem), e aqui cada momento da rolagem é uma imagem num canvas 2D, dissolvida na vizinha:
// nada de WebGL, de geometria ou de shader no aparelho; o custo de um quadro é o de duas imagens já abertas. O ponto e o
// rótulo de Niterói e o celular que voa do balcão aos Destaques seguem no DOM, nos lugares gravados com cada quadro.
//
// Desde a decisão 85 (o teste do condutor no iPhone: "muitos fantasmas, não está fluido o suficiente"): sem a dissolução.
// Cada momento mostra uma imagem só, a aberta mais perto, levada à geometria exata do momento (o círculo do globo ou o
// foco da câmera, com a escala, interpolados entre os quadros vizinhos): o movimento anda contínuo entre as imagens, e a
// troca de uma para a outra é um passo de ~9 px de rolagem. As imagens se abrem num worker (viagem-quadros.worker.ts).
//
// A passagem: até F1, as imagens têm o fundo transparente (o marinho entra pelo fundo do canvas, como o do motor 3D) e
// partem do lugar e do tamanho do globo da capa nesta janela (o pôster), e não do da janela gravada; dali, cobrem a tela.
//
// Desde a decisão 90 (o teste do condutor no iPhone, a 60 quadros: "forte presença de micro travadas", e a entrada, em que
// "o globo muda a renderização"): o globo da capa é o primeiro quadro, desde o alto, com a noite da hora da visita e, na
// mesa, a máscara do título (a carta não o desenha mais com a viagem pronta: a troca dos dois desenhos, na passagem, se
// via); e as imagens se abrem em vários workers, na ordem que a velocidade da rolagem pede.
//
// Desde a decisão 98 (03.12.2026; o teste do condutor no Firefox, no Windows, com o mouse: "muito quebrado, não está a 60
// fps, aparecendo glitchs", e o estudo dos premiados, a decisão 97): sai a reprojeção pela GPU da decisão 92, cuja malha
// se rasgava nos prédios, no batente e nas luminárias; o quadro volta a ser mostrado como foi gravado, no canvas 2D, como o
// dos premiados da mesma família. E a imagem da viagem segue a rolagem amortecida (AMORTECER): a página para com o gesto
// (a decisão 91), e a imagem chega ao lugar ~0,3 s depois, em curva, sem os degraus dos dentes da roda, em todo navegador.

import { subsolar } from "@/lib/globo-da-capa";
import { quandoOcioso } from "@/lib/ocioso";
import { marcarQuadro } from "@/lib/qualidade";

import { mascaraDaCapa } from "./mascara-da-capa";
import { rolagem } from "./rolagem-suave";
import type { Giro } from "./viagem-giro";
import type { ImagemAberta, PedidoDeImagem } from "./viagem-quadros.worker";

import { alturaDaTela, avancoDe, type CabecaDosQuadros, type Conjunto, conjuntoPara, F1, passagemNoCelular, progresso, type Quadros, quadrosDaViagem, RITMO, ROLAGEM } from "./viagem-comum";

export type PecasDaViagem = { jornada: HTMLElement; canvas: HTMLCanvasElement; ponto: HTMLElement; rotulo: HTMLElement };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const liso = (t: number) => t * t * (3 - 2 * t);
const lisissimo = (t: number) => t * t * t * (t * (6 * t - 15) + 10);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const ANTES = 120; // na mesa, o ponto e "Niterói" daqui entram 120 px antes da passagem (até lá, os da carta, acesos)
// a noite da carta (carta-viva-pintor.ts: orto, PHI0, LON_FINAL e luzDoDia), sem trazer o pintor para cá
const RAD = Math.PI / 180;
const PHI0 = 12 * RAD;
const LON_FINAL = -36;
const norm = (l: number) => ((((l + 180) % 360) + 360) % 360) - 180;
/** o giro da capa (a decisão 115): uma volta em 24 s, a do giro de antes da decisão 84; Niterói, no motor 3D */
const VOLTA = 24000;
const NIT = { lon: -43.1095, lat: -22.9035 };
/** o marinho mais claro do mar no primeiro quadro (medido, 02.12.2026): a noite escurece até ele, e o mar fica como está */
const MAR = [36, 64, 95];
/** a memória das imagens abertas de cada vez (4 bytes por pixel): ~24 quadros no celular (780 × 1688), ~16 na mesa
 *  (2304 × 1296); desde a decisão 86, os quadros têm mais pixels */
const MEMORIA: Record<Conjunto, number> = { celular: 128e6, mesa: 192e6 };
/** a constante de tempo da imagem amortecida, em ms (a decisão 98): a 75, ela anda 98% do caminho em 0,3 s */
const AMORTECER = 75;

export async function iniciarQuadros(pecas: PecasDaViagem, sinal: AbortSignal) {
  // a seção muda a cada volta a / (religar, abaixo); o canvas, não: é o mesmo, recolocado na página nova pela ilha
  let { jornada, ponto, rotulo } = pecas;
  const { canvas } = pecas;
  canvas.style.visibility = "hidden";
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("viagem: sem o canvas 2D");
  const mesa = window.matchMedia("(min-width: 64rem)");
  const parar = () => {
    if (sinal.aborted) throw new DOMException("desligada", "AbortError");
  };

  // ---- O estado (todo antes do primeiro await: as imagens que abrem no meio dele já pedem quadro) ----------------------
  let vh = 900;
  let W = 1440;
  let H = 900;
  let dens = 1;
  let Y0 = 0;
  let view = { cx: 720, cy: 450, r: 300 }; // o globo da capa nesta janela (o pôster)
  // o fim (a decisão 52): o celular que voa do balcão até o dos Destaques
  let voo: HTMLElement | null = null;
  let real: HTMLElement | null = null;
  let alvoDoVoo = { x: 0, y: 0, w: 1, h: 1 };
  let Yu = Infinity; // a rolagem em que o palco solta do alto e sobe (o fim da jornada)
  let Yh = Infinity; // a rolagem da entrega: o celular dos Destaques inteiro na tela
  let chegada = 0;
  const balcao = [0, 0];
  let emVoo = false;
  // o caminho do voo pelo CSS, ligado à rolagem (secoes/viagem.module.css); sem o suporte, pelo script
  const caminhoNoCss = typeof CSS !== "undefined" && CSS.supports("animation-timeline: scroll()");
  let pontosDoVoo = "";
  let pedido = 0;
  let ultimo = ""; // o quadro desenhado por último (a chave)
  let dentro = false;
  let iniciado = false; // medido e ouvindo: até lá, nenhum quadro se desenha
  // a velocidade da rolagem (px por ms) e o ritmo dos quadros nela (quadros por px), para a ordem das aberturas
  let velPx = 0;
  let tAntes = 0;
  let yAntes = 0;
  let ritmo = 0.1;
  // a imagem amortecida (a decisão 98): as telas de rolagem da imagem à vista (−1: sem valor, ela vai direto à rolagem), a
  // hora do último passo e se ela já chegou à rolagem
  let uVisto = -1;
  let tVisto = 0;
  let assentada = true;
  // o diagnóstico, só com ?diagnostico no endereço (para medir no aparelho): o tempo de abrir cada imagem, o intervalo
  // entre os quadros, o tempo de desenhar cada um e o quanto a imagem à vista fica atrás da rolagem
  const diag = new URLSearchParams(location.search).has("diagnostico")
    ? { abrir: [] as number[], noFio: 0, intervalos: [] as number[], desenho: [] as number[], atraso: [] as number[], antes: 0, distancia: 0, painel: null as HTMLElement | null, registro: [] as [number, number, number][], placaDoGiro: "", giro: [] as number[] }
    : null;
  // no diagnóstico, para a medida no computador: o tempo mínimo de cada abertura (?lento=30, o do iPhone) e o registro de
  // cada quadro desenhado (a hora, o quadro da rolagem e o da imagem à vista), em window.__viagem
  const lento = diag ? Number(new URLSearchParams(location.search).get("lento")) || 0 : 0;
  if (diag) (window as unknown as { __viagem?: unknown }).__viagem = diag;

  // ---- O conjunto e as imagens abertas ----------------------------------------------------------------------------------
  let conjunto: Conjunto = conjuntoPara(window.innerWidth, window.innerHeight);
  let q: Quadros = quadrosDaViagem(conjunto);
  let cab: CabecaDosQuadros = await q.cabeca;
  parar();
  const abertas = new Map<number, ImageBitmap>();
  const abrindo = new Set<number>();
  let alvo = 0; // o quadro (fracionário) da rolagem de agora
  let direcao = 1;
  let desligado = false;
  let dormindo = false;
  const ultimoQuadro = () => cab.quadros.length - 1;
  // no aparelho que informa 2 GB ou menos (o deviceMemory, no Chrome do Android), a metade
  const memoria = ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 2 ? 0.5 : 1;
  const maxAbertas = () => clamp(Math.floor((memoria * MEMORIA[conjunto]) / (cab.w * cab.h * 4)), 8, 48);

  // As imagens se abrem em workers, um por núcleo livre, até 3 (a decisão 90: com um só, a ~30 ms por imagem no iPhone, a
  // rolagem passava das abertas e a imagem da tela vinha atrás, aos saltos); sem eles (ou se falharem), aqui.
  type Decodificador = { w: Worker; ocupado: number };
  const decodificadores: Decodificador[] = [];
  const pendentes = new Map<number, (bm: ImageBitmap | null) => void>();
  let pedidos = 0;
  let msAbrir = 30; // o tempo de abrir uma imagem, na média recente (o iPhone, na medida de 01.12.2026)
  const registrarAbertura = (ms: number) => {
    msAbrir = 0.8 * msAbrir + 0.2 * ms;
    diag?.abrir.push(ms);
  };
  const largarWorkers = () => {
    for (const d of decodificadores) d.w.terminate();
    decodificadores.length = 0;
    for (const f of pendentes.values()) f(null);
    pendentes.clear();
  };
  try {
    const nucleos = Math.min(3, Math.max(2, (navigator.hardwareConcurrency || 4) - 1));
    for (let k = 0; k < nucleos; k++) {
      const d: Decodificador = { w: new Worker(new URL("./viagem-quadros.worker.ts", import.meta.url)), ocupado: 0 };
      d.w.onmessage = ({ data }: MessageEvent<ImagemAberta>) => {
        d.ocupado = Math.max(0, d.ocupado - 1);
        const f = pendentes.get(data.i);
        pendentes.delete(data.i);
        if (data.ms >= 0) registrarAbertura(data.ms);
        if (f) f(data.bm);
        else data.bm?.close();
      };
      d.w.onerror = largarWorkers;
      decodificadores.push(d);
    }
  } catch {
    largarWorkers();
  }
  /** as imagens abrindo ao mesmo tempo: uma por worker (sem eles, duas aqui) */
  const paralelo = () => decodificadores.length || 2;

  /** a rolagem anda (o último quadro dela tem menos de 150 ms) */
  const andando = () => performance.now() - tAntes < 150;
  /**
   * O passo das aberturas: 1 parado ou devagar; mais largo quando a rolagem pede mais quadros por ms do que os workers
   * abrem. Assim, rápido, a imagem da tela fica a menos de meio passo da rolagem (e o movimento entre elas é o da
   * geometria, contínuo), em vez de parar na última aberta e saltar adiante.
   */
  function passoAgora() {
    if (!andando()) return 1;
    const pede = Math.abs(velPx) * ritmo; // quadros por ms
    const abre = paralelo() / msAbrir;
    return Math.max(1, Math.ceil(pede / (0.8 * abre)));
  }
  /** o avanço (as telas de rolagem gravadas) do quadro fracionário f */
  function avancoDoQuadro(f: number) {
    const Q = cab.quadros;
    const i = clamp(Math.floor(f), 0, Q.length - 2);
    return Q[i].v + (Q[i + 1].v - Q[i].v) * clamp(f - i, 0, 1);
  }
  /**
   * O passo em avanço (a decisão 102): com os quadros a mais na rua e na porta, a densidade deles é desigual, e um passo em
   * quadros, medido aqui, abria buracos adiante (onde eles são mais esparsos) ou ficava curto (onde são mais densos). O
   * passo de agora, no espaço entre os quadros daqui; até 6 vezes o espaço médio de um jogo de 260 quadros (o teto de antes).
   */
  function passoEmAvanco() {
    const Q = cab.quadros;
    const n = Q.length;
    const c = clamp(Math.round(alvo), 1, n - 2);
    const aqui = (Q[c + 1].v - Q[c - 1].v) / 2;
    return Math.min(passoAgora() * aqui, (6 * (Q[n - 1].v - Q[0].v)) / 259);
  }
  /** os quadros a abrir, do mais urgente ao menos: na grade do passo, adiante no sentido da rolagem; alguns para trás */
  function desejados() {
    const n = cab.quadros.length;
    const passo = passoAgora();
    const lista = [0, n - 1];
    // os que a rolagem passa enquanto uma imagem abre ficam de fora: chegariam atrás dela
    const adiante = andando() ? Math.abs(velPx) * ritmo * msAbrir : 0;
    const c = Math.round(alvo);
    if (adiante < 1.5) lista.push(c);
    const quantos = Math.max(4, maxAbertas() - 8);
    if (passo === 1) {
      // devagar, todos, um a um (adiante dos que a rolagem passa enquanto uma imagem abre)
      const de = alvo + direcao * adiante;
      let i = direcao > 0 ? Math.ceil(de) : Math.floor(de);
      for (let k = 0; k < quantos; k++, i += direcao) lista.push(i);
      for (let d = 1; d <= 3; d++) lista.push(c - direcao * d);
    } else {
      // depressa, numa grade de avanço: o mesmo espaço em tela onde há mais ou menos quadros
      const dv = passoEmAvanco();
      const de = avancoDoQuadro(clamp(alvo + direcao * adiante, 0, n - 1));
      const fim = cab.quadros[n - 1].v;
      let v = direcao > 0 ? Math.ceil(de / dv) * dv : Math.floor(de / dv) * dv;
      for (let k = 0; k < quantos && v >= 0 && v <= fim; k++, v += direcao * dv) lista.push(Math.round(indice(v)));
      const va = avancoDoQuadro(clamp(alvo, 0, n - 1));
      for (let d = 1; d <= 3; d++) lista.push(Math.round(indice(va - direcao * d * dv)));
    }
    return [...new Set(lista)].filter((i) => i >= 0 && i < n);
  }
  /** fecha as abertas fora da lista e mais longe da rolagem até caber na memória; o primeiro e o último ficam */
  function despejar() {
    const n = ultimoQuadro();
    const max = maxAbertas() + 2;
    if (abertas.size <= max) return;
    const quero = new Set(desejados());
    while (abertas.size > max) {
      let pior = -1;
      let longe = -1;
      for (const i of abertas.keys()) {
        if (i === 0 || i === n) continue;
        const d = (i - alvo) * direcao;
        const peso = (d < 0 ? -2 * d : d) + (quero.has(i) ? 0 : 1e4); // para trás pesa o dobro
        if (peso > longe) {
          longe = peso;
          pior = i;
        }
      }
      if (pior < 0) break;
      abertas.get(pior)!.close();
      abertas.delete(pior);
    }
  }
  function abrirImagem(imagem: Blob): Promise<ImageBitmap> {
    const aqui = () => {
      const t0 = performance.now();
      return createImageBitmap(imagem).then((bm) => {
        registrarAbertura(performance.now() - t0);
        if (diag) diag.noFio++;
        return bm;
      });
    };
    if (!decodificadores.length) return aqui();
    const d = decodificadores.reduce((a, b) => (b.ocupado < a.ocupado ? b : a));
    d.ocupado++;
    return new Promise((resolve, rejeitar) => {
      const id = ++pedidos;
      pendentes.set(id, (bm) => (bm ? resolve(bm) : aqui().then(resolve, rejeitar)));
      d.w.postMessage({ i: id, lote: 0, imagem, lento } satisfies PedidoDeImagem);
    });
  }

  function abrir() {
    if (desligado || dormindo) return;
    for (const i of desejados()) {
      if (abrindo.size >= paralelo()) break;
      if (abertas.has(i) || abrindo.has(i)) continue;
      const imagem = q.imagens[i];
      if (!imagem) continue;
      abrindo.add(i);
      const de = q;
      abrirImagem(imagem).then(
        (bm) => {
          abrindo.delete(i);
          if (de !== q || desligado || dormindo) return void bm.close();
          abertas.set(i, bm);
          despejar();
          ultimo = ""; // a imagem pode ser a que faltava no quadro de agora
          pedir();
          abrir();
        },
        () => {
          abrindo.delete(i);
        },
      );
    }
  }
  const aoChegar = () => abrir();
  q.ouvintes.add(aoChegar);

  // o primeiro quadro aberto antes de a viagem ficar pronta; sem o formato (o AVIF, no Safari antes do 16), a falha volta à
  // ilha, que recua à reserva (o balcão parado)
  async function abrirPrimeiro() {
    const imagem =
      q.imagens[0] ??
      (await new Promise<Blob>((resolve, rejeitar) => {
        const ouvir = (i: number) => {
          if (i !== 0) return;
          q.ouvintes.delete(ouvir);
          resolve(q.imagens[0]!);
        };
        q.ouvintes.add(ouvir);
        q.inteiro.catch(rejeitar);
      }));
    const bm = await abrirImagem(imagem);
    if (desligado) return void bm.close();
    abertas.get(0)?.close();
    abertas.set(0, bm);
  }
  await abrirPrimeiro();
  parar();

  /** troca o conjunto (o aparelho girou): o de antes segue na tela até o novo ter o primeiro quadro aberto */
  async function trocar(novo: Conjunto) {
    conjunto = novo;
    const nq = quadrosDaViagem(novo);
    const nc = await nq.cabeca.catch(() => null);
    if (!nc || conjunto !== novo || desligado) return;
    q.ouvintes.delete(aoChegar);
    for (const bm of abertas.values()) bm.close();
    abertas.clear();
    q = nq;
    cab = nc;
    q.ouvintes.add(aoChegar);
    await abrirPrimeiro().catch(() => {});
    if (conjunto === novo) medir();
  }

  // ---- A noite da hora da visita (a adição 15, na carta; aqui desde a decisão 90) ------------------------------------------
  // Os quadros são gravados de dia. Na carta, a hachura do lado da noite fica a 40% (luzDoDia); aqui, uma folha pequena,
  // feita uma vez, com a sombra do lado da noite no disco do globo, posta sobre o círculo dele a cada quadro e apagada na
  // descida (a câmera vai a Niterói de dia). Ela escurece até o mar mais claro (MAR), e não abaixo: o mar fica como está.
  const noite = (() => {
    const sol = subsolar(new Date());
    const fs = sol.lat * RAD;
    const d = (sol.lon - LON_FINAL) * RAD;
    // orto (carta-viva-pintor.ts): o ponto subsolar na vista do globo da capa
    const sx = Math.cos(fs) * Math.sin(d);
    const sy = Math.cos(PHI0) * Math.sin(fs) - Math.sin(PHI0) * Math.cos(fs) * Math.cos(d);
    const sz = Math.sin(PHI0) * Math.sin(fs) + Math.cos(PHI0) * Math.cos(fs) * Math.cos(d);
    const N = 160;
    const folha = document.createElement("canvas");
    folha.width = folha.height = N;
    const g = folha.getContext("2d");
    if (!g) return null;
    const img = g.createImageData(N, N);
    let alguma = false;
    for (let j = 0; j < N; j++)
      for (let i = 0; i < N; i++) {
        const u = (2 * (i + 0.5)) / N - 1;
        const v = 1 - (2 * (j + 0.5)) / N;
        const rho = Math.hypot(u, v);
        if (rho >= 1) continue;
        const cos = u * sx + v * sy + Math.sqrt(1 - rho * rho) * sz; // o cosseno da distância ao sol
        const a = 0.6 * (1 - liso(seg(cos, -0.1, 0.05))) * Math.min(1, ((1 - rho) * N) / 2); // a borda, macia em 1 px
        if (a < 0.004) continue;
        alguma = true;
        const k = 4 * (j * N + i);
        img.data[k] = MAR[0];
        img.data[k + 1] = MAR[1];
        img.data[k + 2] = MAR[2];
        img.data[k + 3] = Math.round(255 * a);
      }
    if (!alguma) return null; // de dia em todo o globo à vista
    g.putImageData(img, 0, 0);
    return folha;
  })();
  // a máscara do título (mascara-da-capa.ts), em ImageBitmap (fica na GPU entre os quadros); até ele abrir, a folha
  let mascara: { versao: number; imagem: CanvasImageSource & { width: number; height: number } } | null = null;
  function mascaraAgora() {
    const folha = mascaraDaCapa.folha;
    if (!folha) return null;
    if (mascara?.versao !== mascaraDaCapa.versao) {
      const versao = mascaraDaCapa.versao;
      mascara = { versao, imagem: folha };
      createImageBitmap(folha).then(
        (bm) => {
          if (mascara?.versao === versao && !desligado) mascara = { versao, imagem: bm };
          else bm.close();
        },
        () => undefined,
      );
    }
    return mascara.imagem;
  }

  // ---- O globo que gira na capa (o protótipo da decisão 115, só com ?giro no endereço) -----------------------------------
  // De frente para Niterói, o globo da capa é o quadro 0 (a decisão 90); virado para outro lado, quem o desenha é o giro
  // (viagem-giro.ts), num canvas WebGL 2 do tamanho dele, por cima deste. No alto, ele gira sozinho (VOLTA, para o leste,
  // como a Terra), arrancando em 1,5 s; ao rolar, volta a Niterói preso à rolagem até 55% da passagem e, dali a 70%, se
  // apaga sobre o quadro 0, no mesmo desenho (um corte seco ali mudava 4,1 de 255 por pixel num passo de 3 px, contra
  // ~0,3 dos vizinhos); de volta ao alto, segue de onde parou. O ponto de Niterói anda com o globo e se apaga atrás
  // dele; "Niterói", no celular, vai ao lado do ponto e, na mesa (o rótulo da capa, no lugar dele), só aparece de frente.
  // Na pausa e com movimento reduzido, nada gira (data-parada). Sem WebGL 2 ou sem a placa de vídeo, também não.
  const comGiro = new URLSearchParams(location.search).has("giro");
  // ?giro=uma: uma volta só, com o arranque e a parada (1,5 s cada), e o globo pousa de frente para Niterói; daí em diante,
  // o quadro 0 parado, sem custo nenhum (a proposta da decisão 76, que a 84 deixou de lado ao parar o globo)
  const umaVolta = new URLSearchParams(location.search).get("giro") === "uma";
  let pousou = false;
  let tPouso = 0;
  let giro: Giro | null = null;
  let giroCanvas: HTMLCanvasElement | null = null;
  let giroVisto = false;
  let girado = 0; // o tempo de giro acumulado, em ms
  let rampa = 0; // o arranque, de 0 a 1
  let tGiro = 0;
  let lonAgora = LON_FINAL;
  let lonParada: number | null = null; // a longitude em que a rolagem deixou o alto
  let laco = 0;
  let tAparecer = 0;
  let giroCaixa = { x: 0, y: 0 };
  const solDaVisita = subsolar(new Date());
  const pontoDaCarta = () => document.querySelector<HTMLElement>("[data-carta-viva='ponto']");
  const rotuloDaCapa = () => document.querySelector<HTMLElement>("[data-carta='rotulo']");
  /** escreve o estilo só quando ele muda (o mesmo valor a cada quadro ainda invalida o estilo da página) */
  function escrever(el: HTMLElement | null, prop: "opacity" | "filter", v: string) {
    if (el && el.style[prop] !== v) el.style[prop] = v;
  }
  const filtrar = (el: HTMLElement | null, v: string) => escrever(el, "filter", v);
  function medirGiro() {
    if (!giro || !giroCanvas) return;
    const m = 3; // a margem do traço da borda
    const r = view.r;
    const lado = 2 * (r + m);
    giroCaixa = { x: view.cx - r - m, y: view.cy - r - m };
    Object.assign(giroCanvas.style, { left: `${giroCaixa.x}px`, top: `${giroCaixa.y}px`, width: `${lado}px`, height: `${lado}px` });
    // as larguras do motor 3D na janela gravada (viagem-motor.ts: a linha em px CSS, a escala do pôster de 650 px),
    // calibradas contra o quadro 0 (a faixa a 0,75 e a costa a 0,9: o brilho do disco igual ao da imagem gravada), na
    // escala do globo daqui; a densidade, a do canvas 2D (o quadro 0 e o giro com a mesma nitidez)
    const sr = view.r / cab.view.r;
    const esc = (2.08 * cab.view.r) / 650;
    giro.medir({ cx: r + m, cy: r + m, r, w: lado, h: lado, dens, rho: cab.view.r / (cab.view.H / 2), faixa: 0.75 * 1.66 * esc * sr, costa: 0.9 * 0.9 * esc * sr, grade: 0.6 * Math.max(1, esc) * sr });
    if (giroVisto) girar(window.scrollY);
  }
  /** o quadro 0 de volta no lugar do giro (o ponto e "Niterói" dele, no próximo quadro) */
  function esconderGiro() {
    if (!giroVisto) return;
    giroVisto = false;
    if (giroCanvas) giroCanvas.style.visibility = "hidden";
    filtrar(pontoDaCarta(), "");
    filtrar(rotuloDaCapa(), "");
    ultimo = "";
    pedir();
  }
  function girar(y: number) {
    if (!giro || !giroCanvas) return;
    const agora = performance.now();
    // rolando: a volta a Niterói até 55% da passagem; dali a 70%, o giro se apaga sobre o quadro 0, no mesmo desenho
    const chega = 0.55 * Y0;
    let op = 1;
    if (pousou && agora - tPouso > 400) return esconderGiro();
    if (pousou) {
      // pousado em Niterói: o giro se apaga sobre o quadro 0 em 0,4 s, e o laço para
      op = 1 - (agora - tPouso) / 400;
      lonAgora = LON_FINAL;
      if (!laco) laco = requestAnimationFrame(noAlto);
    } else if (y <= 4) {
      // no alto, gira pelo relógio; voltando da rolagem, de onde ela o deixou
      if (lonParada !== null) {
        girado = ((((LON_FINAL - lonParada) / 360) * VOLTA) % VOLTA + VOLTA) % VOLTA;
        lonParada = null;
        rampa = 0;
        tGiro = 0;
      }
      const dt = tGiro ? Math.min(50, agora - tGiro) : 0;
      tGiro = agora;
      rampa = Math.min(1, rampa + dt / 1500);
      if (umaVolta) {
        // a parada: a velocidade cai com a raiz do que falta (desaceleração constante, 1,5 s desde a velocidade cheia)
        girado += dt * Math.min(liso(rampa), Math.sqrt(Math.max(0, VOLTA - girado) / 750));
        if (VOLTA - girado < 0.5) {
          girado = VOLTA;
          pousou = true;
          tPouso = agora;
        }
      } else girado += dt * liso(rampa);
      lonAgora = norm(LON_FINAL - (girado / VOLTA) * 360);
      if (!laco) laco = requestAnimationFrame(noAlto);
    } else {
      if (lonParada === null) lonParada = lonAgora;
      tGiro = 0;
      lonAgora = norm(LON_FINAL + norm(lonParada - LON_FINAL) * (1 - lisissimo(clamp(y / chega))));
      op = 1 - liso(seg(y, chega, 0.7 * Y0));
    }
    if (op <= 0) return esconderGiro();
    // entra em 0,4 s sobre o quadro 0 (no alto, ainda de frente para Niterói: o arranque é lento)
    if (!giroVisto) {
      giroVisto = true;
      tAparecer = agora;
      giroCanvas.style.visibility = "";
    }
    const entra = Math.min(1, (agora - tAparecer) / 400);
    if (entra < 1) pedir();
    const mistura = op * entra;
    escrever(giroCanvas, "opacity", String(+mistura.toFixed(3)));
    const fora = Math.abs(norm(lonAgora - LON_FINAL));
    const furos = mesa.matches ? mascaraAgora() : null;
    giro.desenhar(lonAgora, solDaVisita, 1, furos ? { folha: furos as TexImageSource & { width: number; height: number }, versao: mascaraDaCapa.versao, x: giroCaixa.x, y: giroCaixa.y + y } : null);
    // o ponto de Niterói, preso ao globo; perto da borda e atrás dele, apagado
    const pr = giro.projetar(lonAgora, NIT.lon, NIT.lat);
    const vis = liso(clamp(pr.frente / 0.12));
    const px = giroCaixa.x + pr.x;
    const py = giroCaixa.y + pr.y;
    ponto.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) scale(${(0.6 + 0.4 * vis).toFixed(3)})`;
    if (mesa.matches) {
      // na mesa, o ponto é este (o da carta fica parado no lugar de Niterói) e "Niterói" é o da capa, só de frente; os
      // dois pontos se trocam junto com o giro e o quadro 0 (o da carta fica ~3 px acima do Niterói da imagem: medido
      // a 1536 × 740, já no site de hoje)
      escrever(ponto, "opacity", String(+(vis * mistura).toFixed(2)));
      escrever(rotulo, "opacity", "0");
      filtrar(pontoDaCarta(), `opacity(${+(1 - mistura).toFixed(2)})`);
      filtrar(rotuloDaCapa(), `opacity(${+(1 - liso(seg(fora, 3, 8))).toFixed(2)})`);
    } else {
      escrever(ponto, "opacity", String(+vis.toFixed(2)));
      rotulo.style.transform = `translate3d(${(px + 16).toFixed(1)}px,${py.toFixed(1)}px,0)`;
      escrever(rotulo, "opacity", String(+vis.toFixed(2)));
    }
  }
  /** o laço do alto: só enquanto a página está no alto, viva e fora da pausa; rolando, quem desenha é o quadro */
  function noAlto() {
    laco = 0;
    if (desligado || dormindo || !giro) return;
    if (jornada.dataset.viva !== "1" || jornada.dataset.parada !== undefined) return esconderGiro();
    const y = window.scrollY;
    if (y > 4) return;
    const t0 = performance.now();
    girar(y);
    diag?.giro.push(performance.now() - t0);
  }

  // ---- As medidas -------------------------------------------------------------------------------------------------------
  function medir() {
    vh = alturaDaTela(); // a tela grande: a barra do Safari não muda a altura da viagem (a decisão 89)
    W = canvas.clientWidth || window.innerWidth;
    H = canvas.clientHeight || vh;
    const novo = conjuntoPara(window.innerWidth, vh);
    if (novo !== conjunto) void trocar(novo);
    // o globo da capa, do pôster (como o motor da carta): a esfera tem raio 100 numa caixa de 208
    const r = document.querySelector("[data-carta='poster']")?.getBoundingClientRect();
    view = r && r.width > 0 ? { cx: r.left + r.width / 2, cy: r.top + window.scrollY + r.height / 2, r: (r.width * 100) / 208 } : { cx: W / 2, cy: H / 2, r: 0.35 * Math.min(W, H) };
    // A passagem: na mesa, quando a máscara do texto da capa já subiu acima do alto do globo; no celular, quando as ações
    // da capa saem da tela (a decisão 82). As mesmas contas da viagem provisória (viagem-comum.ts).
    Y0 = mesa.matches ? Math.round(156 * (view.r / 100)) : passagemNoCelular();
    jornada.style.setProperty("--altura-da-viagem", `${Math.round(Y0 + (ROLAGEM + 1) * vh)}px`);
    const capa = jornada.querySelector("[data-carta-cena='capa']");
    if (capa) jornada.style.setProperty("--altura-da-capa", `${Math.round(capa.getBoundingClientRect().height)}px`);
    // a densidade do canvas: a das imagens na tela (mais que ela não tem o que mostrar), até a da tela e até 2
    const cobre = Math.max(W / cab.view.W, H / cab.view.H);
    dens = clamp(Math.min(window.devicePixelRatio || 1, cab.densidade / cobre), 1, 2);
    const cw = Math.round(W * dens);
    const ch = Math.round(H * dens);
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw;
      canvas.height = ch;
    }
    // o celular que voa e o alvo dele (a decisão 52): medidos aqui, no redimensionar, e não a cada quadro
    voo = jornada.querySelector("[data-viagem='voo']");
    pontosDoVoo = ""; // as medidas mudaram (ou o voo é outro, na volta a /): os pontos se escrevem de novo
    real = document.querySelector("[data-ancora='demonstrativo'] .vd-aparelho");
    if (voo && real) {
      const rr = real.getBoundingClientRect();
      const j = jornada.getBoundingClientRect();
      alvoDoVoo = { x: rr.left, y: rr.top + window.scrollY, w: rr.width, h: rr.height };
      jornada.style.setProperty("--largura-do-voo", `${rr.width}px`);
      Yu = j.bottom + window.scrollY - H; // o palco solta quando o pé dele (100lvh) chega ao pé da jornada
      Yh = clamp(alvoDoVoo.y + alvoDoVoo.h - 0.92 * vh, Yu + 0.3 * vh, Yu + 2 * vh);
    }
    ultimo = "";
    dentro = false;
    medirGiro();
    // já desenha (o canvas redimensionado fica vazio até o próximo desenho: sem esperar o próximo quadro)
    quadro();
  }

  // ---- O desenho --------------------------------------------------------------------------------------------------------
  /** o quadro (fracionário) do avanço v */
  function indice(v: number) {
    const Q = cab.quadros;
    let lo = 0;
    let hi = Q.length - 1;
    if (v <= Q[0].v) return 0;
    if (v >= Q[hi].v) return hi;
    while (hi - lo > 1) {
      const m = (lo + hi) >> 1;
      if (Q[m].v <= v) lo = m;
      else hi = m;
    }
    return lo + (v - Q[lo].v) / (Q[hi].v - Q[lo].v);
  }
  /** da janela gravada para esta, em px CSS: [escala, x, y]. Cobre a tela; antes de F1, parte do globo da capa daqui */
  function transformar(p: number): [number, number, number] {
    const s = Math.max(W / cab.view.W, H / cab.view.H);
    const x = (W - cab.view.W * s) / 2;
    const y = (H - cab.view.H * s) / 2;
    const k = p < F1 ? 1 - lisissimo(p / F1) : 0;
    if (k <= 0) return [s, x, y];
    const sr = view.r / cab.view.r;
    return [lerp(s, sr, k), lerp(x, view.cx - cab.view.cx * sr, k), lerp(y, view.cy - cab.view.cy * sr, k)];
  }
  /** o ponto e o rótulo de Niterói, e o pé do celular no balcão, no quadro f (entre os vizinhos), nesta janela */
  function sobrepor(f: number, p: number) {
    const n = ultimoQuadro();
    const i0 = clamp(Math.floor(f), 0, n);
    const i1 = Math.min(n, i0 + 1);
    const t = f - i0;
    const A = cab.quadros[i0];
    const B = cab.quadros[i1];
    const [s, tx, ty] = transformar(p);
    const px = tx + s * lerp(A.ponto[0], B.ponto[0], t);
    const py = ty + s * lerp(A.ponto[1], B.ponto[1], t);
    const vis = lerp(A.ponto[2], B.ponto[2], t);
    ponto.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) scale(${(0.6 + 0.4 * vis).toFixed(3)})`;
    ponto.style.opacity = vis.toFixed(3);
    rotulo.style.transform = `translate3d(${(px + 16).toFixed(1)}px,${py.toFixed(1)}px,0)`;
    // no celular, "Niterói" segue à vista desde a capa (a decisão 85: ele não some e volta na passagem); na mesa, ele entra
    // depois dela (o da capa já se apagou com a subida do título)
    const r = lerp(A.ponto[3], B.ponto[3], t);
    rotulo.style.opacity = (!mesa.matches && p < 0.04 ? vis : r).toFixed(3);
    const ba = A.balcao ?? B.balcao;
    const bb = B.balcao ?? A.balcao;
    chegada = ba && bb ? lerp(A.balcao?.[2] ?? 0, B.balcao?.[2] ?? 0, t) : 0;
    if (ba && bb) {
      balcao[0] = tx + s * lerp(ba[0], bb[0], t);
      balcao[1] = ty + s * lerp(ba[1], bb[1], t);
    }
  }

  /**
   * Desenha o quadro f no progresso p: a imagem aberta mais perto dele, levada à geometria de f; false sem nenhuma. Com a
   * rolagem y, na mesa, antes da passagem, a máscara do título (presa à página) rareia o globo atrás dele.
   */
  function pintar(f: number, p: number, yDaMascara: number | null = null) {
    const n = ultimoQuadro();
    // a aberta mais perto em avanço, e não em índice (a decisão 102: a densidade dos quadros é desigual)
    let m = -1;
    let perto = Infinity;
    const vf = avancoDoQuadro(f);
    for (const i of abertas.keys()) {
      const d = Math.abs(cab.quadros[i].v - vf);
      if (d < perto) {
        perto = d;
        m = i;
      }
    }
    if (m < 0) return false;
    const t0 = performance.now();
    if (diag) {
      diag.atraso.push(Math.abs(m - f));
      diag.registro.push([t0, f, m]);
    }
    const i0 = clamp(Math.floor(f), 0, n);
    const i1 = Math.min(n, i0 + 1);
    const t = f - i0;
    const A = cab.quadros[i0];
    const B = cab.quadros[i1];
    const M = cab.quadros[m];
    // A geometria do momento: o círculo do globo (até F1) ou o foco da câmera com a escala ali (depois), interpolados entre
    // os vizinhos de f; a imagem m vai a ela, escalada em volta do dela. Cada ponto da imagem vai a C + (x − P)·k.
    const tipo = (Q: typeof A) => Q.globo ?? Q.foco ?? null;
    const doMesmo = (X: typeof A, Y: typeof A) => (!!X.globo && !!Y.globo) || (!!X.foco && !!Y.foco);
    const ga = tipo(A);
    const gb = tipo(B);
    const gm = tipo(M);
    let C = [0, 0];
    let P = [0, 0];
    let k = 1;
    let r = 0;
    if (ga && gb && gm && doMesmo(A, B) && doMesmo(A, M)) {
      r = Math.exp(lerp(Math.log(ga[2]), Math.log(gb[2]), t));
      const km = r / gm[2];
      if (km > 0.5 && km < 2) {
        C = [lerp(ga[0], gb[0], t), lerp(ga[1], gb[1], t)];
        P = gm;
        k = km;
      }
    }
    const [s, tx, ty] = transformar(p);
    // Depois de F1 o quadro cobre a tela: a escala em volta do foco (k < 1, ou o foco fora do centro) deixava a borda à
    // mostra, uma faixa lisa no marinho que piscava a cada troca (a decisão 92 a tirara pela GPU; a 98 a trouxe de volta).
    // Aqui, a menor escala que cobre, em volta do mesmo foco.
    if (p >= F1) {
      const V = cab.view;
      const cobre = (t: number, c: number, pp: number, tam: number, tela: number) =>
        Math.max(pp > 0 ? (t + s * c) / (s * pp) : 0, tam > pp ? (tela - t - s * c) / (s * (tam - pp)) : 0);
      k = Math.max(k, cobre(tx, C[0], P[0], V.W, W), cobre(ty, C[1], P[1], V.H, H));
    }
    const c = ctx!;
    c.setTransform(1, 0, 0, 1, 0, 0);
    // o marinho do fundo entra aos poucos até F1, como o do motor 3D (antes, o fundo da capa, o do palco, aparece); no
    // próprio canvas, e não no estilo dele (a cor do elemento, mudada a cada quadro, repintava a camada). Inteiro, ele
    // cobre o canvas: sem limpar antes (uma passada a menos na tela inteira)
    const marinho = p < F1 ? liso(seg(p, 0.04, F1)) : 1;
    if (marinho < 1) c.clearRect(0, 0, canvas.width, canvas.height);
    if (marinho > 0) {
      c.fillStyle = `rgb(15 42 71 / ${marinho.toFixed(3)})`;
      c.fillRect(0, 0, canvas.width, canvas.height);
    }
    const e = ((s * k) / cab.densidade) * dens; // px da imagem para px do canvas
    c.setTransform(e, 0, 0, e, dens * (tx + s * (C[0] - P[0] * k)), dens * (ty + s * (C[1] - P[1] * k)));
    c.drawImage(abertas.get(m)!, 0, 0);
    // a noite sobre o globo, até a câmera descer
    const forca = noite && M.globo ? 1 - liso(seg(p, 0.015, 0.09)) : 0;
    if (forca > 0 && M.globo) {
      // o círculo do globo como ele foi desenhado: o de f, com a geometria valendo; sem ela, o da imagem m
      const [gx, gy, gr] = P === M.globo ? [C[0], C[1], r] : M.globo;
      const R = dens * s * gr;
      c.setTransform(1, 0, 0, 1, 0, 0);
      c.globalCompositeOperation = "darken";
      c.globalAlpha = forca;
      c.drawImage(noite!, dens * (tx + s * gx) - R, dens * (ty + s * gy) - R, 2 * R, 2 * R);
      c.globalAlpha = 1;
      c.globalCompositeOperation = "source-over";
    }
    // a máscara do título, na coordenada da página: sobe com a rolagem, como o texto
    const furos = yDaMascara === null ? null : mascaraAgora();
    if (furos) {
      c.setTransform(dens, 0, 0, dens, 0, 0);
      c.globalCompositeOperation = "destination-out";
      c.drawImage(furos, 0, -yDaMascara!, furos.width, furos.height);
      c.globalCompositeOperation = "source-over";
    }
    sobrepor(f, p);
    diag?.desenho.push(performance.now() - t0);
    return true;
  }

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
    const k0 = (mesa.matches ? 92 : 64) / alvoDoVoo.w; // o tamanho no balcão, o de antes
    // no trilho (secoes/viagem.module.css, a decisão 87): preso ao alto até Yu e solto com o palco depois, ele carrega o
    // balcão; o alvo, que é da página, fica nele a alvo.y − Yu. Nenhum termo da rolagem fora de t: a rolagem é nativa
    const x0 = balcao[0] - (alvoDoVoo.w * k0) / 2;
    const y0 = balcao[1] - alvoDoVoo.h * k0;
    const x1 = alvoDoVoo.x;
    const y1 = alvoDoVoo.y - Yu;
    if (caminhoNoCss) {
      // o caminho fica com o navegador, ligado à rolagem: aqui, só os pontos (quando mudam) e a opacidade
      const v = `${x0.toFixed(1)}|${y0.toFixed(1)}|${k0.toFixed(4)}|${x1.toFixed(1)}|${y1.toFixed(1)}|${Math.round(Yu)}|${Math.round(Yh)}`;
      if (v !== pontosDoVoo) {
        pontosDoVoo = v;
        const s = voo.style;
        s.setProperty("--voo-x0", `${x0.toFixed(1)}px`);
        s.setProperty("--voo-y0", `${y0.toFixed(1)}px`);
        s.setProperty("--voo-k0", k0.toFixed(4));
        s.setProperty("--voo-x1", `${x1.toFixed(1)}px`);
        s.setProperty("--voo-y1", `${y1.toFixed(1)}px`);
        s.setProperty("--voo-de", `${Math.round(Yu)}px`);
        s.setProperty("--voo-ate", `${Math.round(Yh)}px`);
      }
    } else {
      const t = liso(seg(y, Yu, Yh));
      const k = lerp(k0, 1, t);
      voo.style.transform = `translate3d(${lerp(x0, x1, t).toFixed(1)}px,${lerp(y0, y1, t).toFixed(1)}px,0) scale(${k.toFixed(4)})`;
    }
    voo.style.opacity = (y < Yu ? chegada : 1).toFixed(3);
  }

  function quadro() {
    cancelAnimationFrame(pedido);
    pedido = 0;
    if (desligado || dormindo || !iniciado) return;
    marcarQuadro();
    if (diag) {
      const agora = performance.now();
      if (diag.antes && agora - diag.antes < 200) diag.intervalos.push(agora - diag.antes);
      diag.antes = agora;
    }
    const y = window.scrollY;
    if (jornada.dataset.viva !== "1") return;
    // a velocidade da rolagem (para a ordem das aberturas): zera se o último quadro foi há mais de 150 ms
    {
      const agora = performance.now();
      const dt = agora - tAntes;
      velPx = dt > 0 && dt < 150 ? 0.6 * velPx + 0.4 * ((y - yAntes) / dt) : 0;
      if (Math.abs(velPx) > 0.02) direcao = velPx > 0 ? 1 : -1;
      tAntes = agora;
      yAntes = y;
    }
    // na pausa e com movimento reduzido, o balcão parado (o último quadro): a capa volta a ter o fundo e sobe sobre ele
    if (jornada.dataset.parada !== undefined) {
      esconderGiro();
      uVisto = -1; // na volta, a imagem vai direto à rolagem
      assentada = true;
      const n = ultimoQuadro();
      alvo = n;
      abrir();
      // só com o último aberto (ele vem cedo no arquivo e nunca se fecha): outro quadro no lugar dele seria um salto
      if (ultimo !== "parada" && abertas.has(n) && pintar(n, 1)) {
        ultimo = "parada";
        dentro = true;
        canvas.style.visibility = "";
        ponto.style.opacity = rotulo.style.opacity = "0";
      }
      voar(y);
      return;
    }
    // A imagem amortecida (a decisão 98): a rolagem (já parada com o gesto, a decisão 91) dá o alvo, e a imagem anda até
    // ele em curva, pela constante AMORTECER, a mesma em todo navegador e em todo gesto (a roda, o trackpad, o dedo). O
    // salto (uma âncora, a volta ao alto, a medida nova) vai direto. Depois de parada, o primeiro passo conta um quadro só.
    const uAlvo = Math.max(0, (y - Y0) / (vh * RITMO)); // em telas da rota (a decisão 106)
    {
      const agora = performance.now();
      if (uVisto < 0 || Math.abs(uAlvo - uVisto) > 1.5) uVisto = uAlvo;
      else {
        const dt = assentada ? 1000 / 60 : Math.min(50, agora - tVisto);
        uVisto += (uAlvo - uVisto) * (1 - Math.exp(-dt / AMORTECER));
        if (Math.abs(uAlvo - uVisto) * vh * RITMO < 0.25) uVisto = uAlvo; // a um quarto de px, chegou
      }
      tVisto = agora;
      assentada = uVisto === uAlvo;
      if (!assentada) pedir(); // a imagem ainda anda até a rolagem
      if (diag) diag.distancia = (uAlvo - uVisto) * vh * RITMO;
    }
    const u = uVisto;
    // o ritmo dos quadros na rolagem, aqui (quadros por px): a velocidade em quadros por ms, para as aberturas
    ritmo = Math.max(0.01, (indice(avancoDe(u + 0.02)) - indice(avancoDe(u))) / (0.02 * vh * RITMO));
    // Antes da passagem, o globo da capa é o primeiro quadro, parado no lugar do pôster, desde o alto (a decisão 90): a
    // carta não o desenha mais com a viagem pronta, e o texto da capa sobe por cima dele. Na mesa, a máscara do título
    // sobe com a rolagem (o quadro se refaz a cada uma); no celular, o desenho é um só, até a passagem. Subindo depressa, a
    // imagem pode chegar depois da rolagem: até chegar ao primeiro quadro, ela anda, com a máscara do título no lugar.
    if (y < Y0 && u === 0) {
      alvo = 0;
      abrir(); // os primeiros quadros abertos de antemão
      const chave = mesa.matches ? `capa|${y}|${mascaraDaCapa.versao}` : "capa";
      if (chave !== ultimo || !dentro) {
        if (pintar(0, 0, mesa.matches ? y : null)) {
          ultimo = chave;
          if (!dentro) {
            dentro = true;
            canvas.style.visibility = "";
          }
        }
      }
      // na mesa, o ponto e "Niterói" são os da carta (o ponto aceso) até 120 px antes da passagem
      if (mesa.matches && y < Y0 - ANTES) ponto.style.opacity = rotulo.style.opacity = "0";
      // o giro (a decisão 115), virado para outro lado, cobre o quadro 0 e leva o ponto
      if (giro) girar(y);
      chegada = 0;
      voar(y);
      return;
    }
    const p = progresso(u);
    const f = indice(avancoDe(u));
    alvo = f;
    abrir();
    esconderGiro(); // um salto (a âncora, o redimensionar) pode passar da volta a Niterói sem ela
    const comMascara = mesa.matches && y < Y0;
    const chave = comMascara ? `${f.toFixed(4)}|${y}|${mascaraDaCapa.versao}` : f.toFixed(4); // uma imagem que abre zera a chave (abrir)
    if (chave !== ultimo || !dentro) {
      if (pintar(f, p, comMascara ? y : null)) {
        ultimo = chave;
        if (!dentro) {
          dentro = true;
          canvas.style.visibility = "";
        }
      }
    }
    voar(y);
  }
  function pedir() {
    if (!pedido) pedido = requestAnimationFrame(quadro);
  }

  // ---- A rolagem para com o gesto (a decisão 91) ------------------------------------------------------------------------
  // "faça com que a rolagem pare quando o scroll para ou o touch sai da tela" (03.12.2026). Na viagem, o dedo conduz a
  // rolagem um para um e, quando sai da tela, ela para ali: sem a inércia do sistema, que levava a viagem adiante sem o
  // dedo (e, depressa, à frente das imagens). O CSS tira da jornada o arraste vertical do navegador (touch-action: pan-x
  // pinch-zoom, com [data-firme]; secoes/viagem.module.css), e quem rola é este ouvinte; a pinça segue do navegador. Os dois
  // decidem pelo mesmo estado: a viagem viva, fora da pausa. Na mesa, a roda assenta em ~0,1 s (ilhas/rolagem-suave.tsx).
  let toque: { id: number; y: number; topo: number } | null = null;
  const firme = () => jornada.dataset.viva === "1" && jornada.dataset.parada === undefined && jornada.dataset.firme !== undefined;
  const aoTocar = (e: TouchEvent) => {
    const t = e.touches.length === 1 && firme() ? e.touches[0] : null;
    toque = t ? { id: t.identifier, y: t.clientY, topo: window.scrollY } : null;
  };
  const aoArrastar = (e: TouchEvent) => {
    const t = toque && e.touches.length === 1 ? e.touches[0] : null;
    if (!toque || !t || t.identifier !== toque.id) return void (toque = null); // o segundo dedo: a pinça, do navegador
    window.scrollTo({ top: toque.topo - (t.clientY - toque.y), behavior: "instant" });
  };
  const aoSoltar = () => void (toque = null);
  const naViagem = (alvo: EventTarget | null) => alvo instanceof Node && jornada.contains(alvo) && firme();

  // ---- Os ouvintes e o ciclo de vida ------------------------------------------------------------------------------------
  let espera = 0;
  const aoMudar = () => {
    window.clearTimeout(espera);
    espera = window.setTimeout(medir, 120);
  };
  const ouvir = () => {
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", aoMudar);
    mesa.addEventListener("change", aoMudar);
    jornada.addEventListener("touchstart", aoTocar, { passive: true });
    jornada.addEventListener("touchmove", aoArrastar, { passive: true });
    jornada.addEventListener("touchend", aoSoltar, { passive: true });
    jornada.addEventListener("touchcancel", aoSoltar, { passive: true });
    jornada.dataset.firme = "";
    rolagem.firme = naViagem;
  };
  const calar = () => {
    cancelAnimationFrame(pedido);
    pedido = 0;
    window.clearTimeout(espera);
    window.removeEventListener("scroll", pedir);
    window.removeEventListener("resize", aoMudar);
    mesa.removeEventListener("change", aoMudar);
    jornada.removeEventListener("touchstart", aoTocar);
    jornada.removeEventListener("touchmove", aoArrastar);
    jornada.removeEventListener("touchend", aoSoltar);
    jornada.removeEventListener("touchcancel", aoSoltar);
    delete jornada.dataset.firme;
    toque = null;
    if (rolagem.firme === naViagem) rolagem.firme = null;
    jornada.style.removeProperty("--altura-da-viagem");
    jornada.style.removeProperty("--altura-da-capa");
    jornada.style.removeProperty("--largura-do-voo");
    if (real) {
      real.style.opacity = "";
      real.removeAttribute("data-em-voo");
    }
    emVoo = false;
  };
  const fecharTodas = () => {
    for (const bm of abertas.values()) bm.close();
    abertas.clear();
  };
  ouvir();
  iniciado = true;
  medir();
  // o giro (a decisão 115): no ocioso depois da viagem pronta, o módulo e os dados (109 KB); sem ele, o quadro 0 parado
  if (comGiro) {
    quandoOcioso(() => {
      if (desligado) return;
      void import("./viagem-giro")
        .then(async ({ criarGiro, dadosDoGiro }) => {
          const dados = await dadosDoGiro(sinal);
          if (desligado || sinal.aborted) return;
          const c = document.createElement("canvas");
          c.dataset.viagem = "giro";
          Object.assign(c.style, { position: "absolute", pointerEvents: "none", visibility: "hidden" });
          canvas.after(c);
          const g = criarGiro(c, dados);
          if (!g) return void c.remove();
          giro = g;
          giroCanvas = c;
          if (diag) diag.placaDoGiro = g.placa;
          medirGiro();
          pedir();
        })
        .catch(() => undefined);
    });
  }
  if (diag) {
    const painel = document.createElement("div");
    painel.style.cssText =
      "position:fixed;left:8px;bottom:8px;z-index:99;padding:6px 8px;border-radius:8px;background:rgb(0 0 0/.75);color:#fff;font:11px/1.4 ui-monospace,monospace;white-space:pre;pointer-events:none";
    document.body.append(painel);
    diag.painel = painel;
    const media = (v: number[]) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0);
    const p95 = (v: number[]) => (v.length ? [...v].sort((a, b) => a - b)[Math.floor(0.95 * (v.length - 1))] : 0);
    // a placa de vídeo que o navegador usa (a decisão 105): o nome que o WebGL dá, num contexto de teste, solto logo depois
    const placa = (() => {
      try {
        const gl = document.createElement("canvas").getContext("webgl");
        if (!gl) return "sem WebGL";
        const info = gl.getExtension("WEBGL_debug_renderer_info");
        const nome = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
        gl.getExtension("WEBGL_lose_context")?.loseContext();
        return nome;
      } catch {
        return "?";
      }
    })();
    const relogio = window.setInterval(() => {
      if (desligado) return window.clearInterval(relogio);
      const iv = diag.intervalos.slice(-120);
      const de = diag.desenho.slice(-120);
      const ab = diag.abrir.slice(-60);
      const at = diag.atraso.slice(-120);
      painel.textContent = [
        `placa: ${placa}`,
        `quadro ${alvo.toFixed(1)} de ${ultimoQuadro()} · ${conjunto}`,
        `intervalo ${media(iv).toFixed(1)} ms · p95 ${p95(iv).toFixed(1)} · desenho ${media(de).toFixed(1)} ms · p95 ${p95(de).toFixed(1)}`,
        `abrir ${media(ab).toFixed(1)} ms · p95 ${p95(ab).toFixed(1)} · ${decodificadores.length ? `${decodificadores.length} workers` : "fio"}${diag.noFio ? ` (${diag.noFio} no fio)` : ""}`,
        `atrás ${media(at).toFixed(2)} · p95 ${p95(at).toFixed(1)} quadros · passo ${passoAgora()}`,
        `abertas ${abertas.size} · chegadas ${q.imagens.filter(Boolean).length}/${cab.quadros.length} · 2d, amortecida a ${diag.distancia.toFixed(0)} px`,
        ...(comGiro ? [`giro: ${diag.placaDoGiro || "desligado"} · ${giroVisto ? `a ${lonAgora.toFixed(1)}°` : "o quadro 0"}`] : []),
      ].join("\n");
    }, 500);
  }
  // o alvo do celular (a decisão 52) depende das fontes no leiaute dos Destaques: mede de novo quando chegam
  void document.fonts?.ready.then(() => !sinal.aborted && aoMudar());
  // para a conferência (a régua e os testes esperam a viagem inteira): todas as imagens baixadas
  void q.inteiro.then(() => !desligado && (jornada.dataset.completa = "1")).catch(() => {});

  return {
    /** fora de /, dorme: sem ouvir e sem as imagens abertas (as baixadas ficam, para a volta) */
    dormir: () => {
      dormindo = true;
      cancelAnimationFrame(laco);
      laco = 0;
      esconderGiro();
      calar();
      fecharTodas();
    },
    /** a volta a /: as peças da página nova */
    religar: (novas: Omit<PecasDaViagem, "canvas">) => {
      ({ jornada, ponto, rotulo } = novas);
      if (giroCanvas) canvas.after(giroCanvas); // o canvas do giro vai com o da viagem para a página nova
      dormindo = false;
      uVisto = -1; // a página nova: a imagem vai direto à rolagem dela
      assentada = true;
      void q.inteiro.then(() => !desligado && !dormindo && (jornada.dataset.completa = "1")).catch(() => {});
      ouvir();
      void abrirPrimeiro()
        .catch(() => {})
        .then(() => {
          ultimo = "";
          dentro = false;
          medir();
        });
      return true;
    },
    /** a pausa e o movimento reduzido mudaram (o atributo data-parada, da ilha): o próximo quadro decide */
    acordar: () => {
      ultimo = "";
      dentro = false;
      pedir();
    },
    desligar: () => {
      desligado = true;
      cancelAnimationFrame(laco);
      giro?.desligar();
      giroCanvas?.remove();
      giro = null;
      calar();
      largarWorkers();
      diag?.painel?.remove();
      q.ouvintes.delete(aoChegar);
      fecharTodas();
    },
  };
}
