"use client";
// tecnicas/components/ilhas/animacao-rive.tsx — a animação interativa do Rive (producao/esteira/09-movimento.md, seção 15.6;
// producao/tecnicas/README.md). Desde 10.11.2026. Pede o `@rive-app/react-canvas` da lista aprovada
// (13-tecnologia-e-estrutura.md, seção 10.0), instalado no site, e o bloco `wasm` da política (seção 5.4, em politica.json).
//
// O que faz:
// - o WASM do próprio domínio: RuntimeLoader.setWasmUrl(wasm) antes de o runtime iniciar, com o arquivo copiado de
//   node_modules/@rive-app/canvas/rive.wasm para public/rive/rive-<versão do @rive-app/canvas>.wasm (o runtime que o
//   react-canvas traz; com o react-canvas 4.38.1, o canvas 2.49.2, conferido em 10.11.2026: no nome, para o cache nunca
//   servir o de outra versão); nenhum pedido ao servidor do Rive;
// - a `reserva` (o pôster assado do quadro final: ferramentas/assar-poster.mjs) dá o lugar e o tamanho (CLS 0), fica sem
//   script e com movimento reduzido, e é o que se vê até o canvas estar pronto;
// - o laço para fora da tela (a metade dele fora) e na pausa (ambiente-pausado na <html>); com movimento reduzido (do
//   sistema ou do "Reduzir movimento"), o Rive não toca, e fica o pôster;
// - decorativo por padrão (aria-hidden); com `rotulo`, role="img" e o nome, e o equivalente em HTML fica na página.
//
// Como se usa (de uma ilha ou do servidor, com props serializáveis):
//   <AnimacaoRive src="/rive/capa.riv" wasm="/rive/rive-2.49.2.wasm" maquina="Capa" largura={720} altura={480}
//     reserva={<picture>…o pôster…</picture>} />
import { RuntimeLoader, useRive } from "@rive-app/react-canvas";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { aoMudarOMovimento } from "@/components/ilhas/controle-do-movimento";

let wasmApontado = "";

export function AnimacaoRive({
  src,
  wasm,
  maquina,
  largura,
  altura,
  reserva,
  rotulo,
  className,
}: {
  /** O arquivo .riv, em public/. */
  src: string;
  /** O WASM do runtime, em public/ (a versão no nome, igual à do pacote). */
  wasm: string;
  /** A máquina de estados do arquivo (o nome no editor). */
  maquina?: string;
  largura: number;
  altura: number;
  reserva: ReactNode;
  rotulo?: string;
  className?: string;
}) {
  const [menos, setMenos] = useState(true);
  useEffect(() => aoMudarOMovimento(setMenos), []);
  if (wasmApontado !== wasm && typeof window !== "undefined") {
    RuntimeLoader.setWasmUrl(wasm);
    wasmApontado = wasm;
  }
  return (
    <div data-ambiente="" className={`relative ${className ?? ""}`} style={{ aspectRatio: `${largura} / ${altura}` }}>
      {reserva}
      {!menos && <Tela src={src} maquina={maquina} rotulo={rotulo} />}
    </div>
  );
}

function Tela({ src, maquina, rotulo }: { src: string; maquina?: string; rotulo?: string }) {
  const caixa = useRef<HTMLDivElement>(null);
  const [pronta, setPronta] = useState(false);
  const { rive, RiveComponent } = useRive({ src, stateMachines: maquina, autoplay: false, onLoad: () => setPronta(true) });

  useEffect(() => {
    const el = caixa.current;
    if (!el || !rive) return;
    const html = document.documentElement;
    let aVista = false;
    const decidir = () => (aVista && !html.classList.contains("ambiente-pausado") ? rive.play() : rive.pause());
    const io = new IntersectionObserver(([e]) => ((aVista = e.intersectionRatio >= 0.5), decidir()), { threshold: [0, 0.5] });
    io.observe(el);
    const mo = new MutationObserver(decidir);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => (io.disconnect(), mo.disconnect(), rive.pause());
  }, [rive]);

  return (
    <div
      ref={caixa}
      className="absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none"
      style={{ opacity: pronta ? 1 : 0 }}
      {...(rotulo ? { role: "img", "aria-label": rotulo } : { "aria-hidden": true })}
    >
      <RiveComponent />
    </div>
  );
}
