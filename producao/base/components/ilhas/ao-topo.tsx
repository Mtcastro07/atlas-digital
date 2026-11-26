"use client";
// components/ilhas/ao-topo.tsx — a posição de chegada de cada página (producao/esteira/13-tecnologia-e-estrutura.md, seção
// 3.7, regra 9, revista em 10.11.2026): a ida abre no topo; o voltar e o avançar voltam onde a pessoa estava; a recarga, o
// endereço colado e a primeira visita abrem no topo (a restauração do navegador fica manual). A exceção é o endereço com
// âncora: ali, o destino é a âncora. O site com as seções poupadas (producao/esteira/15-desempenho.md, seção 5.17) passa
// <AoTopo restaurar={false} />: a altura reservada das seções devolveria a pessoa fora do lugar, e ele abre no topo também
// no voltar. Sem a rolagem suave da folha (o behavior "instant" vence o scroll-behavior do html). Não desenha nada.
//
// O y de cada caminho fica só na memória da página (um Map, que some com ela): nada se grava no aparelho (seção 3.8,
// regra 1). Ele se anota a cada rolagem, para o caminho em que a pessoa está; a anotação da página nova só começa no
// commit dela, e o evento de rolagem chega depois do commit, por isso a troca nunca sobrescreve o y da que sai.
import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

const posicoes = new Map<string, number>();
let atual: string | null = null;
let voltou = false;
if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => (voltou = true));
  window.addEventListener("scroll", () => atual !== null && posicoes.set(atual, scrollY), { passive: true });
}

export function AoTopo({ restaurar = true }: { restaurar?: boolean }) {
  const caminho = usePathname();
  useLayoutEffect(() => {
    // Antes da pintura.
    history.scrollRestoration = "manual";
    const y = restaurar && voltou ? posicoes.get(caminho) : undefined;
    voltou = false;
    atual = caminho;
    if (location.hash) return;
    if (y == null) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      return;
    }
    // O voltar: depois de dois quadros, com as fotos acima do ponto já dimensionadas pelo width e pelo height.
    let quadro = requestAnimationFrame(() => {
      quadro = requestAnimationFrame(() => window.scrollTo({ top: y, left: 0, behavior: "instant" }));
    });
    return () => cancelAnimationFrame(quadro);
  }, [caminho, restaurar]);
  return null;
}
