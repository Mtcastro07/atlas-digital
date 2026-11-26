"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * Controle do movimento contínuo da página ([data-ambiente]; no kit, o brilho do texto, ShimmerText), do
 * site do Atlas para o kit de produção (producao/gestos/, 08.10.2026). Em todo plano que tenha passivas ou
 * ambiente contínuo (producao/esteira/09-movimento.md, seções 4, 5 e 14). Vai no cabeçalho, ao lado do menu.
 * - Fora da tela, cada elemento de ambiente pausa (data-fora). O que nasce
 *   abaixo da dobra (a faixa de nichos, o reflexo da chamada final) só
 *   começa a correr quando entra na tela (data-visivel): antes, animava
 *   desde a carga, e no aparelho modesto o estilo recalculado a cada
 *   quadro atrasava a página (medido em 01/10).
 * - O botão pausa e retoma tudo (<html class="ambiente-pausado">). É o
 *   mecanismo de pausa que a WCAG 2.2.2 pede para movimento contínuo.
 *   A escolha não é gravada: a página não guarda nada no aparelho.
 * - Com `comReduzir` (o site com a rolagem com inércia ou com a cena presa; 09-movimento.md, seção 15.3, item 7;
 *   14-funcionalidades/01-base-de-todo-site.md, seção 15), o controle oferece também "Reduzir movimento": a visita
 *   inteira passa à versão reduzida de cada técnica, para quem não ajustou o sistema. Põe <html class=
 *   "movimento-reduzido ambiente-pausado">, que o gestos.css leva ao estado final de toda animação e transição, e
 *   avisa o script das técnicas pelo evento "movimento-reduzido" (o Lenis se desliga; a cena presa se solta; o 3D
 *   desenha o quadro final). Vale só para a visita: nada se grava no aparelho (princípio 3). Desde 08.11.2026.
 * Com movimento reduzido no sistema não há ambiente, e os botões não aparecem. A lista
 * do ambiente é refeita a cada troca de página (navegação no cliente).
 */
