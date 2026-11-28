import { Envelope, Secao } from "@/components/estrutura";
import { Titulo } from "@/components/tipografia";
import { quemFaz } from "@/conteudo/site";
import { cn } from "@/lib/utils";

import css from "./historia.module.css";

/**
 * A história do Atlas (pedido do usuário, 01/10): da sala de aula da UFF
 * ao balcão do comércio de Niterói, em quatro capítulos. Cada capítulo é
 * uma linha da página: o número em bronze num círculo, o título e o texto,
 * com o fio que liga um ao outro. Na página "O Atlas", entre a abertura e
 * os sócios. Na escala desde 03/10 (regra 2): círculos de 36 px (48 px a
 * partir de 768 px), a coluna do tamanho do círculo (auto) e o fio no eixo
 * deles, a 18 e a 24 px da borda (até 03/10, medidas de 2,3 e 3,2 rem). O
 * fio em degradê, que se apaga embaixo, e o aro cheio dos círculos saíram
 * em 03/10 pela regra 3 das Diretrizes de Design Premium e voltaram no
 * mesmo dia, a pedido do usuário: são parte da identidade do site.
 * Os títulos dos capítulos no degrau dos números (24 a 36 px): no do lide
 * (18 a 21 px), mal se destacariam do texto de 17 px.
 * Com o ponteiro, o círculo do capítulo sob ele se enche de bronze (a
 * lista que acende: 09-movimento.md, seção 13.2; desde 16/10, quando a cena
 * não respondia à mão: o crítico de fora). Desde 16/10, é a única linha do
 * tempo de círculos do site: as etapas de O trabalho, a página anterior do
 * percurso, viraram um cronograma em linhas.
 * No celular, desde a parte D (24.11.2026; a proposta dos críticos de fora, aceita pelo condutor): os círculos saem, e os
 * capítulos viram estações sobre uma linha, como o meridiano dos Passos do início (passos.module.css): o traço fino com a
 * graduação e a estação vazada com o traço da hora. Parado: aqui nada anda. Desde a parte AA (25.11.2026; decisões 11 e
 * 23), sem o número pequeno antes do título: a estação é o ponto, como a decisão pediu.
 */
export function Historia() {
  const { historia } = quemFaz;
  return (
    <Secao aria-labelledby="historia" tom="claro">
      <Envelope>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-rotulo font-semibold text-accent">{historia.rotulo}</p>
            <Titulo id="historia" linhas={historia.titulo} className="mt-4" />
          </div>
          <ol className={cn("relative lg:col-span-7 lg:col-start-6", css.lista)}>
            <span aria-hidden="true" className="absolute top-3 bottom-3 left-4.5 hidden w-px bg-gradient-to-b from-accent via-accent/40 to-transparent md:left-6 lg:block" />
            <span aria-hidden="true" className={css.fio} />
            {historia.capitulos.map((capitulo) => (
              <li key={capitulo.numero} className={cn("group relative grid grid-cols-[auto_1fr] gap-x-6 pb-14 last:pb-0 md:gap-x-9", css.capitulo)}>
                {/* Na mesa, desde a decisão 49 (27.11.2026, o item 10 da rodada 4), o ponto no lugar do número, como no
                    celular: o anel de 17 px no meio do lugar do antigo círculo (48 px), que segura o texto onde estava. */}
                <span aria-hidden="true" className="relative z-10 hidden size-9 place-items-center md:size-12 lg:grid">
                  <span className="size-[17px] rounded-full border-[1.5px] border-accent bg-background transition-colors duration-300 ease-atlas group-hover:bg-primary" />
                </span>
                {/* O recuo de cima põe a primeira linha do título no meio do círculo. */}
                <div className="pt-1 md:pt-1.5">
                  <h3 className="text-numero">{capitulo.titulo}</h3>
                  <p className="mt-4 max-w-[58ch] text-corpo text-muted-foreground">{capitulo.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Envelope>
    </Secao>
  );
}
