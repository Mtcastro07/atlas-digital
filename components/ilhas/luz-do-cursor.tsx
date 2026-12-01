"use client";

import { useMenosMovimento } from "@/lib/menos-movimento";
import { quandoOcioso } from "@/lib/ocioso";
import { useEffect } from "react";

/**
 * Efeitos que seguem o ponteiro, num único ouvinte delegado e um quadro
 * por movimento:
 * - luz do cursor: nos blocos com .vd-luz, o orbe de bronze (.vd-orbe)
 *   vai até o ponteiro, só por transform. Adaptado do Magic Card do Magic
 *   UI (modo orb), sem dependência. Saiu em 03/10 pela regra 3 das
 *   Diretrizes de Design Premium e voltou no mesmo dia, a pedido do
 *   usuário: é parte da identidade do site;
 * - botão magnético: o que tem [data-magnetico] puxa até 7 px em direção
 *   ao ponteiro, pela propriedade translate, e volta com mola ao sair;
 * - o traço do vínculo (os hovers refinados, app/movimento.css; desde
 *   22.11.2026): a origem dele só troca com o traço inteiro ou apagado, no
 *   fim da transição, nunca no meio. Inteiro, recolhe para a direita;
 *   interrompido, volta pelo caminho por onde veio.
 * Só com ponteiro fino e sem movimento reduzido. No toque, o equivalente
 * (09-movimento.md, seção 11; desde 14/10): a aresta e o orbe acendem no
 * ponto tocado e se apagam 400 ms depois; na ação principal, a faixa de
 * luz do hover passa uma vez; o botão não anda. Acende ao soltar o dedo: o
 * toque que vira rolagem cancela o ponteiro e não acende nada. Com
 * movimento reduzido, nada. Não desenha nada.
 * Liga quando o navegador fica ocioso (`quandoOcioso`, como as outras ilhas só de ponteiro: vidro líquido, menu do celular,
 * mapa e viagem; desde 01.12.2026), e não na hidratação: nenhum destes efeitos é preciso para a primeira pintura nem antes
 * do primeiro movimento do ponteiro (15-desempenho.md, seção 5.14), e o ouvinte deixa de pesar no TBT.
 */
export function LuzDoCursor() {
  const menos = useMenosMovimento();
  useEffect(() => {
    if (menos) return;
    let desligar: (() => void) | undefined;
    const cancelarOcioso = quandoOcioso(() => {
      desligar = ligar();
    });
    return () => {
      cancelarOcioso();
      desligar?.();
    };
  }, [menos]);

  return null;
}

/** Instala os ouvintes (no toque ou no ponteiro fino) e devolve quem os tira. */
function ligar(): () => void {
  const ponteiroFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!ponteiroFino) {
    let aceso: HTMLElement | null = null;
    let tempo = 0;
    const apagar = () => {
      aceso?.removeAttribute("data-tocado");
      aceso = null;
    };
    const tocar = (evento: PointerEvent) => {
      window.clearTimeout(tempo);
      apagar();
      const alvo = evento.target as Element | null;
      // A ação principal: a faixa de luz do hover (.vd-brilho) atravessa a pílula uma vez, ao soltar o dedo.
      const acao = alvo?.closest?.<HTMLElement>(".vd-brilho");
      if (acao) {
        acao.removeAttribute("data-brilha");
        void acao.offsetWidth; // recomeça a passagem, se o toque anterior ainda a fazia
        acao.setAttribute("data-brilha", "");
        window.setTimeout(() => acao.removeAttribute("data-brilha"), 800);
      }
      const bloco = alvo?.closest?.<HTMLElement>(".vd-luz");
      const orbe = bloco?.querySelector<HTMLElement>(":scope > .vd-orbe");
      if (!bloco || !orbe) return;
      const caixa = bloco.getBoundingClientRect();
      // O orbe salta ao ponto tocado (sem os 220 ms do transform, que o faziam voar do toque anterior) e só se acende.
      orbe.style.transitionDuration = "500ms, 0s";
      orbe.style.transform = `translate3d(${evento.clientX - caixa.left}px, ${evento.clientY - caixa.top}px, 0)`;
      bloco.setAttribute("data-tocado", "");
      aceso = bloco;
      tempo = window.setTimeout(apagar, 400);
    };
    document.addEventListener("pointerup", tocar, { passive: true });
    return () => {
      document.removeEventListener("pointerup", tocar);
      window.clearTimeout(tempo);
      apagar();
    };
  }

  const raiz = document.documentElement;
  raiz.classList.add("luz-pronta");
  let quadro = 0;
  let ultimo: PointerEvent | null = null;
  let magnetico: HTMLElement | null = null;

  const soltar = () => {
    if (magnetico) magnetico.style.translate = "";
    magnetico = null;
  };

  const mover = () => {
    quadro = 0;
    if (!ultimo) return;
    const alvo = ultimo.target as Element | null;

    const bloco = alvo?.closest?.(".vd-luz");
    const orbe = bloco?.querySelector<HTMLElement>(":scope > .vd-orbe");
    if (bloco && orbe) {
      const caixa = bloco.getBoundingClientRect();
      orbe.style.transform = `translate3d(${ultimo.clientX - caixa.left}px, ${ultimo.clientY - caixa.top}px, 0)`;
    }

    const botao = alvo?.closest?.<HTMLElement>("[data-magnetico]") ?? null;
    if (botao !== magnetico) soltar();
    if (botao) {
      // A caixa medida já vem deslocada pelo próprio ímã (e pela mola, no
      // meio do caminho): sem descontar esse deslocamento, cada movimento do
      // ponteiro mudava o alvo conforme o botão já tinha andado, e o botão
      // tremia (corrigido em 01/10). Desconta-se o translate real do momento.
      const [dx = 0, dy = 0] = getComputedStyle(botao).translate.split(" ").map((v) => parseFloat(v) || 0);
      const caixa = botao.getBoundingClientRect();
      const x = ((ultimo.clientX - (caixa.left - dx)) / caixa.width - 0.5) * 14;
      const y = ((ultimo.clientY - (caixa.top - dy)) / caixa.height - 0.5) * 10;
      botao.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      magnetico = botao;
    }
  };
  const aoMover = (evento: PointerEvent) => {
    ultimo = evento;
    if (!quadro) quadro = requestAnimationFrame(mover);
  };

  const aoFimDoTraco = (evento: TransitionEvent) => {
    const texto = evento.target as Element;
    if (evento.pseudoElement !== "::after" || evento.propertyName !== "transform" || !texto.classList?.contains("hv-tx")) return;
    const vinculo = texto.closest(".hv-vinc");
    vinculo?.toggleAttribute("data-cheio", vinculo.matches(":hover"));
  };

  document.addEventListener("pointermove", aoMover, { passive: true });
  document.addEventListener("transitionend", aoFimDoTraco);
  raiz.addEventListener("pointerleave", soltar);
  return () => {
    document.removeEventListener("pointermove", aoMover);
    document.removeEventListener("transitionend", aoFimDoTraco);
    for (const v of document.querySelectorAll(".hv-vinc[data-cheio]")) v.removeAttribute("data-cheio");
    raiz.removeEventListener("pointerleave", soltar);
    cancelAnimationFrame(quadro);
    soltar();
    raiz.classList.remove("luz-pronta");
  };
}
