"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/**
 * A rolagem suave do site do Atlas (14/11, a pedido: "a rolagem estilo Lenis, a 60 fps"), com o Lenis 1.3.27 (MIT).
 * Só a roda do mouse e o trackpad ganham a inércia: o toque no celular fica nativo (syncTouch desligado). A cada quadro
 * da tela (requestAnimationFrame), só a posição da rolagem muda, sem layout. Com o movimento reduzido ou o botão de pausa
 * (<html class="ambiente-pausado">, ilhas/controle-do-movimento.tsx), volta a rolagem nativa; ao retomar, volta a suave.
 * As caixas com rolagem própria (o menu, o simulador) continuam rolando por dentro (allowNestedScroll).
 * Nas demos (decisoes.md, item 32; a parte AJ): `demos` liga só com o ponteiro fino (no toque, nem a instância) e com as
 * âncoras conduzidas pelo Lenis (anchors: true; as demos não têm a ilha das âncoras do Atlas). Sem `demos`, o Atlas como era.
 */
export function RolagemSuave({ demos = false }: { demos?: boolean }) {
  useEffect(() => {
    const raiz = document.documentElement;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fino = window.matchMedia("(pointer: fine)");
    let lenis: Lenis | null = null;

    const ajustar = () => {
      const deve =
        !reduzido.matches && !raiz.classList.contains("ambiente-pausado") && !raiz.classList.contains("movimento-reduzido") && (!demos || fino.matches);
      if (deve && !lenis) lenis = new Lenis({ autoRaf: true, lerp: 0.1, allowNestedScroll: true, anchors: demos });
      else if (!deve && lenis) {
        lenis.destroy();
        lenis = null;
      }
    };

    // Nas demos, o teclado e a barra de rolagem cortam a inércia (a issue 107 do Lenis: durante ela, a rolagem nativa era
    // desfeita no quadro seguinte); o Tab, as setas, o PgDn, o espaço e a barra seguem nativos a partir dali.
    const cortarInercia = (e: Event) => {
      if (e.type === "keydown" || (e as PointerEvent).clientX >= raiz.clientWidth) lenis?.scrollTo(lenis.actualScroll, { immediate: true, force: true });
    };
    if (demos) {
      addEventListener("keydown", cortarInercia, true);
      addEventListener("pointerdown", cortarInercia, true);
    }

    ajustar();
    reduzido.addEventListener("change", ajustar);
    fino.addEventListener("change", ajustar);
    const observador = new MutationObserver(ajustar);
    observador.observe(raiz, { attributes: true, attributeFilter: ["class"] });
    return () => {
      reduzido.removeEventListener("change", ajustar);
      fino.removeEventListener("change", ajustar);
      removeEventListener("keydown", cortarInercia, true);
      removeEventListener("pointerdown", cortarInercia, true);
      observador.disconnect();
      lenis?.destroy();
    };
  }, [demos]);

  return null;
}
