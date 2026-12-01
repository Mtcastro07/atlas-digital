import { Envelope, Secao } from "@/components/estrutura";
import { IconeSeta } from "@/components/icones";
import { Lide } from "@/components/tipografia";
import { buttonVariants } from "@/components/ui/button";
import { capa, contato } from "@/conteudo/site";
import { cn } from "@/lib/utils";

import css from "./capa.module.css";

/** O título sem a palavra em destaque, que ganha o degradê fixo ("O rascunho do seu site em" + o prazo de conteudo/prazos.ts: "72h" desde 30.11.2026), nas duas linhas da tela 01. */
const palavras = capa.titulo.slice(0, capa.titulo.lastIndexOf(capa.destaque)).trim().split(" ");
const linha1 = palavras.slice(0, 2).join(" ");
const linha2 = palavras.slice(2).join(" ");

/**
 * A capa: o título centrado sobre o globo gravado, a definição do slogan numa frase e as duas ações.
 * Desde 19.11.2026 (a tela 01; o contrato da construção, seção 4.1): a esfera de arame que girava sai (D6;
 * marca/esfera.tsx e ilhas/esfera-viva.tsx saíram do código em 01.12.2026, e o histórico do git os guarda), e entra o globo gravado do protótipo N5,
 * no quadro 24, como pôster (public/capa/globo-24.svg, só o grupo do globo da tela 01): é o LCP, nasce visível, com
 * `width` e `height`. O giro em 24 passos, o pouso do ponto e o desdobrar na rolagem são do motor (ilhas/carta-viva.tsx),
 * que troca o pôster pelo canvas, por opacidade, depois de desenhar o primeiro quadro; parado (movimento reduzido, a
 * chave "Reduzir movimento" ou a pausa), fica o pôster. Saem a entrada palavra a palavra e a onda do "24h": o título
 * fica parado, com o "24h" num degradê fixo. A ação leva aos sites de exemplo; o vínculo, ao montador da página.
 * Na mesa, a capa ocupa a janela de 900 px desde o alto (sob o cabeçalho, como as aberturas), com as peças nos lugares
 * da tela (capa.module.css). No celular, desde a parte E (24.11.2026), a tela c1: o globo em sangria atrás do título, com o
 * ponto e "Niterói", e o giro curto do motor (o mesmo, só a capa; a régua dos quadros com a CPU 4× o aprovou). Desde a
 * parte U (24.11.2026; decisoes.md, item 15), o globo menor e inteiro, abaixo do título, com "Niterói" sob as ações, e o
 * giro contínuo, a 60 quadros (capa.module.css; ilhas/carta-viva.tsx).
 */
