"use client";

import { useEffect, useState } from "react";

import { EVENTO_DO_MOVIMENTO } from "@/lib/menos-movimento";

/**
 * "Reduzir movimento", para quem não ajustou o sistema (14.11.2026; producao/esteira/14-funcionalidades/01, seção 15:
 * o site com rolagem com inércia oferece também a visita reduzida). Liga <html class="movimento-reduzido
 * ambiente-pausado">: o CSS leva toda animação e transição ao estado final (app/movimento.css), o Lenis sai
 * (ilhas/rolagem-suave.tsx) e as ilhas de script param (lib/menos-movimento.ts). Vale só para a visita: nada se grava
 * no aparelho. Com movimento reduzido no sistema, já está tudo reduzido, e o botão não aparece.
 */
export function ReduzirMovimento({ className }: { className?: string }) {
  const [disponivel, setDisponivel] = useState(false);
  const [reduzido, setReduzido] = useState(false);

  useEffect(() => {
    const sistema = window.matchMedia("(prefers-reduced-motion: reduce)");
    const atualizar = () => setDisponivel(!sistema.matches);
    atualizar();
    sistema.addEventListener("change", atualizar);
    return () => sistema.removeEventListener("change", atualizar);
  }, []);

  const alternar = () => {
    const html = document.documentElement;
    const novo = !reduzido;
    html.classList.toggle("movimento-reduzido", novo);
    // A pausa do cabeçalho guarda o próprio estado: ao desligar, o ambiente volta só se ela não estiver ligada.
    if (novo) html.classList.add("ambiente-pausado");
    else if (!html.hasAttribute("data-pausa-pedida")) html.classList.remove("ambiente-pausado");
    setReduzido(novo);
    window.dispatchEvent(new CustomEvent(EVENTO_DO_MOVIMENTO, { detail: novo }));
  };

  if (!disponivel) return null;
  return (
    <button type="button" aria-pressed={reduzido} onClick={alternar} className={className}>
      Reduzir movimento
    </button>
  );
}
