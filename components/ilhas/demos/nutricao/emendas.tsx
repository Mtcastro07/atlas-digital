"use client";

import { useEffect } from "react";

import { desenhado, pausado, reduzido, token } from "./ambiente";
import { paraWaapi } from "./cena";
import { emenda23, emenda56 } from "./cenas/emenda";

// E1 (D12): as duas emendas lisas cortadas a 9° (da cena 2 para a 3 e da 5 para a 6). Cada uma abre UMA vez, quando a
// linha do corte (no meio da página) passa de 70% da altura da tela: a faca risca a diagonal (0–250 ms) e a emenda gira
// até ela (150–600 ms). Antes disso, a pose de partida (.fechado: a emenda reta). Se a página abre com a emenda já acima
// da linha, a pose final, sem tocar; sem script, com movimento reduzido e com a pausa, a pose final do CSS. A lógica é a do
// protótipo da N5 (prototipos/momento-capa/), sem mudar. No celular, as mesmas emendas e a mesma partitura (identidade.md,
// "O premium no celular": "E1, mantida"); o y do corte é o da largura, lido do CSS (nutricao.css: na mesa, o da tela da
// mesa; no celular, o meio). (N6, 10.12.2026; N7, 11.12.2026; agente construtor, a pedido do condutor simulado; a
// ratificar pelo condutor real.)

const LINHA = 0.7;

export function EmendasCortadas() {
  useEffect(() => {
    const html = document.documentElement;
    const cortes = Array.from(document.querySelectorAll<HTMLElement>(".corte-emenda"));
    if (!cortes.length) return;
    const estado = new Map<HTMLElement, "fechado" | "aberto">();
    const partituraDo = (c: HTMLElement) => (c.dataset.emenda === "2-3" ? emenda23 : emenda56);
    const meioDo = (c: HTMLElement) =>
      c.getBoundingClientRect().top + parseFloat(token(c, "--acima")) + parseFloat(token(c, "--corte-yc"));
    const cancelar = (c: HTMLElement) => c.getAnimations({ subtree: true }).forEach((a) => a.cancel());

    function fechar(c: HTMLElement) {
      cancelar(c);
      c.classList.add("fechado");
      estado.set(c, "fechado");
    }
    function abrir(c: HTMLElement, tocar = true) {
      cancelar(c);
      estado.set(c, "aberto");
      c.classList.remove("fechado");
      if (!tocar || reduzido() || pausado()) return;
      const animacoes = paraWaapi(partituraDo(c), c, { reduzido: false, marca: token(c, "--cena-curva-marca") });
      Promise.all(animacoes.map((a) => a.finished)).then(
        () => animacoes.forEach((a) => a.cancel()),
        () => {},
      );
    }
    function conferir() {
      for (const c of cortes) if (estado.get(c) === "fechado" && meioDo(c) < innerHeight * LINHA) abrir(c);
    }
    for (const c of cortes) {
      if (!desenhado(c) || reduzido() || pausado() || meioDo(c) < innerHeight * LINHA) abrir(c, false);
      else fechar(c);
    }
    addEventListener("scroll", conferir, { passive: true });
    // A pausa ou o movimento reduzido que chegam depois: tudo na pose final.
    const tudoAberto = () => {
      for (const c of cortes) if (estado.get(c) === "fechado" || c.getAnimations({ subtree: true }).length) abrir(c, false);
    };
    const vigia = new MutationObserver(() => pausado() && tudoAberto());
    vigia.observe(html, { attributes: true, attributeFilter: ["class"] });
    const pedido = matchMedia("(prefers-reduced-motion: reduce)");
    const aoMudar = () => pedido.matches && tudoAberto();
    pedido.addEventListener("change", aoMudar);
    return () => {
      removeEventListener("scroll", conferir);
      vigia.disconnect();
      pedido.removeEventListener("change", aoMudar);
    };
  }, []);
  return null;
}
