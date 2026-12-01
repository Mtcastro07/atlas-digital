import { Envelope } from "@/components/estrutura";
import { Lide } from "@/components/tipografia";
import { comContato } from "@/components/paginas/com-contato";
import { privacidade } from "@/conteudo/privacidade";
import { metadadosDaPagina } from "@/lib/metadados";

export const metadata = metadadosDaPagina("privacidade");

/**
 * A página de privacidade (01.12.2026; decisão 63, item 4; LGPD, art. 9º): para onde leva o vínculo do rodapé, ao lado
 * da declaração de acessibilidade. A mesma composição dela: texto parado, a medida e o respiro das aberturas, e o texto
 * em coluna de leitura; o e-mail do texto vira vínculo.
 */
export default function PaginaDaPrivacidade() {
  const { titulo, lide, blocos, revisao } = privacidade;
  return (
    <section data-tom="claro" aria-labelledby="titulo-da-pagina" className="relative -mt-18 pt-38 pb-24 md:pt-46 md:pb-36">
      <Envelope className="max-w-[58rem]">
        <h1 id="titulo-da-pagina" className="text-display leading-[1.15]">
          {titulo.map((linha) => (
            <span key={linha} className="block">
              {linha}{" "}
            </span>
          ))}
        </h1>
        <Lide className="mt-8">{lide}</Lide>
        {blocos.map((bloco) => (
          <section key={bloco.titulo} className="mt-16 max-w-[54ch]">
            <h2 className="text-numero">{bloco.titulo}</h2>
            {"paragrafos" in bloco &&
              bloco.paragrafos.map((p) => (
                <p key={p} className="mt-4 text-corpo text-muted-foreground">
                  {comContato(p)}
                </p>
              ))}
            {"itens" in bloco && (
              <ul className="mt-4 grid list-disc gap-3 pl-5 text-corpo text-pretty text-muted-foreground">
                {bloco.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p className="mt-16 text-rotulo text-muted-foreground">{revisao}</p>
      </Envelope>
    </section>
  );
}
