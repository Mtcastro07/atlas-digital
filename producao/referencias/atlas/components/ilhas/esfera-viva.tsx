"use client";

import { useMenosMovimento } from "@/lib/menos-movimento";
import { useEffect, useRef } from "react";

/**
 * O palco da esfera da capa (marca/esfera.tsx). Duas tarefas, ambas
 * opcionais — a rotação em si é CSS, liberada pela classe .js (é o script
 * que oferece o botão de pausa do cabeçalho, que a para junto com o resto
 * do movimento contínuo, [data-ambiente]; sem script, a esfera fica
 * parada, em leque):
 * - fora de vista, não inclina (os meridianos e o brilho param pelo data-fora
 *   que ilhas/controle-do-movimento.tsx põe em todo [data-ambiente]; até
 *   14.11.2026, esta ilha tinha o seu próprio, data-pausa: dois mecanismos
 *   para a mesma pausa);
 * - com ponteiro fino (computador), inclina o eixo conforme o ponteiro
 *   cruza a tela, como no site de 28/08. Nada disso com movimento reduzido.
 * O desenho vem pronto do servidor, como children. O halo quente que pulsa
 * atrás da esfera (.mov-esfera-brilho) saiu em 03/10 pela regra 3 das
 * Diretrizes de Design Premium e voltou no mesmo dia, a pedido do usuário:
 * é parte da identidade do site.
 */
export function EsferaViva({ children }: { children: React.ReactNode }) {
  const palco = useRef<HTMLDivElement>(null);
  const menos = useMenosMovimento();
  const eixo = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!palco.current || !eixo.current) return;
    const alvo = eixo.current;
    const caixa = palco.current;

    const comPonteiro = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const semMovimento = menos;
    let quadro = 0;
    let x = 0;
    let y = 0;

    const inclinar = () => {
      quadro = 0;
      alvo.style.transform = `rotateX(${(-14 - y * 10).toFixed(2)}deg) rotateZ(${(x * 6).toFixed(2)}deg)`;
    };
    const aoMover = (evento: PointerEvent) => {
      x = evento.clientX / window.innerWidth - 0.5;
      y = evento.clientY / window.innerHeight - 0.5;
      if (!quadro && !caixa.hasAttribute("data-fora")) quadro = requestAnimationFrame(inclinar);
    };

    if (comPonteiro && !semMovimento) window.addEventListener("pointermove", aoMover, { passive: true });
    return () => {
      window.removeEventListener("pointermove", aoMover);
      cancelAnimationFrame(quadro);
    };
  }, [menos]);

  return (
    <div
      ref={palco}
      aria-hidden="true"
      data-ambiente
      className="pointer-events-none absolute inset-x-0 top-12 bottom-0 flex items-center justify-center"
    >
      <span className="mov-esfera-brilho absolute" />
      {/* Os traços num invólucro próprio, proporcional ao bloco de texto (a esfera inteira cabe
          nele): a máscara que os dissolve atrás do texto fica nas coordenadas do bloco, em qualquer
          largura (app/movimento.css, .mov-esfera-tracos). O mt-12 devolve a esfera ao centro do
          palco, 24 px abaixo do centro do bloco, onde ela sempre esteve. */}
      <div className="mov-esfera-tracos">
        <div ref={eixo} className="mov-esfera-eixo relative mt-12 flex-none">
          {children}
        </div>
      </div>
      <span className="mov-esfera-veu absolute inset-0" />
    </div>
  );
}
