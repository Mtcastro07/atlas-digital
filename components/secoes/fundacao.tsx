import Link from "next/link";
import { Fragment } from "react";

import { Envelope, Orbe, Secao } from "@/components/estrutura";
import { IconeSeta, IconeWhatsApp } from "@/components/icones";
import { Lide, Titulo } from "@/components/tipografia";
import { buttonVariants } from "@/components/ui/button";
import { acaoOrcamento, falarNoWhatsApp, fundacao, mensagens } from "@/conteudo/site";
import { cn } from "@/lib/utils";
import { linkWhatsApp } from "@/lib/whatsapp";

import css from "./fundacao.module.css";

/**
 * A condição de fundação. No início, num bloco com filete de bronze,
 * centrado: o rótulo, o título, o lide, os três termos numa frase e as
 * duas ações. Da branchCto: no hover, a aresta acende e um orbe de bronze
 * segue o ponteiro. A ação fica com o hover do sistema, como toda
 * "Montar orçamento" (desde 16/10). Por dentro, o padrão dos cartões,
 * 32/40 px. O orbe e o filete a 45% do bronze saíram em 03/10 pela regra 3
 * das Diretrizes de Design Premium e voltaram no mesmo dia, a pedido do
 * usuário: são parte da identidade do site.
 * `extrato`: em Planos, a outra composição (desde 14/10, o crítico de
 * fora): sem o bloco e sem o orbe, alinhada à esquerda, com o lide e as
 * ações de um lado e os três termos numa coluna de linhas do outro, como
 * num extrato, com os números no degrau dos números; no hover, o número da
 * linha acende em bronze (a lista que acende: 09-movimento.md, seção
 * 13.2). Desde 16/10, na névoa, entre o navy da escada e o da próxima
 * página (até então, no navy, colada à escada: duas cenas seguidas no mesmo
 * tom).
 * Até 16/10, os termos também eram números grandes no início, com três
 * globos da marca ao lado do "3", um por contrato: o mesmo "50% · 12 meses
 * · 3" nas duas páginas, o número com legenda em série (L2) e a assinatura
 * usada como ícone de contagem (o crítico de fora). No início, ficaram numa
 * frase; os números grandes, só no extrato, que é o detalhe.
 * No início, desde 19.11.2026 (a tela 09; o contrato da construção, seção 4.5): na mesa, a cena de 900 px numa camada
 * de fundo vazia (a luz da tela 04), o quadro com a borda creme a 9% no lugar do filete de bronze, a sombra do quadro;
 * o rótulo numa pílula com o ponto de bronze; os termos sem o filete; as ações no tamanho da tela (mesa-17). No
 * ponteiro, a aresta e o orbe acendem em creme, nunca em bronze (D11, decidida pelo condutor), pelas variáveis locais
 * --aresta-acesa e --orbe (fundacao.module.css; .vd-luz e .vd-orbe não mudam). No `extrato`, o sistema: um filete só
 * por linha, a 9% (sai a borda de baixo da lista), sem mudar o leiaute. A assinatura não muda (/planos a usa).
 * `destino`: para onde vai "Montar orçamento" (no início, o montador da
 * própria página). Desde 03/10 também no início, logo depois do montador
 * (pedido do usuário): a escassez, que é verdadeira, junto da decisão de
 * preço.
 * No celular, desde 23.11.2026 (N7.2, a parte K; a tela m05): sem o quadro, a cena navy de borda a borda, o texto à
 * esquerda, o rótulo na pílula com o ponto, os termos numa frase e as duas ações na largura (o WhatsApp em contorno).
 */
