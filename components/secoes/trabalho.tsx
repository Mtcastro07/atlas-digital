import { Envelope, Secao } from "@/components/estrutura";
import { trabalho } from "@/conteudo/site";

import css from "./trabalho.module.css";

/**
 * As quatro etapas como um itinerário (desde a parte AE, 25.11.2026; decisoes.md, item 28, a adição 7): estações da
 * mesma escala de carta do início, com o anel em cada etapa, o dado da etapa (uma visita, 24 h, duas rodadas, 7 a 15
 * dias úteis) em número de exibição, em bronze, e o trecho andado da escala em bronze, que acompanha a rolagem
 * (trabalho.module.css). O dado abre a etapa em toda largura; no leitor de tela, o nome vem primeiro (a ordem do código
 * não mudou). Com o ponteiro, o nome da etapa acende em bronze (a lista que acende: 09-movimento.md, seção 13.2).
 * Até a parte AE, um cronograma em linhas, sem a escala, com o dado em letra de nota; até 16/10, uma linha do tempo de
 * círculos numerados (1 a 4). Desde a parte AE (a adição 17), no tom claro das outras páginas, e não mais no branco puro.
 * O título "Quatro etapas. Nenhuma delas opcional." fica só no nome da região, para leitor de tela: é o mesmo das
 * caixas do início, e aqui o h1 e a régua do prazo já abrem o assunto; as etapas são h2.
 * Desde a parte AK (25.11.2026), a Visita leva a foto de banco da adição 34 (a opção B), com a legenda "Imagem ilustrativa".
 */
export function Trabalho() {
  return (
    <Secao id="trabalho" tom="claro" aria-label={trabalho.titulo.join(" ")}>
      <Envelope>
        <div className={css.itinerario}>
          <div aria-hidden="true" className={css.escala} />
          <div aria-hidden="true" className={css.andado}>
            <i />
          </div>
          {/* O filete de cima, o único da lista na tela p2 (a 9%, o --border da mesa). */}
          <ol data-ancora="lista-das-etapas" data-peca="filete-da-lista" data-papel="display" className="border-t border-border">
            {trabalho.passos.map((passo) => (
              <li key={passo.titulo} className="group grid gap-x-14 gap-y-2 border-b border-border py-8 md:py-10 lg:grid-cols-12 lg:items-baseline">
                {/* h2 com o desenho do h3 (app/globals.css): sem o título da seção, as etapas descem direto do h1. */}
                <h2 className="font-sub text-destaque leading-[1.25] font-medium tracking-[-0.018em] transition-colors duration-300 ease-atlas group-hover:text-accent lg:col-span-3">
                  {passo.titulo}
                </h2>
                {/* A foto da visita (a parte AK; decisoes.md, item 33): no celular, entre o nome e o texto; na mesa, sob o texto. */}
                {passo.foto && (
                  <figure className="mt-4 lg:order-last lg:col-span-6 lg:col-start-7 lg:mt-6 lg:self-start">
                    <picture className={css.duotom}>
                      <source type="image/avif" srcSet={[480, 800, 1200].map((w) => `/o-trabalho/${passo.foto.arquivo}-${w}.avif ${w}w`).join(", ")} sizes="(min-width: 1024px) 560px, calc(100vw - 92px)" />
                      <img
                        src={`/o-trabalho/${passo.foto.arquivo}-800.webp`}
                        srcSet={[480, 800, 1200].map((w) => `/o-trabalho/${passo.foto.arquivo}-${w}.webp ${w}w`).join(", ")}
                        sizes="(min-width: 1024px) 560px, calc(100vw - 92px)"
                        alt={passo.foto.alt}
                        width={1200}
                        height={800}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full rounded-[18px]"
                      />
                    </picture>
                    <figcaption className="mt-2 text-nota text-muted-foreground">{passo.foto.legenda}</figcaption>
                  </figure>
                )}
                <p className="order-first flex flex-wrap items-baseline gap-x-2 lg:col-span-3">
                  <span className="relative font-display text-numero-grande leading-none tracking-titulo whitespace-nowrap text-accent tabular-nums">
                    <span aria-hidden="true" className={css.anel} />
                    {passo.marca.valor}
                  </span>{" "}
                  <span className="text-nota text-muted-foreground">{passo.marca.rotulo}</span>
                </p>
                <p className="mt-2 max-w-[60ch] text-corpo text-muted-foreground lg:col-span-6 lg:mt-0">{passo.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </Envelope>
    </Secao>
  );
}
