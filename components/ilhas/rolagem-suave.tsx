"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * A rolagem suave do site do Atlas (14/11, a pedido: "a rolagem estilo Lenis, a 60 fps"), com o Lenis 1.3.27 (MIT).
 * Só a roda do mouse e o trackpad ganham a inércia: o toque no celular fica nativo (syncTouch desligado). A cada quadro
 * da tela (requestAnimationFrame), só a posição da rolagem muda, sem layout. Com o movimento reduzido ou o botão de pausa
 * (<html class="ambiente-pausado">, ilhas/controle-do-movimento.tsx), volta a rolagem nativa; ao retomar, volta a suave.
 * As caixas com rolagem própria (o menu, o simulador) continuam rolando por dentro (allowNestedScroll).
 */
export function RolagemSuave() {
  useEffect(() => {
    const raiz = document.documentElement;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const ajustar = () => {
      const deve = !reduzido.matches && !raiz.classList.contains("ambiente-pausado");
      if (deve && !lenis) lenis = new Lenis({ autoRaf: true, lerp: 0.1, allowNestedScroll: true });
      else if (!deve && lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    ajustar();
    reduzido.addEventListener("change", ajustar);
    const observador = new MutationObserver(ajustar);
    observador.observe(raiz, { attributes: true, attributeFilter: ["class"] });
    return () => {
      reduzido.removeEventListener("change", ajustar);
      observador.disconnect();
      lenis?.destroy();
    };
  }, []);

  return null;
}