export function Capa() {
  return (
    // No celular, 208 px de folga embaixo (contra 96 em cima) sobem o bloco 56 px, ao centro óptico: a ação principal
    // termina antes de 60% da primeira tela a 390 × 844 (até 14/10, em 66%; 07-composicao.md).
    <Secao id="inicio" tom="escuro" data-carta-cena="capa" className={cn("flex min-h-[calc(100svh-72px)] items-center overflow-hidden max-md:pb-52", css.capa)}>
      <div className={cn("relative w-full", css.palco)}>
        <Envelope className={cn("mov-anteparo z-[1] text-center", css.texto)}>
          <h1 data-ancora="capa-titulo" className={cn("mx-auto max-w-[13ch] text-display", css.titulo)}>
            {/* Na mesa, a quebra da tela 01 (um <br>), depois das duas primeiras palavras; fora dela, a do max-w-[13ch] e da
                letra que cabe (capa.module.css): "O rascunho do / seu site em 72h". */}
            {linha1}
            <span className="lg:hidden"> </span>
            <br className="hidden lg:inline" />
            {linha2}{" "}
            <span className={css.h24}>
              {capa.destaque}
            </span>
          </h1>
          <Lide data-ancora="capa-lide" className={cn("mx-auto mt-8 max-w-[34ch]", css.lide)}>
            {capa.lide}
          </Lide>
          <div data-ancora="capa-acoes" className={cn("mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4", css.acoes)}>
            <a href={capa.acaoPrincipal.destino} data-peca="acao-principal" className={buttonVariants({ size: "mesa-18", className: "hv-botao max-lg:max-w-full max-lg:whitespace-normal" })}>
              {capa.acaoPrincipal.rotulo}
            </a>{" "}
            {/* Em 600, como a tela 01 (o desvio 14 da parte S: o vínculo das outras telas e da 11 é 500): capa.module.css.
                Desde a parte L (23.11.2026), uma cápsula de vidro sobre o globo, com a refração (ilhas/vidro-liquido.tsx). */}
            <a
              href={capa.acaoSecundaria.destino}
              data-peca="acao-secundaria"
              data-vidro-liquido
              data-vidro-desfoque="4"
              data-vidro-intensidade="1.8"
              className={cn(buttonVariants({ variant: "link", size: "link", className: "hv-vinc max-lg:max-w-full max-lg:whitespace-normal" }), css.vinculo)}
            >
              <span className="hv-tx">{capa.acaoSecundaria.rotulo}</span>
              <IconeSeta className="size-3.5" />
            </a>
          </div>
        </Envelope>
        {/* O globo vem depois do texto no HTML (a posição é absoluta, e o texto fica por cima de qualquer jeito): assim
            ele só se desenha com o bloco de texto completo (a esfera de antes, numa carga em partes, descia 150 px). */}
        {/* O rótulo do ponto de bronze, sem texto novo (contato.cidade), fora do quadro do globo, como na tela; o ponto é o
            do pôster e, no pouso, o do motor. */}
        {/* aria-hidden (R8, etapa 7): o rótulo é a legenda do ponto, que é só desenho; solto, o leitor o lia depois das ações, sem contexto. */}
        <span data-ancora="niteroi" data-peca="rotulo-niteroi" data-carta="rotulo" aria-hidden="true" className={css.rotulo}>
          {contato.cidade}
        </span>
        <div data-ancora="esfera" data-acao="" data-carta="globo" aria-hidden="true" className={css.globo}>
          {/* Abaixo de 1024 px, o pôster da tela c1 (a parte E, 24.11.2026): o mesmo globo, com a máscara do título do celular. */}
          <picture className={css.foto}>
            <source media="(width < 64rem)" srcSet="/capa/globo-celular.svg" width={598} height={598} />
            <img src="/capa/globo-24.svg" alt="" width={650} height={650} fetchPriority="high" data-carta="poster" className={css.poster} />
          </picture>
          {/* O ponto de bronze em Niterói, o da tela (o mesmo desenho, no quadro do globo); com o motor, o ponto único o substitui. */}
          <svg viewBox="-104 -104 208 208" data-carta="ponto-da-capa" className={css.pontoParado}>
            <g transform="translate(-11.4 57.1)">
              <circle r="4.2" fill="none" stroke="#d9a76b" strokeOpacity=".55" strokeWidth=".6" />
              <circle r="1.6" fill="#d9a76b" />
            </g>
          </svg>
        </div>
      </div>
      {/* "Pular a viagem" (a decisão 55; o C1 da rodada 5, com o esboço): uma linha no pé da primeira tela, até os Destaques. */}
      <a
        href={capa.pular.destino}
        data-peca="pular-a-viagem"
        className={`${css.pular} absolute bottom-5 left-1/2 z-[2] inline-flex min-h-11 -translate-x-1/2 items-center gap-1.5 px-3 text-interface text-muted-foreground underline decoration-1 underline-offset-4 transition-colors duration-300 ease-atlas hover:text-foreground`}
      >
        {capa.pular.rotulo}
        <span aria-hidden="true">↓</span>
      </a>
    </Secao>
  );
}