export function Fundacao({ extrato = false, destino = acaoOrcamento.destino }: { extrato?: boolean; destino?: string }) {
  const acoes = (
    <div className={cn("mt-12 flex flex-wrap items-center gap-x-8 gap-y-4", !extrato && "justify-center")}>
      {destino.startsWith("#") ? (
        <a href={destino} className={buttonVariants({ size: "lg" })}>
          {acaoOrcamento.rotulo}
        </a>
      ) : (
        <Link href={destino} className={buttonVariants({ size: "lg" })}>
          {acaoOrcamento.rotulo}
        </Link>
      )}{" "}
      <a href={linkWhatsApp(mensagens.contato)} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "link", size: "link" })}>
        {falarNoWhatsApp}
        <IconeSeta className="size-3.5" />
        {/* O aviso da aba nova, só para o leitor de tela (16-acessibilidade, seção 5; 14.11.2026). */}
        <span className="sr-only">, abre em nova aba</span>
      </a>
    </div>
  );

  if (extrato)
    return (
      <Secao id="fundacao" tom="claro">
        <Envelope>
          <p className="text-rotulo font-semibold text-accent">{fundacao.rotulo}</p>
          {/* no celular, as duas linhas num texto só, equilibrado: em linhas fixas, "contratos" ficava sozinho a 390 (a rodada 5, item 14) */}
          <Titulo linhas={fundacao.titulo} className="mt-3.5 max-sm:[&>span]:inline" />
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Um número só, grande (a adição 10; decisões 28 e 29, 25.11.2026): "50%", e os outros dois termos numa frase
                logo abaixo, com as palavras de conteudo/site.ts. Até então, a fileira "50% · 12 meses · 3". Primeiro no
                código (e na leitura); na mesa, na coluna da direita. */}
            <div data-ancora="numero-da-fundacao" className="self-start lg:col-span-5 lg:col-start-8 lg:row-start-1">
              <p className={css.numero}>
                <span data-papel="display" className="font-display tracking-titulo text-accent tabular-nums">{fundacao.termos[0].valor}</span>
                <span className="mt-2 block text-destaque font-semibold">{fundacao.termos[0].rotulo}</span>
              </p>
              <p className="mt-3 max-w-[36ch] text-corpo text-muted-foreground">
                {fundacao.termos
                  .slice(1)
                  .map((t) => `${t.valor}\u00a0${t.rotulo}`)
                  .join(" e ")}
                .
              </p>
            </div>
            <div className="lg:col-span-7 lg:row-start-1">
              <Lide className="max-w-[52ch]">{fundacao.lide}</Lide>
              {acoes}
            </div>
          </div>
        </Envelope>
      </Secao>
    );

  // O início (a tela 09; o contrato da construção, seção 4.5): as ações do quadro, com o tamanho da tela (mesa-17).
  const acoesDoQuadro = (
    <div data-ancora="fundacao-acoes" className={cn("mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4", css.acoes)}>
      {destino.startsWith("#") ? (
        <a href={destino} data-peca="acao" className={buttonVariants({ size: "mesa-17" })}>
          {acaoOrcamento.rotulo}
        </a>
      ) : (
        <Link href={destino} data-peca="acao" className={buttonVariants({ size: "mesa-17" })}>
          {acaoOrcamento.rotulo}
        </Link>
      )}{" "}
      {/* No celular (a tela m05), o vínculo vira a pílula de contorno com o ícone, na largura, no peso da ação. */}
      <a href={linkWhatsApp(mensagens.contato)} target="_blank" rel="noopener noreferrer" data-peca="vinculo" className={cn(buttonVariants({ variant: "link", size: "link" }), css.vinculo)}>
        <IconeWhatsApp className="size-4.5 lg:hidden" />
        {falarNoWhatsApp}
        <IconeSeta className="size-3.5 max-lg:hidden" />
        {/* O aviso da aba nova, só para o leitor de tela (16-acessibilidade, seção 5; 14.11.2026). */}
        <span className="sr-only">, abre em nova aba</span>
      </a>
    </div>
  );

  const ultimo = fundacao.termos.length - 1;
  return (
    <Secao id="fundacao" tom="escuro" mapa={4} className={css.secao}>
      <div data-ancora="fundacao-cena" aria-hidden="true" className={cn("hidden lg:block", css.cena)} />
      <Envelope className={css.envelope}>
        <div data-ancora="quadro" className={cn("vd-luz rounded-xl border border-primary/45 bg-card p-8 text-center md:p-10", css.quadro)}>
          <Orbe />
          {/* O selo diz o fato (T9; decisões 28 e 29, 25.11.2026); até então, "Condição de fundação", que fica em /planos. */}
          <p data-peca="rotulo-da-fundacao" className={cn("text-rotulo font-semibold text-accent", css.rotulo)}>
            {fundacao.selo}
          </p>
          <Titulo linhas={fundacao.titulo} className={cn("mx-auto mt-3.5 max-sm:[&>span]:inline", css.titulo)} />
          <Lide className={cn("mx-auto mt-8 max-w-[52ch]", css.lide)}>{fundacao.lide}</Lide>
          {/* Os três termos numa frase, no corpo do lide: "50% de desconto na criação, 12 meses (...) e 3 contratos (...)". */}
          <p data-ancora="termos" className={cn("mx-auto mt-10 max-w-3xl border-t border-border pt-10 font-sub text-destaque tracking-sub", css.termos)}>
            {fundacao.termos.map((t, i) => (
              <Fragment key={t.rotulo}>
                {i > 0 && (i === ultimo ? " e " : ", ")}
                {/* O número não se separa da palavra seguinte (o WebKit quebrava "12 / meses"; a parte AA). */}
                {/* Na cor do texto, e não no bronze (a adição 29; decisões 28 e 29, 25.11.2026): o bronze se repetia nos números do início. */}
                <strong className="font-semibold text-foreground tabular-nums">{t.valor}</strong>{"\u00a0"}{t.rotulo}
              </Fragment>
            ))}
            .
          </p>
          {acoesDoQuadro}
        </div>
      </Envelope>
    </Secao>
  );
}
