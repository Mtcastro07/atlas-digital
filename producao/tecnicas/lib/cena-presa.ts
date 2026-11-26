// tecnicas/lib/cena-presa.ts — a cena presa e a coreografia ligada à rolagem pelo GSAP (producao/esteira/09-movimento.md,
// seções 15.1 e 15.2; producao/tecnicas/README.md). Desde 10.11.2026. Pede o `gsap` e o `@gsap/react` da lista aprovada
// (13-tecnologia-e-estrutura.md, seção 10.0), instalados no site; o aviso de licença do GSAP fica no código e na página de
// créditos. Vai para lib/cena-presa.ts do site; usa-se de dentro de uma ilha ("use client").
//
// O que faz:
// - monta a cena só em CONDICOES.animar: com movimento normal e com a tela de 640 px de altura ou mais; em CONDICOES.soltar
//   (o movimento reduzido, a tela baixa e o zoom de 200%, que baixa a altura útil), nada se prende, e as partes ficam
//   empilhadas, no estado final do CSS (seção 15.2, itens 4 e 5; WCAG 1.4.10);
// - ouve o "Reduzir movimento" da ilha de pausa da base (aoMudarOMovimento): ligado, a cena se desfaz (mm.revert) e se solta;
// - desfaz tudo na desmontagem (o useGSAP do @gsap/react, em useCenaPresa).
//
// Como se usa, numa ilha:
//   const ref = useRef<HTMLElement>(null);
//   useCenaPresa(ref, ({ elemento, gsap }) => {
//     gsap.timeline({ scrollTrigger: { trigger: elemento, start: "top top", end: "+=200%", pin: true, scrub: true } })
//       .from(elemento.querySelectorAll("[data-passo]"), { autoAlpha: 0, y: 24, stagger: 0.2 });
//   });
// O conteúdo está no documento e legível sem a animação (o título e o lide nunca partem de opacidade 0: seção 5, item 11).
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { aoMudarOMovimento } from "@/components/ilhas/controle-do-movimento";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** As condições do gsap.matchMedia(): a cena só se monta em `animar`. */
export const CONDICOES = {
  animar: "(prefers-reduced-motion: no-preference) and (min-height: 640px)",
  soltar: "(prefers-reduced-motion: reduce), (max-height: 639.98px)",
} as const;

export type MontarCena = (ctx: { elemento: HTMLElement; gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger }) => void | (() => void);

/** Monta a cena nas condições, e a desfaz no reduzido do controle; devolve a função que desfaz tudo. */
export function criarCenaPresa(elemento: HTMLElement, montar: MontarCena) {
  let mm: gsap.MatchMedia | null = null;
  const desfazer = () => {
    mm?.revert();
    mm = null;
  };
  const pararDeOuvir = aoMudarOMovimento((menos) => {
    desfazer();
    if (menos) return;
    mm = gsap.matchMedia();
    mm.add(CONDICOES, (contexto) => {
      if (!contexto.conditions?.animar) return;
      return montar({ elemento, gsap, ScrollTrigger });
    });
  });
  return () => {
    pararDeOuvir();
    desfazer();
  };
}

/** O gancho da ilha: monta a cena no elemento da referência e desfaz na desmontagem. */
export function useCenaPresa(ref: RefObject<HTMLElement | null>, montar: MontarCena) {
  useGSAP(
    () => {
      if (!ref.current) return;
      return criarCenaPresa(ref.current, montar);
    },
    { scope: ref },
  );
}