export function ControleDoMovimento({ comReduzir = false }: { comReduzir?: boolean }) {
  const [disponivel, setDisponivel] = useState(false);
  const [pausado, setPausado] = useState(false);
  const [reduzido, setReduzido] = useState(false);
  const caminho = usePathname();

  useEffect(() => {
    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atualizar = () => setDisponivel(!reduzir.matches);
    atualizar();
    reduzir.addEventListener("change", atualizar);
    return () => reduzir.removeEventListener("change", atualizar);
  }, []);

  useEffect(() => {
    // Ligar em pleno arremesso derruba a rolagem (seção 14): o que entra espera a página parar 200 ms; o que sai para na hora.
    const entrando = new Set<Element>();
    let espera: ReturnType<typeof setTimeout> | undefined;
    // Só começa o que está à vista de fato (seção 14, "O mecanismo"; no site do Atlas, `aVista`, 03.11.2026):
    // metade do elemento na tela, ou um quarto da altura da tela se ele for maior. O que só encosta na borda espera.
    const aVista = (elemento: Element) => {
      const r = elemento.getBoundingClientRect();
      return Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= Math.min(r.height / 2, innerHeight / 4) - 1;
    };
    const ligar = () => {
      for (const elemento of entrando) {
        if (!aVista(elemento)) continue;
        elemento.removeAttribute("data-fora");
        elemento.setAttribute("data-visivel", "");
        entrando.delete(elemento);
      }
    };
    const adiar = () => {
      clearTimeout(espera);
      if (entrando.size) espera = setTimeout(ligar, 200);
    };
    const observador = new IntersectionObserver((entradas) => {
      for (const { target, isIntersecting } of entradas) {
        if (isIntersecting) {
          entrando.add(target);
        } else {
          entrando.delete(target);
          target.setAttribute("data-fora", "");
          target.removeAttribute("data-visivel");
        }
      }
      adiar();
    }, { threshold: [0, 0.5] });
    document.querySelectorAll("[data-ambiente]").forEach((elemento) => observador.observe(elemento));
    window.addEventListener("scroll", adiar, { passive: true });
    return () => {
      observador.disconnect();
      window.removeEventListener("scroll", adiar);
      clearTimeout(espera);
    };
  }, [caminho]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("ambiente-pausado", pausado || reduzido);
    const mudou = html.classList.contains("movimento-reduzido") !== reduzido;
    html.classList.toggle("movimento-reduzido", reduzido);
    if (mudou) window.dispatchEvent(new CustomEvent(EVENTO_DO_MOVIMENTO, { detail: reduzido }));
  }, [pausado, reduzido]);

  // Antes da hidratação, e com movimento reduzido no sistema, o lugar fica reservado e vazio. Com "Reduzir movimento"
  // ligado, nada se move, e a pausa sai de cena até ele ser desligado.
  const pausaIndisponivel = !disponivel || reduzido;
  return (
    <>
      <button
        type="button"
        aria-pressed={pausado}
        aria-hidden={pausaIndisponivel || undefined}
        onClick={() => setPausado((p) => !p)}
        disabled={pausaIndisponivel}
        className="grid size-11 flex-none cursor-pointer place-items-center rounded-full text-foreground/85 transition-[color,background-color,opacity] duration-300 hover:bg-foreground/10 hover:text-foreground disabled:pointer-events-none disabled:opacity-0"
      >
        <span className="sr-only">Pausar animações</span>
        {pausado ? (
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 fill-current">
            <path d="M4.5 2.8v10.4a.6.6 0 0 0 .92.5l8.1-5.2a.6.6 0 0 0 0-1L5.42 2.3a.6.6 0 0 0-.92.5Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 fill-current">
            <rect x="3.5" y="2.5" width="3" height="11" rx="1" />
            <rect x="9.5" y="2.5" width="3" height="11" rx="1" />
          </svg>
        )}
      </button>
      {comReduzir && (
        <button
          type="button"
          aria-pressed={reduzido}
          aria-hidden={!disponivel || undefined}
          onClick={() => setReduzido((r) => !r)}
          disabled={!disponivel}
          className="inline-flex min-h-11 flex-none cursor-pointer items-center rounded-full px-3 text-rotulo font-semibold text-foreground/85 transition-[color,background-color,opacity] duration-300 hover:bg-foreground/10 hover:text-foreground aria-pressed:bg-foreground/10 aria-pressed:text-foreground disabled:pointer-events-none disabled:opacity-0"
        >
          Reduzir movimento
        </button>
      )}
    </>
  );
}

/** O evento que o controle dispara na janela quando "Reduzir movimento" muda (detail: true, reduzido). */
export const EVENTO_DO_MOVIMENTO = "movimento-reduzido";

/** Se a visita pede menos movimento agora: o sistema (prefers-reduced-motion) ou o controle do site. */
export function prefereMenosMovimento() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("movimento-reduzido");
}

/**
 * Chama `fazer(menos)` agora e a cada mudança da preferência, do sistema ou do controle; devolve a função que para de
 * ouvir. Para as técnicas de script que a media query do CSS não alcança (09-movimento.md, seção 15):
 * - o Lenis: `aoMudarOMovimento((menos) => (menos ? lenis?.destroy() : (lenis = new Lenis({ anchors: true }))))`;
 * - a cena do GSAP: monte o `gsap.matchMedia()` só quando `!menos`, e `mm.revert()` quando `menos` (o estado final);
 * - o 3D: o `frameloop` em "never", com o quadro final desenhado.
 */
export function aoMudarOMovimento(fazer: (menos: boolean) => void) {
  const sistema = window.matchMedia("(prefers-reduced-motion: reduce)");
  const avisar = () => fazer(prefereMenosMovimento());
  avisar();
  sistema.addEventListener("change", avisar);
  window.addEventListener(EVENTO_DO_MOVIMENTO, avisar);
  return () => {
    sistema.removeEventListener("change", avisar);
    window.removeEventListener(EVENTO_DO_MOVIMENTO, avisar);
  };
}
