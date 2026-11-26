import Link from "next/link";

import { Envelope, type Tom } from "@/components/estrutura";
import { IconeSeta } from "@/components/icones";
import { Lide } from "@/components/tipografia";
import { buttonVariants } from "@/components/ui/button";
import { acaoOrcamento, paginasInternas, type PaginaInterna } from "@/conteudo/site";
import { cn } from "@/lib/utils";

import estilos from "./abertura-de-pagina.module.css";

type Props = {
  /** O id da página em `paginas` (conteudo/site.ts): de lá vêm o número, o rótulo, o título e o lide. */
  pagina: PaginaInterna["id"];
  tom?: Tom;
  /** A figura da página (components/paginas/figuras.tsx): o que dá a identidade dela. */
  figura: React.ReactNode;
  /** "lado": texto à esquerda, figura à direita; "embaixo": a figura ocupa a coluna inteira, abaixo do texto. */
  disposicao?: "lado" | "embaixo";
  /** "lado": quantas das 12 colunas a figura ocupa a partir de 1024 px; o texto fica com o resto. */
  colunasDaFigura?: keyof typeof COLUNAS;
};

/**
 * O fundo de cada abertura na mesa (19.11.2026; o contrato da construção, seção 4.8): o degradê da tela de cada página
 * (abertura-de-pagina.module.css) e a carta, a mancha da costa, onde o título fala do lugar (p2 e p5). Desde a parte G
 * (23.11.2026; as telas m09), também no celular, com a carta no recorte de cada tela.
 */
const FUNDOS: Partial<Record<PaginaInterna["id"], { classe?: string; carta?: string; cartaNoCelular?: string }>> = {
  planos: { classe: estilos.planos },
  trabalho: { carta: "/carta/p2-o-trabalho.svg", cartaNoCelular: estilos.cartaTrabalho },
  duvidas: { classe: estilos.duvidas },
  "para-quem": { classe: estilos.paraQuem, carta: "/carta/p5-para-quem.svg", cartaNoCelular: estilos.cartaParaQuem },
  atlas: { classe: estilos.atlas },
};

/** As colunas do texto e da figura, lado a lado (classes inteiras, para o Tailwind as achar). */
const COLUNAS = {
  4: ["lg:col-span-8", "lg:col-span-4"],
  6: ["lg:col-span-6", "lg:col-span-6"],
} as const;

/**
 * A abertura de cada página interna (desde 01/10 cada assunto tem a sua
 * página): o número da página entre as seis (02 / 06) e o rótulo, em
 * bronze; o título em linhas — o h1 da página —; o lide; e a figura própria
 * da página. O texto chega parado, com a transição de página, que é do
 * sistema; o momento de cada página é o da sua figura, um por página e
 * diferente de uma para outra (components/paginas/figuras.tsx). Até 14/10,
 * as seis aberturas entravam iguais — o rótulo e o lide que se acendiam, as
 * linhas do título que subiam de dentro da janela, a tarja e a figura que
 * se acendia —, a marca M1 da mesma entrada em todas as páginas (pedido do
 * usuário, 14/10: "parecendo que você está spamando os mesmos
 * componentes"). De 14 a 16/10, O Atlas guardou a tarja de bronze no
 * "UFF": com a onda no "24h" da capa, eram dois gestos de texto num título,
 * e o gesto de texto é um só por site (09-movimento.md, seção 6.1, regra
 * 1; o crítico de fora); fica a onda, devolvida a pedido do usuário em
 * 03/10. A abertura sobe por baixo do cabeçalho de vidro
 * (-mt-18: os 72 px dele): o vidro passa sobre o tom da própria página. Em
 * cima, a altura do cabeçalho mais o respiro, na escala: pt-38 = 72 + 80 px;
 * md:pt-46 = 72 + 112 px. Título em Archivo Black, text-display, 40 a 80
 * px, com entrelinha 1,15 (os outros títulos têm 1; vem da tarja, que
 * passava da caixa da linha, e ficou: muda a medida das seis aberturas).
 * `colunasDaFigura` (14/10, o crítico de fora): Para quem dá 4 colunas à
 * figura. O Orçamento dava 5 (na metade da coluna, "Dois toques," não
 * cabia numa linha); desde 16/10, a figura dele, o montador, vai embaixo.
 */
export function AberturaDePagina({ pagina, tom = "escuro", figura, disposicao = "lado", colunasDaFigura = 6 }: Props) {
  const indice = paginasInternas.findIndex((p) => p.id === pagina);
  const { abertura } = paginasInternas[indice];
  const total = paginasInternas.length;
  const lado = disposicao === "lado";
  const [colunasDoTexto, colunasDaFiguraLg] = COLUNAS[colunasDaFigura];
  const fundo = FUNDOS[pagina];
  return (
    // data-abertura="objeto": o dispositivo da abertura, como nas telas (a tira das aberturas o lê; fotografar.mjs --aberturas).
    <section
      data-tom={tom}
      data-abertura="objeto"
      data-ancora="abertura"
      aria-labelledby="titulo-da-pagina"
      className={cn("relative -mt-18 overflow-hidden pt-33 pb-24 md:pt-46 md:pb-36", fundo?.classe)}
    >
      {fundo?.carta && <img src={fundo.carta} alt="" aria-hidden="true" width={1440} height={900} decoding="async" className={cn(estilos.carta, fundo.cartaNoCelular)} />}
      <Envelope className={cn("relative", lado && "grid items-center lg:grid-cols-12 lg:gap-14")}>
        <div data-ancora="texto" className={cn("min-w-0", lado ? colunasDoTexto : "max-w-[58rem]")}>
          {/* Na mesa, o rótulo a 13,5 px, sem o aperto do corpo, e o traço transparente, com os 40 px (as telas p1 a p6: nada se move).
              No celular, sem o traço: o número e o rótulo a 16 px (as telas m09). */}
          <p data-ancora="rotulo" className="flex items-center gap-4 text-pequeno font-semibold tracking-normal text-accent">
            <span className="tabular-nums">
              {String(indice + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>{" "}
            <span aria-hidden="true" data-peca="traco-do-rotulo" className="hidden h-px w-10 lg:block" />
            {abertura.rotulo}
          </p>
          <h1 id="titulo-da-pagina" data-ancora="titulo" className="mt-5 text-display leading-none lg:mt-8 lg:leading-[1.15] lg:tracking-[-0.03em]">
            {/* O espaço no fim da linha some no desenho, mas separa as palavras para quem lê o HTML sem montar a página. */}
            {abertura.titulo.map((linha) => (
              <span key={linha} className="block">
                {linha}{" "}
              </span>
            ))}
          </h1>
          <Lide data-ancora="lide" className="mt-4.5 lg:mt-8">
            {abertura.lide}
          </Lide>
          {/* No celular, uma ação na primeira tela (a parte D, 24.11.2026; a proposta dos críticos de fora, aceita pelo
              condutor): o vínculo do orçamento, com o rótulo de sempre. No Orçamento, a figura já é o montador. */}
          {pagina !== "orcamento" && (
            <p className="mt-5 lg:hidden">
              <Link href={acaoOrcamento.destino} prefetch={false} data-peca="acao-da-abertura" className={buttonVariants({ variant: "link", size: "link" })}>
                {acaoOrcamento.rotulo}
                <IconeSeta className="size-3.5" />
              </Link>
            </p>
          )}
        </div>
        <div className={lado ? colunasDaFiguraLg : "mt-20"}>{figura}</div>
      </Envelope>
    </section>
  );
}
