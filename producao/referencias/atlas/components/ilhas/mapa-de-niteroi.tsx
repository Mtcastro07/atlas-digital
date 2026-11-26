"use client";

import { useEffect } from "react";

import { quandoOcioso } from "@/lib/ocioso";

/**
 * O mapa de Niterói por trás do início, no celular (a parte N, 24.11.2026; a escolha do condutor): só liga a marca
 * data-mapa na raiz, depois da carga e com o navegador ocioso, e só abaixo de 1024 px; o CSS (app/globals.css, "O mapa de
 * Niterói") só pede as fatias com a marca, para elas não disputarem a primeira tela. Sai ao trocar de página.
 */
export function MapaDeNiteroi() {
  useEffect(() => {
    const raiz = document.documentElement;
    if (!window.matchMedia("(width < 64rem)").matches) return;
    const parar = quandoOcioso(() => raiz.setAttribute("data-mapa", ""));
    return () => {
      parar();
      raiz.removeAttribute("data-mapa");
    };
  }, []);
  return null;
}
