import { useSyncExternalStore } from "react";

/**
 * Se a visita pede menos movimento agora: o sistema (prefers-reduced-motion) ou o botão "Reduzir movimento" do site
 * (<html class="movimento-reduzido">, ilhas/reduzir-movimento.tsx). Do kit, desde 14.11.2026
 * (producao/base/components/ilhas/controle-do-movimento.tsx, prefereMenosMovimento; 14-funcionalidades/01, seção 15).
 */
export const EVENTO_DO_MOVIMENTO = "movimento-reduzido";

export function menosMovimento() {
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    document.documentElement.classList.contains("movimento-reduzido")
  );
}

function assinar(avisar: () => void) {
  const sistema = window.matchMedia("(prefers-reduced-motion: reduce)");
  sistema.addEventListener("change", avisar);
  window.addEventListener(EVENTO_DO_MOVIMENTO, avisar);
  return () => {
    sistema.removeEventListener("change", avisar);
    window.removeEventListener(EVENTO_DO_MOVIMENTO, avisar);
  };
}

/** O mesmo, como estado: o efeito que depende dele se desfaz e se refaz quando a preferência muda. No servidor, true (nada se move antes da hidratação). */
export function useMenosMovimento() {
  return useSyncExternalStore(assinar, menosMovimento, () => true);
}
