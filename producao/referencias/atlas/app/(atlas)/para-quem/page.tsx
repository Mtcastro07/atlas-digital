import { AberturaDePagina } from "@/components/paginas/abertura-de-pagina";
import { ContornoDeNiteroi } from "@/components/marca/contorno-de-niteroi";
import { ParedeDeBairros } from "@/components/paginas/figuras";
import { ProximaPagina } from "@/components/paginas/proxima-pagina";
import { ParaQuem } from "@/components/secoes/para-quem";
import { Vitrine } from "@/components/secoes/vitrine";
import { metadadosDaPagina } from "@/lib/metadados";

export const metadata = metadadosDaPagina("para-quem");

/**
 * Para quem: a cidade antes do serviço. A abertura é a parede de bairros
 * de Niterói, com os três dos sites de exemplo acesos — desde 14/10, ao
 * lado do título, numa coluna (embaixo dele, a metade direita da abertura
 * ficava vazia na mesa; o crítico de fora) —; depois, os três
 * públicos (com o exemplo pronto de cada um) e a vitrine dos nichos.
 */
export default function PaginaParaQuem() {
  return (
    <>
      <AberturaDePagina
        pagina="para-quem"
        colunasDaFigura={4}
        figura={
          // O contorno de Niterói (IBGE) com os três bairros em bronze, ao lado da lista (a parte AF, 25.11.2026; decisoes.md,
          // itens 28 e 29: a adição 13): só desenho, atrás da lista, que continua a peça (os vínculos e os nomes).
          <div className="relative">
            <ContornoDeNiteroi pontos={["Icaraí", "Engenhoca", "Santa Rosa"]} className="pointer-events-none absolute top-[196px] right-0 w-[46%] text-[#f3efec] lg:top-12 lg:w-[44%]" />
            <ParedeDeBairros />
          </div>
        }
      />
      <ParaQuem />
      <Vitrine />
      <ProximaPagina atual="para-quem" />
    </>
  );
}
