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

import { marcarQuadro } from "@/lib/qualidade";

import type { ImagemAberta, PedidoDeImagem } from "./viagem-quadros.worker";

import { alturaDaTela, avancoDe, type CabecaDosQuadros, type Conjunto, conjuntoPara, F1, passagemNoCelular, progresso, type Quadros, quadrosDaViagem, TELAS } from "./viagem-comum";

export type PecasDaViagem = { jornada: HTMLElement; canvas: HTMLCanvasElement; ponto: HTMLElement; rotulo: HTMLElement };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const liso = (t: number) => t * t * (3 - 2 * t);
const lisissimo = (t: number) => t * t * t * (t * (6 * t - 15) + 10);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const ANTES = 120; // na mesa, a dissolução do globo da carta sobre o primeiro quadro, em px de rolagem (carta-viva.tsx)
const PARALELO = 3; // imagens abrindo ao mesmo tempo
/** a memória das imagens abertas de cada vez (4 bytes por pixel): ~24 quadros no celular (780 × 1688), ~16 na mesa
 *  (2304 × 1296); desde a decisão 86, os quadros têm mais pixels */
const MEMORIA: Record<Conjunto, number> = { celular: 128e6, mesa: 192e6 };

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
  let fundo = "";
  // o diagnóstico, só com ?diagnostico no endereço (para medir no aparelho): o tempo de abrir cada imagem, o intervalo
  // entre os quadros e o quanto a imagem à vista fica atrás da rolagem
  const diag = new URLSearchParams(location.search).has("diagnostico")
    ? { abrir: [] as number[], noFio: 0, intervalos: [] as number[], atraso: [] as number[], antes: 0, painel: null as HTMLElement | null }
    : null;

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

  /** os quadros a abrir, do mais urgente ao menos: o de agora, os seguintes no sentido da rolagem, alguns para trás */
  function desejados() {
    const n = cab.quadros.length;
    const c = Math.round(alvo);
    const frente = Math.max(4, maxAbertas() - 6);
    const lista = [0, n - 1];
    for (let d = 0; d <= frente; d++) {
      lista.push(c + direcao * d);
      if (d > 0 && d <= 4) lista.push(c - direcao * d);
    }
    return lista.filter((i) => i >= 0 && i < n);
  }
  /** fecha as abertas mais longe da rolagem até caber na memória; o primeiro e o último ficam */
  function despejar() {
    const n = ultimoQuadro();
    while (abertas.size > maxAbertas() + 2) {
      let pior = -1;
      let longe = -1;
      for (const i of abertas.keys()) {
        if (i === 0 || i === n) continue;
        const d = (i - alvo) * direcao;
        const peso = d < 0 ? -2 * d : d; // para trás pesa o dobro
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
  // as imagens se abrem no worker; sem ele (ou se ele falhar), aqui
  let decodificador: Worker | null = null;
  try {
    decodificador = new Worker(new URL("./viagem-quadros.worker.ts", import.meta.url));
  } catch {
    decodificador = null;
  }
  let pedidos = 0;
  const pendentes = new Map<number, (bm: ImageBitmap | null) => void>();
  if (decodificador) {
    decodificador.onmessage = ({ data }: MessageEvent<ImagemAberta>) => {
      const f = pendentes.get(data.i);
      pendentes.delete(data.i);
      if (diag && data.ms >= 0) diag.abrir.push(data.ms);
      if (f) f(data.bm);
      else data.bm?.close();
    };
    decodificador.onerror = () => {
      decodificador?.terminate();
      decodificador = null;
      for (const f of pendentes.values()) f(null);
      pendentes.clear();
    };
  }
  function abrirImagem(imagem: Blob): Promise<ImageBitmap> {
    const aqui = () => {
      const t0 = performance.now();
      return createImageBitmap(imagem).then((bm) => {
        if (diag) {
          diag.abrir.push(performance.now() - t0);
          diag.noFio++;
        }
        return bm;
      });
    };
    const w = decodificador;
    if (!w) return aqui();
    return new Promise((resolve, rejeitar) => {
      const id = ++pedidos;
      pendentes.set(id, (bm) => (bm ? resolve(bm) : aqui().then(resolve, rejeitar)));
      w.postMessage({ i: id, lote: 0, imagem } satisfies PedidoDeImagem);
    });
  }

  function abrir() {
    if (desligado || dormindo) return;
    for (const i of desejados()) {
      if (abrindo.size >= PARALELO) break;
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
    jornada.style.setProperty("--altura-da-viagem", `${Math.round(Y0 + (TELAS + 1) * vh)}px`);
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

  /** desenha o quadro f no progresso p: a imagem aberta mais perto dele, levada à geometria de f; false sem nenhuma */
  function pintar(f: number, p: number) {
    const n = ultimoQuadro();
    let m = -1;
    let perto = Infinity;
    for (const i of abertas.keys()) {
      const d = Math.abs(i - f);
      if (d < perto) {
        perto = d;
        m = i;
      }
    }
    if (m < 0) return false;
    if (diag) diag.atraso.push(perto);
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
    if (ga && gb && gm && doMesmo(A, B) && doMesmo(A, M)) {
      const r = Math.exp(lerp(Math.log(ga[2]), Math.log(gb[2]), t));
      const km = r / gm[2];
      if (km > 0.5 && km < 2) {
        C = [lerp(ga[0], gb[0], t), lerp(ga[1], gb[1], t)];
        P = gm;
        k = km;
      }
    }
    const [s, tx, ty] = transformar(p);
    // o marinho do fundo entra aos poucos até F1, como o do motor 3D (antes, o fundo da capa, o do palco, aparece)
    const f0 = `rgb(15 42 71 / ${(p < F1 ? liso(seg(p, 0.04, F1)) : 1).toFixed(3)})`;
    if (f0 !== fundo) canvas.style.backgroundColor = fundo = f0;
    ctx!.setTransform(1, 0, 0, 1, 0, 0);
    ctx!.clearRect(0, 0, canvas.width, canvas.height);
    const e = ((s * k) / cab.densidade) * dens; // px da imagem para px do canvas
    ctx!.setTransform(e, 0, 0, e, dens * (tx + s * (C[0] - P[0] * k)), dens * (ty + s * (C[1] - P[1] * k)));
    ctx!.drawImage(abertas.get(m)!, 0, 0);
    sobrepor(f, p);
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
    // na pausa e com movimento reduzido, o balcão parado (o último quadro): a capa volta a ter o fundo e sobe sobre ele
    if (jornada.dataset.parada !== undefined) {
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
    // antes da passagem (o motor da carta ainda desenha o globo), nada se desenha; na mesa, nos 120 px antes dela, o
    // primeiro quadro já fica embaixo do globo da carta, que se apaga por cima dele
    if (y < Y0 - (mesa.matches ? ANTES : 0)) {
      if (dentro) {
        dentro = false;
        canvas.style.visibility = "hidden";
        chegada = 0;
        voar(y);
      }
      // no celular, do primeiro gesto à passagem, o ponto e "Niterói" são estes, presos ao globo parado (o da capa rola com
      // a página e sai): sem o corte do ponto na passagem (a decisão 85)
      if (!mesa.matches && y > 4) sobrepor(0, 0);
      else ponto.style.opacity = rotulo.style.opacity = "0";
      ultimo = "";
      alvo = 0;
      abrir(); // os primeiros quadros abertos de antemão
      return;
    }
    const u = Math.max(0, (y - Y0) / vh);
    const p = progresso(u);
    const f = indice(avancoDe(u));
    if (f !== alvo) direcao = f > alvo ? 1 : -1;
    alvo = f;
    abrir();
    const chave = f.toFixed(4); // uma imagem que abre zera a chave (abrir)
    if (chave !== ultimo || !dentro) {
      if (pintar(f, p)) {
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
  };
  const calar = () => {
    cancelAnimationFrame(pedido);
    pedido = 0;
    window.clearTimeout(espera);
    window.removeEventListener("scroll", pedir);
    window.removeEventListener("resize", aoMudar);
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
  const fecharTodas = () => {
    for (const bm of abertas.values()) bm.close();
    abertas.clear();
  };
  ouvir();
  iniciado = true;
  medir();
  if (diag) {
    const painel = document.createElement("div");
    painel.style.cssText =
      "position:fixed;left:8px;bottom:8px;z-index:99;padding:6px 8px;border-radius:8px;background:rgb(0 0 0/.75);color:#fff;font:11px/1.4 ui-monospace,monospace;white-space:pre;pointer-events:none";
    document.body.append(painel);
    diag.painel = painel;
    const media = (v: number[]) => (v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0);
    const p95 = (v: number[]) => (v.length ? [...v].sort((a, b) => a - b)[Math.floor(0.95 * (v.length - 1))] : 0);
    const relogio = window.setInterval(() => {
      if (desligado) return window.clearInterval(relogio);
      const iv = diag.intervalos.slice(-120);
      const ab = diag.abrir.slice(-60);
      const at = diag.atraso.slice(-120);
      painel.textContent = [
        `quadro ${alvo.toFixed(1)} de ${ultimoQuadro()} · ${conjunto}`,
        `intervalo ${media(iv).toFixed(1)} ms · p95 ${p95(iv).toFixed(1)}`,
        `abrir ${media(ab).toFixed(1)} ms · p95 ${p95(ab).toFixed(1)} · ${decodificador ? "worker" : "fio"}${diag.noFio ? ` (${diag.noFio} no fio)` : ""}`,
        `atrás ${media(at).toFixed(2)} · p95 ${p95(at).toFixed(1)} quadros`,
        `abertas ${abertas.size} · chegadas ${q.imagens.filter(Boolean).length}/${cab.quadros.length}`,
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
      calar();
      fecharTodas();
    },
    /** a volta a /: as peças da página nova */
    religar: (novas: Omit<PecasDaViagem, "canvas">) => {
      ({ jornada, ponto, rotulo } = novas);
      dormindo = false;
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
      calar();
      decodificador?.terminate();
      diag?.painel?.remove();
      q.ouvintes.delete(aoChegar);
      fecharTodas();
    },
  };
}
