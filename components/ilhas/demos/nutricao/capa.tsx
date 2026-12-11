"use client";

import { useEffect } from "react";

import { desenhado, pausado, reduzido, token } from "./ambiente";
import { paraWaapi } from "./cena";
import { capaOCorte, capaOCorteCelular } from "./cenas/capa";

// O momento-assinatura da capa, "O corte primeiro" (cenas/capa.ts; D8: 1,4 s; o h1 fora da cena, nunca em opacidade 0):
// a faca passa, as metades da beterraba se abrem e os anéis acendem de dentro para fora. Uma vez por carga do documento:
// o script da capa (CAPA_PENDENTE, abaixo), antes da figura, põe a pose de partida (html.capa-pendente) só na primeira
// abertura, sem movimento reduzido e sem a pausa; esta ilha toca a partitura e tira a pose. Na volta pelo histórico, ao
// recarregar (html.ja-aberto, do layout raiz) e ao voltar ao início por dentro do site, a pose final, sem tocar. Ao fim,
// as animações saem: a pose final é a do CSS.
// (N6, 10.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real.)
// N7 (11.12.2026): no celular, o mesmo momento (identidade.md, "O premium no celular"), na mesma figura: as camadas do
// desenho do celular (o <picture> de cada camada) e a pose aberta dele (capaOCorteCelular); abaixo de 64rem.

/** O script da capa, no <body>, antes da figura: a pose de partida antes do primeiro quadro, e a reserva de 4 s (se as
 *  ilhas não chegarem, a capa abre na pose final). */
export const CAPA_PENDENTE = `(function(){var h=document.documentElement;if(h.classList.contains("ja-aberto")||h.classList.contains("ambiente-pausado"))return;try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){return}h.classList.add("capa-pendente");setTimeout(function(){h.classList.remove("capa-pendente")},4000)})()`;

let capaTocada = false;

export function TocarCapa() {
  useEffect(() => {
    const html = document.documentElement;
    const pendente = html.classList.contains("capa-pendente");
    const figura = document.querySelector<HTMLElement>(".capa-em-camadas");
    const tocar = pendente && !capaTocada && figura && desenhado(figura) && !reduzido() && !pausado();
    capaTocada = true;
    if (!tocar || !figura) {
      html.classList.remove("capa-pendente");
      return;
    }
    const celular = !matchMedia("(min-width: 64rem)").matches;
    const animacoes = paraWaapi(celular ? capaOCorteCelular : capaOCorte, figura, { reduzido: false, marca: token(figura, "--cena-curva-marca") });
    html.classList.remove("capa-pendente");
    // A pausa que chega no meio: a cena vai à pose final.
    const vigia = new MutationObserver(() => pausado() && animacoes.forEach((a) => a.finish()));
    vigia.observe(html, { attributes: true, attributeFilter: ["class"] });
    Promise.all(animacoes.map((a) => a.finished)).then(
      () => animacoes.forEach((a) => a.cancel()),
      () => {},
    ).finally(() => vigia.disconnect());
    return () => vigia.disconnect();
  }, []);
  return null;
}
