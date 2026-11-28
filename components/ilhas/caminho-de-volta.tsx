"use client";

import { useEffect, useRef, useState } from "react";

/**
 * O caminho de volta da 404 (a parte AE, 25.11.2026; decisoes.md, item 28, a adição 6): um traço pontilhado do ponto de
 * Niterói, perdido no mar do relevo ([data-ponto-perdido]), até "Voltar ao início" ([data-volta]). As duas pontas mudam
 * de lugar com a altura da tela (o texto fica no meio, o relevo no pé), então o traço se mede no DOM, na montagem e a
 * cada mudança de tamanho. Entra uma vez, por opacidade (@starting-style); com o movimento reduzido, já desenhado.
 */
export function CaminhoDeVolta() {
  const svg = useRef<SVGSVGElement>(null);
  const [d, setD] = useState("");

  useEffect(() => {
    const main = svg.current?.parentElement;
    const volta = main?.querySelector("[data-volta]");
    const ponto = main?.querySelector("[data-ponto-perdido]");
    const contatos = main?.querySelector("[data-contatos]");
    if (!main || !volta || !ponto || !contatos) return;
    const medir = () => {
      const m = main.getBoundingClientRect();
      const b = volta.getBoundingClientRect();
      const p = ponto.getBoundingClientRect();
      const faixa = document.createRange();
      faixa.selectNodeContents(contatos);
      const t = faixa.getBoundingClientRect(); // o texto, e não o parágrafo, que ocupa a largura toda
      const vizinho = volta.nextElementSibling?.getBoundingClientRect();
      const f = (n: number) => n.toFixed(1);
      // Do alto do anel do ponto, contorna a linha dos contatos pela direita (sem cruzar texto) e chega ao botão: pela
      // direita, quando ele está sozinho na linha (o celular); por baixo, quando "Montar orçamento" está ao lado (a mesa).
      const x1 = p.left + p.width / 2 - m.left;
      const y1 = p.top + p.height / 2 - m.top - 16; // do centro, e não da caixa: o anel ainda cresce na montagem (r = 13)
      const wx = t.right + 16 - m.left;
      const wy = t.top + t.height / 2 - m.top;
      const aoLado = vizinho && vizinho.top < b.bottom && vizinho.bottom > b.top;
      const x2 = aoLado ? b.left + b.width / 2 - m.left : b.right + 10 - m.left;
      const y2 = aoLado ? b.bottom + 8 - m.top : b.top + b.height / 2 - m.top;
      const entra = aoLado ? `${f(x2)} ${f(y2 + 40)}` : `${f(x2 + (wx - x2) * 0.6)} ${f(y2)}`;
      setD(
        `M${f(x1)} ${f(y1)}C${f(x1 + (wx - x1) * 0.2)} ${f(y1 - (y1 - wy) * 0.5)} ${f(wx)} ${f(wy + (y1 - wy) * 0.4)} ${f(wx)} ${f(wy)}` +
          `C${f(wx)} ${f(wy - (wy - y2) * 0.5)} ${entra} ${f(x2)} ${f(y2)}`,
      );
    };
    medir();
    const observador = new ResizeObserver(medir);
    observador.observe(main);
    return () => observador.disconnect();
  }, []);

  return (
    <svg ref={svg} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
      {d && (
        <path
          d={d}
          fill="none"
          stroke="#d9a76b"
          strokeWidth="1.3"
          strokeDasharray="3 5"
          strokeLinecap="round"
          className="opacity-80 transition-opacity delay-500 duration-700 ease-atlas starting:opacity-0 motion-reduce:transition-none in-[.movimento-reduzido]:transition-none"
        />
      )}
    </svg>
  );
}
