"use client";
// A troca de página do Atlas (14.11.2026, do kit: producao/base/components/ilhas/entrada-da-pagina.tsx; esteira/13, seção 3.7,
// regra 4): a página nova sobe e acende (.atlas-pagina-entra, app/movimento.css), e a que sai some de uma vez. Sem a captura da
// View Transition, que reprova os 60 quadros no celular (producao/esteira/15-desempenho.md, seção 5.15).
// Nada com position: fixed dentro desta caixa: o transform da entrada faz dela a referência do fixo (portal para o <body>).
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

// Só no navegador: a carga não entra; o voltar e o avançar também não. O voltar guarda o caminho a que leva: um voltar
// dentro da mesma página (de /servicos#precos a /servicos) não remonta o template, e um "voltou" sem caminho tirava a
// entrada da ida seguinte. Os dois se atualizam no commit, não no render, que o React pode refazer.
let carregou = false;
let voltouPara: string | null = null;
if (typeof window !== "undefined") window.addEventListener("popstate", () => (voltouPara = location.pathname));

export function EntradaDaPagina({ children }: { children: React.ReactNode }) {
  const caixa = useRef<HTMLDivElement>(null);
  const caminho = usePathname();
  const [entra] = useState(() => typeof window !== "undefined" && carregou && voltouPara !== caminho);
  // Chegando numa âncora, sem a entrada: o deslocamento tiraria o destino do lugar. A classe sai direto no elemento, antes
  // da pintura; um setState aqui adiantava os efeitos da página inteira para dentro do commit (medido: pior).
  useLayoutEffect(() => {
    carregou = true;
    voltouPara = null;
    const el = caixa.current;
    if (window.location.hash) el?.classList.remove("atlas-pagina-entra");
    if (!el?.classList.contains("atlas-pagina-entra")) return;
    // O fundo atrás da entrada (a decisão 95, 03.12.2026): o do documento é o marinho do site, e a página nova, que parte da
    // opacidade 0, acendia a partir dele; numa página clara, a troca se lia como um piscar escuro. Durante a entrada, o
    // fundo do documento é o tom da primeira seção da página nova; acabada a entrada, volta ao do CSS.
    const tom = el.querySelector("[data-tom]");
    const cor = tom ? getComputedStyle(tom).backgroundColor : "";
    if (!cor || cor === "rgba(0, 0, 0, 0)") return;
    const { documentElement: html, body } = document;
    html.style.backgroundColor = body.style.backgroundColor = cor;
    const devolver = () => {
      html.style.removeProperty("background-color");
      body.style.removeProperty("background-color");
    };
    // o fim da entrada da própria caixa (o animationend das animações de dentro também sobe até ela)
    const aoAcabar = (e: AnimationEvent) => e.target === el && devolver();
    el.addEventListener("animationend", aoAcabar);
    const prazo = window.setTimeout(devolver, 700); // sem o fim da animação (a pausa, o movimento reduzido)
    return () => {
      window.clearTimeout(prazo);
      el.removeEventListener("animationend", aoAcabar);
      devolver();
    };
  }, []);
  return (
    <div ref={caixa} className={entra ? "atlas-pagina-entra" : undefined}>
      {children}
    </div>
  );
}
