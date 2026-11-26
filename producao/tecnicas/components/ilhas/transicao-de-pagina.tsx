"use client";
// tecnicas/components/ilhas/transicao-de-pagina.tsx — a cortina que cobre a troca de página (producao/esteira/09-movimento.md,
// seção 15.4, "A transição com saída"; producao/tecnicas/README.md). Desde 10.11.2026. Pede o `next-transition-router`
// 0.2.11 (MIT, de Ismael Martínez; beta, parado desde 06.2025), na lista aprovada como candidato (13-tecnologia-e-
// estrutura.md, seção 10.0): a compatibilidade com o Next 16.4 e o React 19.2 se confere no protocolo de risco antes do
// primeiro uso, e a porta da navegação com a cortina é decisão dos sócios (pendente: estudos/2026-11-10-limitantes-de-
// design/correcoes/espera.md); até lá, vale a régua dos quadros na navegação, como para a entrada por CSS.
//
// No app/layout.tsx, por fora do template.tsx e da caixa da entrada: <TransicaoDePagina>{…o corpo…}</TransicaoDePagina>,
// com o cabeçalho acima da cortina (z-index maior que o dela, 40), parado.
// 1. A cortina mora no layout: fixa, de tela cheia, na cor da marca, em transform (fora da tela), sem receber clique nem foco.
// 2. A saída cobre a tela pela Web Animations API, em transform, em até 300 ms na mesa e 250 ms no celular (a condição 3 de
//    13-tecnologia-e-estrutura.md, seção 3.7, regra 4 (b)) e a curva `entrada`; no fim, o roteador troca a página por baixo dela.
// 3. A entrada descobre a tela depois de dois quadros, pela curva `saida`, em 300 ms.
// 4. Nada faz esperar: pelo teclado (o Enter num vínculo: o clique com detail 0), a troca é imediata; com movimento reduzido,
//    também. A limpeza devolvida cancela a animação, para o segundo clique durante a saída valer (a conferir no protocolo:
//    se o pacote o ignora, a alternativa sem pacote de 09-movimento.md, seção 15.4).
// 5. O anúncio da rota e o foco ficam com o Next; sem script, os vínculos comuns.
import { TransitionRouter } from "next-transition-router";
import { useRef, type ReactNode } from "react";
import { prefereMenosMovimento } from "@/components/ilhas/controle-do-movimento";
import { curva } from "@/lib/movimento";

const bezier = (c: readonly number[]) => `cubic-bezier(${c.join(", ")})`;
const celular = () => matchMedia("(width < 64rem)").matches;
let viaTeclado = false;
if (typeof window !== "undefined") addEventListener("click", (e) => (viaTeclado = e.detail === 0), true);

export function TransicaoDePagina({ children }: { children: ReactNode }) {
  const cortina = useRef<HTMLDivElement>(null);
  return (
    <TransitionRouter
      auto
      leave={(next) => {
        const c = cortina.current;
        if (!c || viaTeclado || prefereMenosMovimento()) return next();
        const a = c.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)" }], {
          duration: celular() ? 250 : 300, // a saída até cobrir: 13-tecnologia-e-estrutura.md, seção 3.7, regra 4 (b), condição 3
          easing: bezier(curva.entrada),
          fill: "forwards",
        });
        a.onfinish = () => next();
        return () => a.cancel();
      }}
      enter={(next) => {
        const c = cortina.current;
        if (!c || c.getAnimations().length === 0) return next();
        let b: Animation | undefined;
        let quadro = requestAnimationFrame(() => {
          quadro = requestAnimationFrame(() => {
            b = c.animate([{ transform: "translateY(0)" }, { transform: "translateY(-100%)" }], { duration: 300, easing: bezier(curva.saida) });
            b.onfinish = () => {
              c.getAnimations().forEach((x) => x.cancel());
              next();
            };
          });
        });
        return () => (cancelAnimationFrame(quadro), b?.cancel());
      }}
    >
      {children}
      {/* O transform inline, e não o translate-y-full do Tailwind 4 (que usa a propriedade translate e se somaria ao da animação). */}
      <div ref={cortina} aria-hidden="true" style={{ transform: "translateY(100%)" }} className="pointer-events-none fixed inset-0 z-40 bg-primary" />
    </TransitionRouter>
  );
}
