import { Celular } from "@/components/aparelho/celular";
import { Envelope, Secao } from "@/components/estrutura";
import { IconeSeta } from "@/components/icones";
import { planos } from "@/conteudo/planos";
import { capa, simulador } from "@/conteudo/site";
import { cn } from "@/lib/utils";

import css from "./destaques.module.css";

const { demonstrativo } = capa;
const site = simulador.sites.find((s) => s.id === demonstrativo.site)!;
const plano = planos.find((p) => p.id === site.plano)!;
/** O celular do demonstrativo: o dos Destaques e, na viagem, o que voa do balcão até ele (a decisão 52; secoes/viagem.tsx).
 *  A tela: 390 e 780 px de largura; a do aparelho é 93,2% dele (a moldura, app/vidro.css). */
export const celularDoDemonstrativo = {
  src: `/simulador/${site.id}-inicio-390.webp`,
  srcSet: `/simulador/${site.id}-inicio-390.webp 390w, /simulador/${site.id}-inicio-780.webp 780w`,
  sizes: "(min-width: 1024px) 239px, 160px",
  // a decisão 49 (27.11.2026, o item 1 do fechamento): a tela desce pela página inteira da demo e volta, sozinha
  pagina:
    site.id === "barbearia"
      ? { src: "/simulador/barbearia-pagina-390.webp", srcSet: "/simulador/barbearia-pagina-390.webp 390w, /simulador/barbearia-pagina-780.webp 780w", altura: 4971 }
      : undefined,
};
/** A âncora de cada fato, pelo número (a tela 02: fato-10, fato-0; fato-1 e fato-2 saíram na parte AC). */
const ancoraDo = (valor: string) => `fato-${valor}`;

/**
 * Logo abaixo da capa, os destaques — o padrão de execução em fatos verificáveis, primeiro na ordem do argumento da
 * ata (IV.1) — e, ao lado, a prova: um site de nicho no celular, parado, com a legenda como etiqueta. O aparelho e a
 * legenda são um vínculo só, para o site, em nova aba.
 * Desde 19.11.2026 (a tela 02; o contrato da construção, seção 4.2): os quatro fatos (D8; até então, só os dois
 * primeiros, para não repetir as marcas dos Passos), com o número em exibição (100 px) e a frase a 40 px, numa
 * composição (data-papel="composicao"); a régua do meridiano de Niterói, com o ponto de bronze no fato que fala do
 * lugar; a carta, uma mancha navy a 4,5% (public/carta/02-destaques.svg); o demonstrativo passa à Barbearia Santa Rosa
 * (a T4), com uma sombra só. Sai o letreiro dos nichos (o arquivo dele, apagado na integração): o pé da cena
 * fica vazio, o caminho do ponto até o trilho dos Passos. Com o motor ligado (ilhas/carta-viva.tsx), a carta e o ponto
 * da régua são os do canvas e do ponto único; parado, os desta página.
 * No celular, desde 23.11.2026 (N7.2, a parte K; a tela m02): a régua na margem, com o ponto que desce por ela e para em
 * cada número (ilhas/meridiano.tsx), o número no degrau de exibição do celular (64 px) e a carta recortada.
 * Desde a parte AC (25.11.2026; decisoes.md, item 27; a crítica A, P2-3): dois fatos, o 10 e o 0. O "1" (a visita) e o "2"
 * (as rodadas) repetiam os Passos; o ponto de bronze da régua passa ao primeiro fato que fica, o "10".
 */
