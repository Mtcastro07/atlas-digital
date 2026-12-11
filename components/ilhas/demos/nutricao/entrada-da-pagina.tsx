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
// N8 (D18, item 6): a entrada começa quando a página nova monta (o roteador parte um quadro antes do fim da saída), já um
// quadro adiantada, e mais o que o roteador atrasou além dos 80 ms, até a metade dela: o primeiro quadro da página nova
// nunca é o de opacidade 0 (o quadro vazio), e ela termina perto dos 200 ms da partitura. Atrás dela, o fundo da troca, no
// tom dela (navegacao.tsx). O fundo é preso à janela e se pinta por cima do que não é posicionado: só fica enquanto as
// páginas estão na animação (cada uma, então, numa camada própria, por cima dele). Por isso ele se apaga no mesmo quadro
// em que a entrada termina, e também quando a entrada não roda (o reduzido ou a pausa ligados no meio da troca).

const apagarOFundo = () => {
  const fundo = document.querySelector(".fundo-da-troca");
  fundo?.getAnimations().forEach((a) => a.cancel());
  fundo?.removeAttribute("data-para");
};

export function EntradaDaPagina({ children }: { children: React.ReactNode }) {
  const pagina = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!estadoDaTroca.pendente) return;
    estadoDaTroca.pendente = false;
    const el = pagina.current;
    if (!el || reduzido() || pausado()) return apagarOFundo();
    const decorrido = performance.now() - estadoDaTroca.inicio;
    const cena = trocaDePagina({ x: 0, largura: 100 }, { x: 0, largura: 100 });
    const nova = cena.batidas.find((b) => b.alvo === ".pagina-nova");
    if (!nova) return apagarOFundo();
    const entrada = { ...cena, batidas: [{ ...nova, inicio: 0 }] };
    const animacoes = paraWaapi(entrada, raizDe({ ".pagina-nova": el }), { reduzido: false });
    const quadro = 1000 / 60;
    const adiantar = Math.min(Math.max(quadro, decorrido - nova.inicio + quadro), nova.duracao / 2);
    animacoes.forEach((a) => (a.currentTime = adiantar));
    Promise.all(animacoes.map((a) => a.finished)).then(
      () => {
        apagarOFundo();
        animacoes.forEach((a) => a.cancel());
      },
      apagarOFundo,
    );
  }, []);

  return (
    <div ref={pagina} className="pagina-da-nutricao" data-pagina-da-nutricao="">
      {children}
    </div>
  );
}
