"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { IconeMenu } from "@/components/icones";
import { BarsSpinner } from "@/components/ui/spell/bars-spinner";
import { quandoOcioso } from "@/lib/ocioso";

type Item = { id: string; rotulo: string; caminho: string };

// O painel (Sheet do shadcn, sobre o Dialog do Base UI) não entra no
// script inicial. No celular, o código carrega com o navegador ocioso e o
// painel monta fechado; na mesa, onde o gatilho fica oculto, só no primeiro
// sinal de intenção (ponteiro sobre o gatilho, toque começando, foco), e o
// painel monta no clique. Até 28.11.2026 (a parte BO), também no celular só
// na intenção: a avaliação do pedaço (~90 ms com a CPU 4×) e o primeiro
// desenho do painel (~55 ms) caíam no quadro do toque, e a abertura perdia
// 4 a 7 batidas (a régua dos quadros, o gesto "menu").
// O estado de carregamento (regra 4 das diretrizes) fica no gatilho: se o
// código ainda não chegou no toque (rede lenta), o gatilho espera à vista
// (aria-busy, com as barras de espera no lugar do ícone) e o painel abre
// quando ele chega. Um esqueleto do painel, no lugar, seria trocado pelo
// painel de verdade com a entrada dele (desce do topo e se acende), e a
// abertura se repetiria. Se o código não chegar, o toque faz o que faz sem
// script: leva ao índice do rodapé. Até 03/10, o toque ficava sem resposta.
// O painel carregado fica numa variável e monta direto, sem next/dynamic: o
// lazy suspendia a primeira abertura, e o React segura a revelação de um
// Suspense (até 300 ms, mais o lote da renderização) — o painel aparecia
// ~600 ms depois do toque, mesmo com o código já baixado (14/10).
let PainelMenu: typeof import("@/components/ilhas/painel-menu").default | null = null;
const importarPainel = () =>
  import("@/components/ilhas/painel-menu").then((modulo) => {
    PainelMenu = modulo.default;
    return modulo;
  });
const preCarregar = () => void importarPainel().catch(() => undefined);
const semInscricao = () => () => {};

/**
 * Gatilho do menu no celular. É um vínculo para o índice do rodapé
 * (#indice), não um botão: sem script, ou antes de ele chegar num
 * aparelho lento, o toque leva ao índice; com script, abre o painel.
 */
export function MenuCelular({
  itens,
  marca,
  acao,
}: {
  itens: Item[];
  marca?: React.ReactNode;
  acao: { rotulo: string; destino: string };
}) {
  const [aberto, setAberto] = useState(false);
  const [montado, setMontado] = useState(false);
  const [esperando, setEsperando] = useState(false);
  // Hidratado, o vínculo age como botão (16/10, Impeccable): o papel de botão e a barra de espaço, que antes rolava a
  // página. No servidor e sem script, continua vínculo para o índice do rodapé.
  const hidratado = useSyncExternalStore(semInscricao, () => true, () => false);
  // No ocioso, o celular carrega o painel e o monta fechado (oculto): o primeiro toque só o abre, sem avaliar o pedaço
  // nem desenhar o painel pela primeira vez (~55 ms com a CPU 4×). O gatilho é lg:hidden: na mesa, nada a preparar.
  useEffect(() => {
    if (!matchMedia("(max-width: 63.999rem)").matches) return;
    return quandoOcioso(() => void importarPainel().then(() => setMontado(true), () => undefined));
  }, []);

  const abrir = () => {
    setMontado(true);
    setAberto(true);
  };

  return (
    <>
      <a
        href="#indice"
        role={hidratado ? "button" : undefined}
        aria-haspopup="dialog"
        aria-expanded={aberto}
        aria-busy={esperando || undefined}
        onPointerEnter={preCarregar}
        onPointerDown={preCarregar}
        onFocus={preCarregar}
        onKeyDown={(evento) => {
          if (evento.key !== " ") return;
          evento.preventDefault();
          evento.currentTarget.click();
        }}
        onClick={(evento) => {
          evento.preventDefault();
          if (PainelMenu) return abrir();
          setEsperando(true);
          importarPainel().then(
            () => {
              setEsperando(false);
              abrir();
            },
            () => {
              setEsperando(false);
              window.location.hash = "indice";
            }
          );
        }}
        className="inline-flex min-h-[44px] items-center gap-[6px] rounded-full px-[12px] text-nota font-semibold text-foreground no-underline transition-colors duration-300 hover:bg-foreground/10 lg:hidden"
      >
        {/* Com a letra a 200% a 390 px, o rótulo recolhe e fica para o leitor de tela: a pílula não cabia na tela (16/10). */}
        <span className="@max-[18rem]:sr-only">Menu</span>
        {/* Esperando o painel: as barras do Spell UI no lugar do ícone (03/10). */}
        {esperando ? <BarsSpinner tamanho={18} className="mx-px" /> : <IconeMenu className="size-[20px]" />}
      </a>
      {montado && PainelMenu && <PainelMenu aberto={aberto} aoMudar={setAberto} itens={itens} marca={marca} acao={acao} />}
    </>
  );
}