export function Destaques() {
  return (
    <Secao id="destaques" aria-label="Destaques" tom="claro" mapa={1} data-carta-cena="destaques" data-meridiano-cena className={css.secao}>
      <img src="/carta/02-destaques.svg" alt="" width={1440} height={900} loading="lazy" data-carta="carta" className={cn("lg:block", css.carta)} />
      {/* No celular, desde a parte U, o ponto que desce a régua é o do trilho (secoes/passos.tsx): uma linha só, da capa ao pé de O trabalho. */}
      <Envelope className={cn("grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16", css.envelope)}>
        {/* A régua: o meridiano finíssimo, de 40 a 700, e o ponto de bronze à altura do primeiro fato, o "10" (a parte AC). */}
        <svg data-ancora="regua" viewBox="0 0 400 790" width={400} height={790} aria-hidden="true" className={cn("hidden lg:block", css.regua)}>
          <g data-peca="regua" stroke="#0f2a47" fill="none">
            <path strokeOpacity=".3" strokeWidth=".6" d="M168 40V700" />
          </g>
          <g data-carta="ponto-da-regua" transform="translate(168 242.2)">
            <circle data-peca="regua" r="13" fill="none" stroke="#8a5a24" strokeOpacity=".5" strokeWidth="1.6" />
            <circle r="4.7" fill="#8a5a24" />
          </g>
        </svg>
        <ul
          data-ancora="fatos"
          data-papel="composicao"
          className={cn("max-w-[24ch] space-y-5 font-sub text-titulo leading-[1.1] font-medium tracking-[-0.03em] text-balance md:space-y-6", css.fatos)}
        >
          {capa.destaques.map((d) => (
            <li key={d.rotulo} data-ancora={ancoraDo(d.valor)}>
              <span data-peca="numero" data-meridiano-parada className={cn("font-display text-accent tabular-nums", css.numero)}>
                {d.valor}
              </span>{" "}
              <span data-peca="frase" className={css.frase}>
                {d.rotulo}.
                {/* O que se verifica, em nota (16/10, Impeccable: "10 blocos" sozinho é jargão da casa). */}
                {"detalhe" in d && " "}
                {"detalhe" in d && (
                  <span className={cn("mt-3 block max-w-[44ch] font-sans text-corpo font-normal tracking-normal text-balance text-muted-foreground", css.detalhe)}>
                    {d.detalhe}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>

        <figure data-ancora="demonstrativo" className={cn("hv-cartao hv-cartao-aparelho relative flex flex-wrap items-end gap-x-5 gap-y-5 lg:w-64 lg:flex-col lg:items-start", css.demonstrativo)}>
          {/* o alvo do celular que voa do balcão no fim da viagem (a decisão 52; o motor o acha por [data-ancora="demonstrativo"] .vd-aparelho) */}
          <Celular {...celularDoDemonstrativo} alt={demonstrativo.descricao} className={cn("w-[172px] flex-none lg:w-full", css.aparelho)} />
          <figcaption data-ancora="legenda-demonstrativo" className={cn("min-w-0 grow basis-36 text-nota text-muted-foreground lg:basis-auto", css.legenda)}>
            {/* O vínculo cobre a figura inteira (o ::after: o alvo é o aparelho e a legenda); a resposta é a do
                vínculo com seta. O anel do foco também é o da figura inteira, no ::after (a parte AA: no nome em duas linhas, ele se
                partia em dois retângulos). Em linha, para a seta seguir a última palavra quando o nome quebra. Com ponteiro fino
                (os hovers refinados, app/movimento.css), a tela aproxima dentro do aparelho, e o nome e a seta ficam. */}
            <a href={site.caminho} target="_blank" rel="noopener noreferrer" className="group/demo font-semibold text-foreground no-underline after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring focus-visible:after:outline-solid">
              <span className="transition-colors duration-300 group-hover/demo:text-accent group-active/demo:text-accent group-active/demo:duration-120 lg:rounded-full lg:transition-none">
                {site.nome}
              </span>
              <IconeSeta className={cn("ml-1.5 inline-block size-3.5 align-[-0.125em] text-accent transition-transform duration-300 group-hover/demo:translate-x-0.5", css.seta)} />
              <span className="sr-only"> ({simulador.novaAba})</span>
            </a>{" "}
            <span className={cn("mt-1 block", css.sobre)}>
              {site.nicho}, plano {plano.nome}. {demonstrativo.aviso}
            </span>
          </figcaption>
        </figure>
      </Envelope>
    </Secao>
  );
}
