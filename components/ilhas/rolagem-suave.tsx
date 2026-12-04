"use client";

import Lenis from "lenis";
import { useEffect } from "react";

import { marcarQuadro } from "@/lib/qualidade";

/**
 * A rolagem suave do site do Atlas (14/11, a pedido: "a rolagem estilo Lenis, a 60 fps"), com o Lenis 1.3.27 (MIT).
 * Só a roda do mouse e o trackpad ganham a inércia: o toque no celular fica nativo (syncTouch desligado). A cada quadro
 * da tela (requestAnimationFrame), só a posição da rolagem muda, sem layout. Com o movimento reduzido ou o botão de pausa
 * (<html class="ambiente-pausado">, ilhas/controle-do-movimento.tsx), volta a rolagem nativa; ao retomar, volta a suave.
 * As caixas com rolagem própria (o menu, o simulador) continuam rolando por dentro (allowNestedScroll).
 * Nas demos (decisoes.md, item 32; a parte AJ): `demos` liga só com o ponteiro fino (no toque, nem a instância) e com as
 * âncoras conduzidas pelo Lenis (anchors: true; as demos não têm a ilha das âncoras do Atlas). Sem `demos`, o Atlas como era,
 * salvo o corte da inércia abaixo, que vale também para ele desde a parte AN (decisoes.md, item 35).
 * Desde a parte AX (26.11.2026), também no Atlas só com o ponteiro fino: no toque a rolagem já era nativa, e a instância
 * só custava — a cada evento de rolagem ela forçava um recálculo de estilo (medido: ~250 ms por arremesso a 4×, e a
 * rolagem de `/` no celular caía para 93% dos quadros em dia).
 */
/**
 * A instância viva (ou null): quem muda a altura da página acima da tela desloca a rolagem dela junto (ilhas/viagem.tsx).
 * `firme`: se o gesto que começa nesse alvo é da viagem viva (o motor dela a põe: ilhas/viagem-quadros.ts). Lá, desde a
 * decisão 91 (03.12.2026: "faça com que a rolagem pare quando o scroll para"), a roda assenta em ~0,1 s (FIRME) e não em
 * ~0,8 s (SUAVE): a viagem para com a roda. A inércia do próprio trackpad é do macOS e chega como roda; não se distingue.
 * Desde a decisão 106 (03.12.2026: "deixe um pouco mais fluido"), FIRME de 0,5 para 0,25: um dente assenta em ~0,35 s e
 * não em ~0,17 s, e os dentes de uma roda girada devagar se emendam num movimento só, sem o anda-e-para de cada dente.
 */
export const rolagem: { lenis: Lenis | null; firme: ((alvo: EventTarget | null) => boolean) | null } = { lenis: null, firme: null };
const SUAVE = 0.1;
const FIRME = 0.25;

export function RolagemSuave({ demos = false }: { demos?: boolean }) {
  useEffect(() => {
    const raiz = document.documentElement;
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fino = window.matchMedia("(pointer: fine)");
    let lenis: Lenis | null = null;

    const ajustar = () => {
      const deve =
        !reduzido.matches && !raiz.classList.contains("ambiente-pausado") && !raiz.classList.contains("movimento-reduzido") && fino.matches;
      if (deve && !lenis) {
        const l = new Lenis({
          autoRaf: true,
          lerp: SUAVE,
          allowNestedScroll: true,
          anchors: demos,
          // o amortecimento de cada gesto, pelo lugar dele (o Lenis lê o lerp das opções a cada evento da roda)
          virtualScroll: ({ event }) => {
            l.options.lerp = rolagem.firme?.(event.target) ? FIRME : SUAVE;
            return true;
          },
        });
        lenis = l;
        // no Atlas, os quadros da rolagem suave entram no monitor da qualidade (lib/qualidade.ts; a parte BA)
        if (!demos) lenis.on("scroll", marcarQuadro);
      }
      else if (!deve && lenis) {
        lenis.destroy();
        lenis = null;
      }
      if (!demos) rolagem.lenis = lenis;
    };

    // O teclado e a barra de rolagem cortam a inércia (a issue 107 do Lenis: durante ela, a rolagem nativa era
    // desfeita no quadro seguinte); o Tab, as setas, o PgDn, o espaço e a barra seguem nativos a partir dali.
    const cortarInercia = (e: Event) => {
      if (e.type === "keydown" || (e as PointerEvent).clientX >= raiz.clientWidth) lenis?.scrollTo(lenis.actualScroll, { immediate: true, force: true });
    };
    addEventListener("keydown", cortarInercia, true);
    addEventListener("pointerdown", cortarInercia, true);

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
      if (!demos) rolagem.lenis = null;
    };
  }, [demos]);

  return null;
}
