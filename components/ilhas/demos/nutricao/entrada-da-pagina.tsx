"use client";

import { useLayoutEffect, useRef } from "react";

import { pausado, raizDe, reduzido } from "./ambiente";
import { paraWaapi } from "./cena";
import { trocaDePagina } from "./cenas/troca";
import { estadoDaTroca } from "./estado-da-troca";

// O invólucro de cada página da Nutrição Icaraí (o template, que remonta a cada navegação): a página de antes, para a
// navegação (a saída), e a nova, que entra pela partitura da troca (cenas/troca.ts, a batida ".pagina-nova", 80–200 ms),
// só quando a troca começou no cabeçalho, e no tempo que ainda falta dela. O resto das navegações, seco. O invólucro não
// cria camada parada: as animações saem ao terminar (o rodapé e a raiz da beterraba ficam na mesma pilha).
// (N6, 10.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real.)

export function EntradaDaPagina({ children }: { children: React.ReactNode }) {
  const pagina = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!estadoDaTroca.pendente) return;
    estadoDaTroca.pendente = false;
    const el = pagina.current;
    if (!el || reduzido() || pausado()) return;
    const decorrido = performance.now() - estadoDaTroca.inicio;
    const cena = trocaDePagina({ x: 0, largura: 100 }, { x: 0, largura: 100 });
    const entrada = {
      ...cena,
      batidas: cena.batidas.filter((b) => b.alvo === ".pagina-nova").map((b) => ({ ...b, inicio: Math.max(0, b.inicio - decorrido) })),
    };
    const animacoes = paraWaapi(entrada, raizDe({ ".pagina-nova": el }), { reduzido: false });
    Promise.all(animacoes.map((a) => a.finished)).then(
      () => animacoes.forEach((a) => a.cancel()),
      () => {},
    );
  }, []);

  return (
    <div ref={pagina} className="pagina-da-nutricao" data-pagina-da-nutricao="">
      {children}
    </div>
  );
}
