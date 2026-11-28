import Link from "next/link";

import { Envelope, Secao } from "@/components/estrutura";
import { IconeSeta } from "@/components/icones";
import { Titulo } from "@/components/tipografia";
import { buttonVariants } from "@/components/ui/button";
import { passosDoInicio, trabalho } from "@/conteudo/site";
import { cn } from "@/lib/utils";

import css from "./passos.module.css";

/**
 * O trabalho, no início: as quatro etapas, com o número, o título, o texto e a marca de cada uma (1 visita, 24 h,
 * 2 rodadas, 7 a 15 dias úteis). O detalhe — a régua do prazo — fica na página O trabalho. Depois da capa e dos
 * destaques, antes do preço: o valor vem antes do preço (Karmarkar, Shiv e Knutson, 2015).
 * Desde 22.11.2026 (a parte R; o esboço A da mesa 5, "o itinerário de traço único", escolhido pelo condutor): na mesa,
 * sem cartões. Uma linha só entra pelo alto da cena na vertical da régua dos Destaques, vira o canto e o paralelo
 * graduado, com as quatro estações nomeadas (o número e o título sobre a linha, na própria estação), e sai pelo pé. As
 * quatro etapas são colunas sobre o paralelo, e o rótulo e o título da seção ficam à vista, como no esboço. Com o motor
 * ligado (ilhas/carta-viva.tsx), o ponto de bronze anda sobre a linha, para em cada estação, e o trecho andado fica em
 * bronze; parado, o traço inteiro na tinta apagada, as colunas acesas, o 01 em bronze e o ponto na 01.
 * No celular, desde 23.11.2026 (N7.2, a parte K; a tela m03-a, "o meridiano", a variante escolhida): sem cartões e sem
 * nada preso (saem as caixas que se empilhavam). O mesmo traço, em pé, na margem (x = 24), continuação da régua dos
 * Destaques; as quatro estações descem por ele, com a marca à frente; o ponto desce com a rolagem, para em cada estação
 * e o trecho andado fica em bronze (ilhas/meridiano.tsx); parado, o ponto na 01.
 */
