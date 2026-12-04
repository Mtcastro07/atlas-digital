"use client";

// A ilha da viagem do globo ao balcão (o item 32; a parte AS, 26.11.2026; decisões 36 e 37). Não desenha nada: acha as
// peças da seção (secoes/viagem.tsx), baixa o motor (ilhas/viagem-motor.ts, com o three.js) depois do load, no ocioso
// (a cena da primeira tela: producao/esteira/09-movimento.md, seção 7, condição 2), e só então troca a reserva (o balcão
// parado, no HTML) pela viagem, com a página no alto (nada que já esteja à vista muda de lugar). Sem WebGL, com a economia
// de dados, na perda do contexto, com movimento reduzido ou na pausa, fica a reserva.
// A decisão 47 (item 2, 27.11.2026): o three.js e a montagem saem da chegada a /. A viagem parte do alto (ela envolve a
// capa), então "perto dela" é o primeiro gesto de rolagem, ou, para quem lê a capa, a chegada já assentada (CALMA ms sem
// tarefa longa, e o ocioso). Quem rola antes de ela ficar pronta desce pela reserva (o balcão parado), e a viagem entra no
// meio da descida, assim que fica pronta (a parte BI; `entrar`, abaixo).
// Desde a decisão 83 (01.12.2026), o motor é o dos quadros gravados (ilhas/viagem-quadros.ts, um canvas 2D, sem WebGL),
// e os quadros começam a descer no load. O motor 3D (ilhas/viagem-motor.ts, com o three.js) só entra com ?gravar=<densidade>
// no endereço, para a ferramenta que grava os quadros (ferramentas/viagem/gravar-quadros.mjs).

import { useEffect } from "react";

import { EVENTO_DO_MOVIMENTO, menosMovimento } from "@/lib/menos-movimento";
import { quandoOcioso } from "@/lib/ocioso";

import { rolagem } from "./rolagem-suave";
import { conjuntoPara, dadosDaViagem, quadrosDaViagem, ROLAGEM, viagemProvisoria } from "./viagem-comum";

// A gravação dos quadros (a decisão 83): a densidade pedida no endereço, ou null no site.
const densidadeDaGravacao = () => {
  const g = Number(new URLSearchParams(location.search).get("gravar"));
  return g > 0 ? g : null;
};
// O protótipo da viagem leve ao vivo (a decisão 104): só com ?leve no endereço, para a medida; o site não liga a chave.
const leveAoVivo = () => new URLSearchParams(location.search).has("leve") && densidadeDaGravacao() === null;
/** o motor 3D: na gravação ou no protótipo leve */
const comMotor3d = () => densidadeDaGravacao() !== null || leveAoVivo();
// O teste do WebGL 2 uma vez por visita (a parte BE), só para a gravação: cada contexto de teste custava de 17 a 120 ms a
// 4× a cada volta a /, e os contextos esquecidos contam no limite do navegador até o coletor passar. No site, os quadros
// pedem só o canvas 2D, o createImageBitmap e a leitura aos poucos (o AVIF, o motor confere abrindo o primeiro quadro).
let temWebgl2: boolean | null = null;
function podeDesenhar() {
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return false;
  if (typeof createImageBitmap === "undefined" || typeof ReadableStream === "undefined") return false;
  if (!comMotor3d()) return true;
  if (typeof DecompressionStream === "undefined") return false;
  if (temWebgl2 === null) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      temWebgl2 = !!gl;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      temWebgl2 = false;
    }
  }
  return temWebgl2;
}

type Motor = { acordar: () => void; desligar: () => void; dormir: () => void; religar: (p: { jornada: HTMLElement; ponto: HTMLElement; rotulo: HTMLElement }, aoPerder: () => void) => boolean };
// O motor que dormiu na saída de / (a parte BE): a cena montada e o canvas dele, que a volta recoloca no lugar do canvas novo.
let guardado: { motor: Motor; canvas: HTMLCanvasElement } | null = null;
const CALMA = 300; // ms sem tarefa longa: a chegada a / assentou (a 4×, em ~0,6 s; a parte BG)
const PERTO = 1000; // sem o observador das tarefas longas (o Safari), um prazo fixo depois da carga ou da chegada
const GESTOS = ["wheel", "touchstart", "keydown", "scroll"] as const;

/** Chama `pronto` quando o fio principal passa CALMA ms sem tarefa longa (ou PERTO ms, sem o observador); devolve o cancelar. */
function assentar(pronto: () => void) {
  let ultima = performance.now();
  let prazo = 0;
  const po = PerformanceObserver.supportedEntryTypes?.includes("longtask")
    ? new PerformanceObserver((l) => l.getEntries().forEach((e) => (ultima = Math.max(ultima, e.startTime + e.duration))))
    : null;
  po?.observe({ type: "longtask" });
  const ver = () => {
    const falta = CALMA - (performance.now() - ultima);
    if (po && falta > 0) prazo = window.setTimeout(ver, falta);
    else {
      po?.disconnect();
      pronto();
    }
  };
  prazo = window.setTimeout(ver, po ? CALMA : PERTO);
  return () => {
    po?.disconnect();
    window.clearTimeout(prazo);
  };
}

