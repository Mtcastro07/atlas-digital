import { Envelope } from "@/components/estrutura";
import { Lide } from "@/components/tipografia";
import { acessibilidade } from "@/conteudo/acessibilidade";
import { contato } from "@/conteudo/contato";
import { linkWhatsApp } from "@/lib/whatsapp";
import { metadadosDaPagina } from "@/lib/metadados";

export const metadata = metadadosDaPagina("acessibilidade");

/**
 * A declaração de acessibilidade (14.11.2026; Lei 13.146/2015, art. 63, § 1º): para onde leva o símbolo do rodapé.
 * Texto parado, sem figura nem entrada própria: a medida e o respiro das aberturas (-mt-18 sob o cabeçalho de vidro,
 * components/paginas/abertura-de-pagina.tsx), e o texto em coluna de leitura.
 */
/** O telefone e o e-mail do texto viram vínculos, como no rodapé (a etapa 8: em texto puro, quem relata uma barreira os
 * copiava à mão). Na frase, o alvo de toque passa a 44 px de altura pelo ::after, sem mexer na linha, e o endereço quebra
 * em vez de passar da tela com a letra a 200% (a parte AA, 25.11.2026). */
function comContato(texto: string) {
  return texto.split(/(\(\d{2}\) [\d-]+|[\w.-]+@[\w.-]+\w)/).map((parte, i) =>
    parte === contato.telefone ? (
      <a key={i} href={linkWhatsApp()} target="_blank" rel="noopener noreferrer" className="relative text-foreground underline underline-offset-4 [overflow-wrap:anywhere] after:absolute after:inset-x-0 after:-inset-y-[12px]">
        {parte}
        <span className="sr-only">, abre em nova aba</span>
      </a>
    ) : parte === contato.email ? (
      <a key={i} href={`mailto:${parte}`} className="relative text-foreground underline underline-offset-4 [overflow-wrap:anywhere] after:absolute after:inset-x-0 after:-inset-y-[12px]">
        {parte}
      </a>
    ) : (
      parte
    ),
  );
}

export default function PaginaDaAcessibilidade() {
  const { titulo, lide, blocos, revisao } = acessibilidade;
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