export function Passos() {
  return (
    <Secao id="trabalho" tom="escuro" mapa={2} data-carta-cena="passos" data-meridiano-cena className={css.secao}>
      <div data-ancora="passos-cena" aria-hidden="true" className={cn("hidden lg:block", css.cena)} />
      <img src="/carta/04-passos.svg" alt="" width={1440} height={900} loading="lazy" data-carta="carta" className={cn("lg:block", css.carta)} />
      {/* O meridiano do celular (a tela m03-a): desde a parte Y, a escala gráfica (o filete duplo alternado e a graduação). */}
      <div aria-hidden="true" className={cn("lg:hidden", css.meridiano)} />
      {/* O trilho do celular (a parte U, 24.11.2026; decisoes.md, item 15): uma linha só, de logo abaixo do globo da capa
          ao pé desta cena, com o trecho andado em bronze e o ponto na linha de leitura (55% da tela), presos por sticky
          (a rolagem do próprio navegador os move: fluidos na ida e na volta, sem script por quadro). O alto e a altura vêm
          do DOM (ilhas/meridiano.tsx). */}
      <div data-trilho aria-hidden="true" className={cn("lg:hidden", css.trilho)}>
        <div className={css.trilhoAndado}>
          <i />
        </div>
        {/* a marca de posição (a parte Y): o anel com o centro cheio e os quatro rumos, como a do navegador na carta */}
        <svg className={css.trilhoPonto} viewBox="-14 -14 28 28">
          <circle r="6.5" fill="none" stroke="#b07a3a" strokeWidth="1.4" />
          <circle r="2.6" fill="#b07a3a" />
          <path d="M0-13.5V-9M0 9V13.5M-13.5 0H-9M9 0H13.5" stroke="#b07a3a" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
      {/* O traço: a linha apagada (as retas e os dois cantos), a graduação, a luz baixa, o trecho andado em bronze (as retas
          por escala, os cantos por opacidade), as estações com o miolo de passagem e o ponto parado na 01. A geometria vem
          das variáveis da seção (passos.module.css); o motor a mede no DOM. */}
      <div data-ancora="paralelo" aria-hidden="true" className={cn("hidden lg:block", css.traco)}>
        <i data-carta="entrada" className={cn(css.reta, css.v1)} />
        <svg className={cn(css.canto, css.c1)} viewBox="0 0 42 42">
          <path d="M1 1A40 40 0 0 0 41 41" fill="none" stroke="#f3efec" strokeOpacity=".22" />
        </svg>
        <i data-carta="paralelo" className={cn(css.reta, css.h)} />
        <svg className={cn(css.canto, css.c2)} viewBox="0 0 42 42">
          <path d="M1 1A40 40 0 0 1 41 41" fill="none" stroke="#f3efec" strokeOpacity=".22" />
        </svg>
        <i className={cn(css.reta, css.v2)} />
        <i className={css.graduacao} />
        <i data-carta="luz" className={css.luz} />
        <i data-carta="andado" className={cn(css.andado, css.v1)} />
        <svg data-carta="andado" className={cn(css.canto, css.c1, css.cantoAndado)} viewBox="0 0 42 42">
          <path d="M1 1A40 40 0 0 0 41 41" fill="none" stroke="#d9a76b" strokeWidth="1.5" />
        </svg>
        <i data-carta="andado" className={cn(css.andado, css.h)} />
        <svg data-carta="andado" className={cn(css.canto, css.c2, css.cantoAndado)} viewBox="0 0 42 42">
          <path d="M1 1A40 40 0 0 1 41 41" fill="none" stroke="#d9a76b" strokeWidth="1.5" />
        </svg>
        <i data-carta="andado" className={cn(css.andado, css.v2)} />
        {trabalho.passos.map((passo) => (
          <span key={passo.titulo} data-estacao-do-trilho className={css.estacao}>
            <i data-carta="passagem" />
          </span>
        ))}
        <svg data-carta="ponto-do-trilho" className={css.pontoParado} viewBox="-14 -14 28 28">
          <circle r="13" fill="none" stroke="#d9a76b" strokeOpacity=".5" strokeWidth="1.6" />
          <circle r="4.7" fill="#d9a76b" />
        </svg>
      </div>
      <Envelope className={css.envelope}>
        <div className={cn("text-center", css.cabeca)}>
          <p className="text-rotulo font-semibold text-accent">{passosDoInicio.rotulo}</p>
          <Titulo linhas={trabalho.titulo} className="mx-auto mt-3.5" />
        </div>
        <ol data-ancora="pilha" data-carta="pilha" data-papel="display" className={cn("mx-auto mt-16 max-w-4xl md:mt-20", css.pilha)}>
          {trabalho.passos.map((passo, i) => (
            <li key={passo.titulo} data-ancora={`passo-${i + 1}`} className={css.cartao}>
              <div data-carta="bloco" className={css.bloco}>
                <h3 className={cn("mt-3 mb-2 text-destaque", css.titulo)}>
                  {/* Sem o 01 a 04 (a parte AB; decisões.md, item 25, a adição 22): o dado da etapa (1, 24 h, 2, 7 a 15), sobre a
                      estação, já é o marco da escala, e o número de ordem a numerava de novo. O título na tinta apagada, com a
                      camada creme por cima, só desenho (aria-hidden), que o motor acende por opacidade. */}
                  <span className={css.tit}>
                    {passo.titulo}
                    <b data-carta="tinta" aria-hidden="true" className="hidden">
                      {passo.titulo}
                    </b>
                  </span>
                </h3>
                <p data-peca="texto-do-passo" data-carta="texto" className={cn("max-w-[52ch] text-corpo text-muted-foreground", css.texto)}>
                  {passo.texto}
                </p>
              </div>
              <p data-carta="marca" className={cn("mt-6 md:mt-0 md:text-right", css.marca)}>
                <span data-meridiano-parada className="block font-display tracking-titulo text-numero whitespace-nowrap text-accent tabular-nums">{passo.marca.valor}</span>{" "}
                <span className="mt-2 block text-nota text-muted-foreground">{passo.marca.rotulo}</span>
              </p>
            </li>
          ))}
        </ol>
        <p data-ancora="vinculo" className={cn("mt-10 text-center md:mt-12", css.vinculo)}>
          <Link href={passosDoInicio.vinculo.destino} className={buttonVariants({ variant: "link", size: "link", className: "max-w-full whitespace-normal" })}>
            {passosDoInicio.vinculo.rotulo}
            <IconeSeta className="size-3.5" />
          </Link>
        </p>
      </Envelope>
    </Secao>
  );
}