export function IlhaDaViagem() {
  useEffect(() => {
    const html = document.documentElement;
    const jornada = document.querySelector<HTMLElement>("[data-carta-cena='viagem']");
    let canvas = jornada?.querySelector<HTMLCanvasElement>("[data-viagem='canvas']");
    const ponto = jornada?.querySelector<HTMLElement>("[data-viagem='ponto']");
    const rotulo = jornada?.querySelector<HTMLElement>("[data-viagem='rotulo']");
    if (!jornada || !canvas || !ponto || !rotulo) return;

    const parado = () => menosMovimento() || html.classList.contains("ambiente-pausado");
    // A viagem provisória (01.12.2026, decisão 74; viagem-comum.ts): o script do HTML já pôs a seção no desenho da viagem,
    // antes da primeira pintura, para a reserva não aparecer enquanto o motor carrega; na volta a / pela navegação do
    // cliente, quem a põe é a ilha. Sem WebGL 2 (o teste de verdade, aqui), ou se o motor falhar, a seção recua à reserva.
    const recuar = () => {
      delete jornada.dataset.viva;
      delete jornada.dataset.pronta;
      jornada.style.removeProperty("--altura-da-viagem");
      jornada.style.removeProperty("--altura-da-capa");
    };
    if (!podeDesenhar()) return void recuar();
    if (jornada.dataset.viva !== "1" && !parado()) viagemProvisoria(jornada, ROLAGEM);
    let pronta = false;
    // o motor desenhando: o motor da carta solta o globo da capa (carta-viva.tsx), e um evento de rolagem acorda os dois
    // laços para o quadro de agora, sem esperar o próximo gesto
    const marcarPronta = () => {
      pronta = true;
      jornada.dataset.pronta = "1";
      window.dispatchEvent(new Event("scroll"));
    };
    const sinal = new AbortController();
    let motor: Motor | null = null;
    let carregando = false;
    let perdida = false;

    // A viagem entra assim que fica pronta, no ponto da rolagem em que o visitante está (a parte BI, 27.11.2026; o desenho
    // da decisão 38): a reserva e a viagem têm alturas diferentes, e a rolagem se desloca junto, para nada à vista pular.
    // Quem ainda vê a capa fica preso a ela (a viagem segue do globo); quem já tem o balcão cobrindo a tela, ou passou dele,
    // fica preso ao fim da jornada (o último quadro da viagem é o balcão, no mesmo lugar). A página cresce: o motor da carta
    // mede de novo (ResizeObserver). Já à vista, a pausa e o movimento reduzido não a tiram: ela para no balcão (data-parada).
    const entrar = () => {
      // na viagem provisória, o desenho já é o dela: nada muda de lugar, e a rolagem não salta
      if (jornada.dataset.viva === "1") return void marcarPronta();
      const capa = jornada.querySelector("[data-carta-cena='capa']") ?? jornada;
      const noFim = (jornada.querySelector(":scope > picture")?.getBoundingClientRect().top ?? 1) <= 0; // a reserva (a capa tem outra)
      const ancora = () => (noFim ? jornada.getBoundingClientRect().bottom : capa.getBoundingClientRect().top);
      const antes = ancora();
      html.style.overflowAnchor = "none"; // a ancoragem do navegador moveria a rolagem por conta própria: o deslocamento é este
      jornada.dataset.viva = "1";
      marcarPronta();
      const d = Math.round(ancora() - antes);
      // a ancoragem age no leiaute do quadro, depois do requestAnimationFrame: só volta no quadro seguinte ao da troca
      requestAnimationFrame(() => requestAnimationFrame(() => html.style.removeProperty("overflow-anchor")));
      if (!d) return;
      const l = rolagem.lenis;
      if (!l) return void window.scrollBy({ top: d, behavior: "instant" }); // o scroll-behavior suave do CSS faria a troca andar à vista
      // o Lenis refaria a posição no quadro seguinte (a animação dele tem estado próprio): salta com ele e retoma o que
      // faltava da inércia
      const resta = l.targetScroll - l.animatedScroll;
      l.resize();
      l.scrollTo(l.animatedScroll + d, { immediate: true, force: true });
      if (Math.abs(resta) > 1) l.scrollTo(l.animatedScroll + resta, { force: true });
    };
    const aplicar = () => {
      if (perdida) return;
      if (parado()) jornada.dataset.parada = "";
      else delete jornada.dataset.parada;
      motor?.acordar();
      if (pronta) return;
      // parado antes de a viagem entrar: com o motor pronto, ela entra e para no balcão; sem ele, a reserva (o balcão parado)
      if (parado()) {
        if (jornada.dataset.viva === "1") {
          if (motor) marcarPronta();
          else recuar();
        }
        return;
      }
      if (!motor) carregar();
      else entrar();
    };
    const aoPerder = () => {
      perdida = true;
      pronta = false;
      recuar();
      motor?.desligar();
    };
    const carregar = () => {
      if (carregando || parado()) return;
      carregando = true;
      // de volta a /: o motor que dormiu, com o canvas dele no lugar do novo (o React só remove a página inteira, não o canvas)
      const volta = guardado;
      guardado = null;
      if (volta) {
        canvas!.replaceWith(volta.canvas);
        if (volta.motor.religar({ jornada, ponto, rotulo }, aoPerder)) {
          canvas = volta.canvas;
          motor = volta.motor;
          aplicar();
          return;
        }
        volta.canvas.replaceWith(canvas!);
        volta.motor.desligar();
      }
      const alvo = canvas!;
      const gravar = densidadeDaGravacao();
      // o motor 3D só na gravação, sem o prefetch: o three.js não desce para o visitante
      const iniciar: Promise<Motor> =
        gravar !== null || leveAoVivo()
          ? import("./viagem-motor").then(({ iniciarViagem }) => iniciarViagem({ jornada, canvas: alvo, ponto, rotulo }, sinal.signal, aoPerder, gravar !== null ? { gravar } : {}))
          : import(/* webpackPrefetch: true */ "./viagem-quadros").then(({ iniciarQuadros }) => iniciarQuadros({ jornada, canvas: alvo, ponto, rotulo }, sinal.signal));
      iniciar
        .then((m) => {
          motor = m;
          aplicar();
        })
        .catch(() => {
          carregando = false; // sem a viagem, fica a reserva
          if (!pronta && !sinal.signal.aborted) recuar();
        });
    };

    let cancelar: (() => void) | undefined;
    let calmo: (() => void) | undefined;
    const tirarGestos = () => GESTOS.forEach((g) => window.removeEventListener(g, perto));
    const perto = () => {
      tirarGestos();
      calmo?.();
      cancelar?.();
      cancelar = undefined;
      aplicar();
    };
    const aoCarregar = () => {
      // os quadros (os dados do motor 3D, na gravação) começam a descer já no load: o motor os pega a caminho (viagem-comum.ts)
      if (jornada.dataset.viva === "1" && !guardado) {
        if (comMotor3d()) dadosDaViagem();
        else quadrosDaViagem(conjuntoPara(window.innerWidth, window.innerHeight));
      }
      // na gravação, o motor entra já, sem esperar gesto nem calma
      if (densidadeDaGravacao() !== null) return void aplicar();
      // De volta a /, o motor guardado não monta nada (a parte BE): entra no primeiro gesto ou no ocioso, o que vier antes
      // (a decisão 96, 03.12.2026). Só no ocioso (no Safari, sem o requestIdleCallback, um atraso fixo de 2,5 s), quem
      // voltava e já rolava descia sem a viagem: o celular não acendia no balcão e aparecia depois, no meio do voo.
      if (guardado) {
        GESTOS.forEach((g) => window.addEventListener(g, perto, { passive: true }));
        cancelar = quandoOcioso(perto);
        return;
      }
      GESTOS.forEach((g) => window.addEventListener(g, perto, { passive: true }));
      calmo = assentar(() => (cancelar = quandoOcioso(perto)));
    };
    if (document.readyState === "complete") aoCarregar();
    else window.addEventListener("load", aoCarregar, { once: true });
    // a pausa e a chave "Reduzir movimento" (a classe do <html>) e a preferência do sistema
    let eraParado = parado();
    const observador = new MutationObserver(() => {
      if (parado() !== eraParado) {
        eraParado = parado();
        aplicar();
      }
    });
    observador.observe(html, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener(EVENTO_DO_MOVIMENTO, aplicar);
    const sistema = window.matchMedia("(prefers-reduced-motion: reduce)");
    sistema.addEventListener("change", aplicar);

    return () => {
      sinal.abort();
      cancelar?.();
      calmo?.();
      tirarGestos();
      window.removeEventListener("load", aoCarregar);
      observador.disconnect();
      window.removeEventListener(EVENTO_DO_MOVIMENTO, aplicar);
      sistema.removeEventListener("change", aplicar);
      delete jornada.dataset.viva;
      delete jornada.dataset.parada;
      delete jornada.dataset.pronta;
      if (motor && !perdida && canvas) {
        motor.dormir();
        guardado?.motor.desligar();
        guardado = { motor, canvas };
      } else motor?.desligar();
    };
  }, []);
  return null;
}
