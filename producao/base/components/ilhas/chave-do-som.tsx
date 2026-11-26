"use client";
// components/ilhas/chave-do-som.tsx — "Ligar o som" (producao/esteira/09-movimento.md, seção 15.8). Desde 10.11.2026. Sem
// dependência: a Web Audio de lib/som.ts. Não vai à página enquanto a direção não pede o som; quando pede, no cabeçalho ou
// junto da peça, com os arquivos em public/som/ (Opus em .webm e AAC em .m4a).
//
// - Desligado por padrão: nada toca e nada se baixa antes do clique; o contexto de áudio nasce nele.
// - Um <button aria-pressed> com os estados: o repouso, o hover, o foco visível, o pressionado (o som ligado), o carregando
//   (aria-busy, enquanto os arquivos chegam) e o desabilitado (antes da hidratação e no navegador sem Opus nem AAC).
// - Com o som ligado, o volume à vista (um <input type="range">), a 50% de partida.
// - A pausa do ambiente (ambiente-pausado na <html>), a aba oculta e a peça fora da tela (`peca`, o id dela) suspendem o
//   contexto; a volta retoma, se a pessoa não desligou.
// - O movimento reduzido não desliga o som, que não é movimento (seção 15.8, item 6).
// - Nada se grava no aparelho: a escolha vale só para a visita.
// As respostas curtas tocam por `tocarResposta(nome)`, de outra ilha, e só com o som ligado.
import { useEffect, useRef, useState } from "react";
import { VOLUME_PADRAO, criarSom, escolherFormato, type Som } from "@/lib/som";

let som: Som | null = null;
/** Toca uma resposta curta (até 300 ms), só com o som ligado; o equivalente visual fica na página. */
export const tocarResposta = (nome: string) => som?.tocar(nome);

export function ChaveDoSom({ ambiente, respostas = [], peca }: { ambiente?: string; respostas?: string[]; peca?: string }) {
  const [disponivel, setDisponivel] = useState(false);
  const [ligado, setLigado] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const [volume, setVolume] = useState(VOLUME_PADRAO);
  const querLigado = useRef(false);

  useEffect(() => {
    setDisponivel("AudioContext" in window && escolherFormato((t) => document.createElement("audio").canPlayType(t)) !== null);
  }, []);

  // A pausa do ambiente, a aba oculta e a peça fora da tela suspendem o contexto.
  useEffect(() => {
    const html = document.documentElement;
    let fora = false;
    const decidir = () => {
      if (!som) return;
      if (html.classList.contains("ambiente-pausado") || document.hidden || fora) som.suspender();
      else if (querLigado.current) som.retomar();
    };
    const mo = new MutationObserver(decidir);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    document.addEventListener("visibilitychange", decidir);
    const alvo = peca ? document.getElementById(peca) : null;
    const io = alvo ? new IntersectionObserver(([e]) => ((fora = !e.isIntersecting), decidir())) : null;
    if (alvo) io?.observe(alvo);
    return () => (mo.disconnect(), io?.disconnect(), document.removeEventListener("visibilitychange", decidir));
  }, [peca]);

  async function alternar() {
    setFalhou(false);
    if (ligado) {
      querLigado.current = false;
      setLigado(false);
      await som?.desligar();
      return;
    }
    querLigado.current = true;
    som ??= criarSom({ ambiente, respostas });
    setCarregando(true);
    try {
      som.mudarVolume(volume);
      await som.ligar();
      setLigado(querLigado.current);
    } catch {
      querLigado.current = false;
      setFalhou(true);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-pressed={ligado}
        aria-busy={carregando || undefined}
        disabled={!disponivel || carregando}
        onClick={alternar}
        className="inline-flex min-h-11 flex-none cursor-pointer items-center gap-2 rounded-full px-4 text-rotulo font-semibold text-foreground/85 transition-[color,background-color,opacity] duration-300 hover:bg-foreground/10 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 aria-pressed:bg-foreground/10 aria-pressed:text-foreground disabled:cursor-default disabled:opacity-50 aria-busy:animate-pulse motion-reduce:aria-busy:animate-none"
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-current">
          <path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5Z" />
          {ligado && <path d="M10.6 5.2a4 4 0 0 1 0 5.6M12.3 3.6a6.3 6.3 0 0 1 0 8.8" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" />}
        </svg>
        Ligar o som
      </button>
      {ligado && (
        <input
          type="range"
          min={0}
          max={1}
          step={0.05}
          value={volume}
          aria-label="Volume do som"
          onChange={(e) => {
            const v = Number(e.currentTarget.value);
            setVolume(v);
            som?.mudarVolume(v);
          }}
          className="h-11 w-24 cursor-pointer accent-current"
        />
      )}
      {falhou && (
        <span role="status" className="text-legenda text-foreground/85">
          O som não carregou.
        </span>
      )}
    </div>
  );
}
