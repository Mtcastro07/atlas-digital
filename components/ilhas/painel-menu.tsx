"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { IconeWhatsApp } from "@/components/icones";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { contato } from "@/conteudo/contato";
import { linkWhatsApp } from "@/lib/whatsapp";

import css from "./painel-menu.module.css";

type Props = {
  aberto: boolean;
  aoMudar: (aberto: boolean) => void;
  itens: { id: string; rotulo: string; caminho: string }[];
  /** O logotipo, desenhado no servidor (components/secoes/cabecalho.tsx). */
  marca?: React.ReactNode;
  /** A ação do orçamento, vinda do servidor: importar conteudo/site.ts levava as frases da página a este pedaço sob demanda (14.11.2026). */
  acao: { rotulo: string; destino: string };
};

// A entrada das linhas é resposta a um toque, não abertura de página: 560 ms, e não os 1.100 ms do mov-entra, num
// escalonamento de 30 ms; a última ação assenta em ~0,8 s (até 14/10, em ~1,5 s; 09-movimento.md, seção 11, item 2).
const atraso = (ms: number) => ({ "--atraso": `${ms}ms`, animationDuration: "560ms" }) as React.CSSProperties;

/**
 * Menu do celular: o vidro escuro desce do topo e cobre a tela inteira,
 * com a marca no alto e as sete páginas, cada uma numa linha; a da página
 * aberta, em bronze. Até 16/10, numeradas de 00 a 06, como as portas e o
 * pé das páginas: a numeração em série, em páginas que não são sequência
 * (as marcas L5 e T2; o crítico de fora). As linhas entram em sequência ao abrir. No pé, a ação
 * do orçamento e o WhatsApp. Carregado sob demanda por MenuCelular.
 * Na escala (regra 1): o nome no degrau dos números (24 px no celular; até
 * 03/10, 25,6 px). Onde há ponteiro, o nome
 * se acende em bronze no hover, como o da página aberta (até 03/10, não
 * respondia). A rolagem da lista tem 8 px de folga em cima e embaixo: o
 * anel de foco da primeira e da última linha não é cortado por ela.
 * Desde 23.11.2026 (N7.2, a parte K; a tela m01): sem os filetes entre as linhas; o nome em Archivo 500, a 27,6 px, em
 * linhas de 58; a página aberta em bronze, com o ponto, que pousa por último; o painel desce 8 px (e não 40) e acende em
 * 300 ms, e fecha em 230; o "Fechar" no anel de 44 px, dentro da área segura; as duas ações a 52 px.
 */
export default function PainelMenu({ aberto, aoMudar, itens, marca, acao }: Props) {
  const fechar = () => aoMudar(false);
  const caminho = usePathname();
  const paginas = [{ id: "inicio", rotulo: "Início", caminho: "/" }, ...itens];

  // Com o menu aberto, o <main> sai da árvore de acessibilidade e do foco (16/10, Impeccable). O Base UI esconde os
  // irmãos do painel com aria-hidden, mas poupa o <main> por causa das regiões aria-live dele (a nota da escada, o
  // montador), que ficavam lidas por trás do menu.
  useEffect(() => {
    const main = document.querySelector("main");
    if (!aberto || !main) return;
    main.inert = true;
    return () => {
      main.inert = false;
    };
  }, [aberto]);

  return (
    <Sheet open={aberto} onOpenChange={aoMudar}>
      <SheetContent
        side="top"
        keepMounted
        data-tom="escuro"
        aria-modal="true"
        className={`vd-vidro gap-0 border-x-0 border-t-0 pr-[env(safe-area-inset-right)] pl-[env(safe-area-inset-left)] pt-[max(0.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] duration-300 ease-atlas data-[side=top]:h-dvh ${css.painel}`}
      >
        <div className="flex min-h-15 items-center px-6" aria-hidden="true">
          {marca}
        </div>
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav aria-label="Menu" className="mt-4 flex-1 overflow-y-auto px-6 py-2">
          <ul>
            {paginas.map((item, i) => (
              <li key={item.id} className="mov-entra" style={atraso(40 + Math.min(i, 5) * 30)}>
                <Link
                  href={item.caminho}
                  // O início não é pré-buscado: a pré-busca traria as imagens da capa.
                  prefetch={item.caminho === "/" ? false : undefined}
                  onClick={fechar}
                  aria-current={caminho === item.caminho ? "page" : undefined}
                  className="group relative flex min-h-[58px] items-center no-underline aria-[current=page]:pl-[26px]"
                >
                  {caminho === item.caminho && <span aria-hidden="true" className={css.ponto} />}
                  <span className="font-sub text-[1.725rem] leading-tight font-medium tracking-[-0.02em] text-foreground transition-colors duration-300 group-hover:text-accent group-aria-[current=page]:text-accent">
                    {item.rotulo}
                  </span>
                  {/* O número da página no percurso, o mesmo da abertura dela (a adição 27; decisões 28 e 29, 25.11.2026). Só
                      desenho: o nome do vínculo fica o da página. O início não tem número. */}
                  {i > 0 && (
                    <span aria-hidden="true" className={css.contador}>
                      {String(i).padStart(2, "0")} / {String(itens.length).padStart(2, "0")}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {/* As duas ações a 52 px, com a letra de 16 px a 390 que desce até 14 nas telas estreitas: no grande (text-corpo,
            03/10), "WhatsApp (21) 96801-4926" passava da largura a 320 px. */}
        <div className="mov-entra grid gap-2.5 px-6 pt-6" style={atraso(40 + 6 * 30)}>
          <Link href={acao.destino} onClick={fechar} className={buttonVariants({ className: `w-full ${css.acao}` })}>
            {acao.rotulo}
          </Link>
          <a href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "outline", className: `w-full ${css.acao}` })}>
            <IconeWhatsApp className="size-4.5" />
            WhatsApp {contato.telefone}
            {/* O aviso da aba nova, só para o leitor de tela (16-acessibilidade, seção 5; 14.11.2026). */}
            <span className="sr-only">, abre em nova aba</span>
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
