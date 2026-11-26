"use client";
// tecnicas/components/ilhas/inercia.tsx — a rolagem com inércia, pelo Lenis (producao/esteira/09-movimento.md, seção 15.3;
// producao/tecnicas/README.md). Desde 10.11.2026. Pede o `lenis` da lista aprovada (13-tecnologia-e-estrutura.md, seção
// 10.0), instalado no site, e a folha tecnicas/app/inercia.css. O quadro "DEPENDE DOS SÓCIOS" de 09-movimento.md, seção
// 15.3, vale: até a revisão da ata pelos três sócios, nos contratos em curso, a inércia fica fora.
//
// O que faz:
// - liga o Lenis só com (pointer: fine) e (prefers-reduced-motion: no-preference), e sem o "Reduzir movimento" do
//   controle (a aoMudarOMovimento da ilha de pausa da base): no toque, no reduzido e no zoom do teclado, a rolagem nativa;
// - anchors: true (o vínculo #parte), e o EVENTO_ANCORA da ilha de âncoras rola pelo lenis.scrollTo;
// - data-lenis-prevent em todo <dialog> e em [data-rola-dentro] (o menu, a lista com rolagem própria);
// - tira o scroll-behavior: smooth do <html> enquanto está ligado (09-movimento.md, seção 15.3, item 4) e o devolve ao sair;
// - a tecla e a barra de rolagem cortam a inércia (09-movimento.md, seção 15.3, item 6; desde 26.11.2026).
// Com o GSAP: a rolagem do Lenis é a da janela, e o ScrollTrigger a lê; para o sincronismo fino, na cena presa,
// `inerciaAtual()?.on("scroll", ScrollTrigger.update)`.
// No layout (servidor): <Inercia /> junto das outras ilhas, e <ControleDoMovimento comReduzir /> no cabeçalho.
import Lenis from "lenis";
import { useEffect } from "react";
import { aoMudarOMovimento } from "@/components/ilhas/controle-do-movimento";

// O EVENTO_ANCORA da ilha de âncoras (13-tecnologia-e-estrutura.md, seção 3.7, regra 1), quando o site a tem: o mesmo nome,
// escrito aqui para a peça não depender dela (a base ainda não a traz).
const EVENTO_ANCORA = "atlas:ancora";
type DetalheDaAncora = { id: string };

let atual: Lenis | null = null;
/** O Lenis ligado agora, ou null (no toque, no reduzido, antes da hidratação). */
export const inerciaAtual = () => atual;

export function Inercia() {
  useEffect(() => {
    const fino = matchMedia("(pointer: fine)");
    const html = document.documentElement;
    let menos = true;
    let quadro = 0;
    const comportamentoDaFolha = html.getAttribute("data-scroll-behavior");

    const desligar = () => {
      cancelAnimationFrame(quadro);
      atual?.destroy();
      atual = null;
      if (comportamentoDaFolha !== null) html.setAttribute("data-scroll-behavior", comportamentoDaFolha);
    };
    const ligar = () => {
      if (atual) return;
      document.querySelectorAll("dialog, [data-rola-dentro]").forEach((el) => el.setAttribute("data-lenis-prevent", ""));
      html.removeAttribute("data-scroll-behavior");
      atual = new Lenis({ anchors: true, autoRaf: false });
      const passo = (t: number) => {
        atual?.raf(t);
        quadro = requestAnimationFrame(passo);
      };
      quadro = requestAnimationFrame(passo);
    };
    const decidir = () => (fino.matches && !menos ? ligar() : desligar());

    const pararMovimento = aoMudarOMovimento((m) => ((menos = m), decidir()));
    fino.addEventListener("change", decidir);
    const aAncora = (e: Event) => {
      const id = (e as CustomEvent<DetalheDaAncora>).detail?.id;
      const alvo = id ? document.getElementById(id) : null;
      if (atual && alvo) atual.scrollTo(alvo);
    };
    window.addEventListener(EVENTO_ANCORA, aAncora);
    // A issue 107 do Lenis: durante a inércia, a rolagem nativa (a tecla, a barra) era desfeita no quadro seguinte.
    // Para a inércia onde está; dali em diante, a tecla e a barra seguem nativas.
    const cortarInercia = (e: Event) => {
      if (e.type === "keydown" || (e as PointerEvent).clientX >= html.clientWidth) atual?.scrollTo(atual.actualScroll, { immediate: true, force: true });
    };
    addEventListener("keydown", cortarInercia, true);
    addEventListener("pointerdown", cortarInercia, true);
    return () => {
      removeEventListener("keydown", cortarInercia, true);
      removeEventListener("pointerdown", cortarInercia, true);
      pararMovimento();
      fino.removeEventListener("change", decidir);
      window.removeEventListener(EVENTO_ANCORA, aAncora);
      desligar();
    };
  }, []);
  return null;
}
