"use client";
// tecnicas/components/ilhas/cena-3d-tela.tsx — o <Canvas> da cena 3D, carregado à parte pela ilha cena-3d.tsx (o
// @react-three/fiber e o drei só baixam quando a cena vai entrar). Desde 10.11.2026 (producao/esteira/09-movimento.md,
// seção 7, condição 3; seção 15.5, item 2):
// - a resolução de 1× a 2× (dpr), ajustada à taxa real pelo PerformanceMonitor do drei: cai para 1 no aparelho que não
//   sustenta e volta a 2 quando sobra;
// - o frameloop que a ilha manda: "always" à vista, "never" fora da tela e na pausa, "demand" com movimento reduzido (uma
//   renderização só, na pose final, e outra a cada mudança do reduzido);
// - a perda de contexto avisa a ilha, que volta à reserva; o primeiro quadro desenhado avisa que a tela está pronta.
import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect, useState, type ComponentType } from "react";

export type PropsDaTela = {
  Cena: ComponentType<{ reduzido: boolean }>;
  frameloop: "always" | "demand" | "never";
  reduzido: boolean;
  aoFicarPronta: () => void;
  aoPerderContexto: () => void;
};

/** Pede um quadro quando o reduzido muda, no frameloop "demand". */
function Redesenhar({ reduzido }: { reduzido: boolean }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => invalidate(), [reduzido, invalidate]);
  return null;
}

export default function Tela({ Cena, frameloop, reduzido, aoFicarPronta, aoPerderContexto }: PropsDaTela) {
  const [dpr, setDpr] = useState(() => Math.min(2, Math.max(1, typeof devicePixelRatio === "number" ? devicePixelRatio : 1)));
  return (
    <Canvas
      dpr={dpr}
      frameloop={frameloop}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => (e.preventDefault(), aoPerderContexto()), { once: true });
        requestAnimationFrame(aoFicarPronta);
      }}
    >
      <PerformanceMonitor onIncline={() => setDpr(2)} onDecline={() => setDpr(1)} />
      <Redesenhar reduzido={reduzido} />
      <Cena reduzido={reduzido} />
    </Canvas>
  );
}
