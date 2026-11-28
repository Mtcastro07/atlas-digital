import Link from "next/link";

import { Envelope, Secao } from "@/components/estrutura";
import { IconeSeta } from "@/components/icones";
import { Lide, Titulo } from "@/components/tipografia";
import { paginasInternas, portas, quemFaz } from "@/conteudo/site";
import { cn } from "@/lib/utils";

import css from "./portas.module.css";

/** As portas na ordem do início (a T17: Para quem e O Atlas, as grandes, à frente); a ordem do menu não muda. */
const ordenadas = portas.ordem.map((id) => paginasInternas.find((p) => p.id === id)!);
const GRANDES: readonly string[] = ["para-quem", "atlas"];
/** A âncora de cada porta grande, pelo caminho da página (a tela 10: porta-para-quem, porta-o-atlas). */
const ancoraDa = (caminho: string) => `porta-${caminho.slice(1)}`;

/**
 * O índice do início: as seis páginas como portas. Cada porta mostra o nome da página, o resumo e, nas que o têm, o
 * desenho; até a adição 28 (decisões 28 e 29, 25.11.2026), também o essencial em número e palavra (3 públicos, UFF…). No celular, as portas
 * viram uma galeria de deslizar (vidro.css, .vd-galeria), com o trilho do avanço; a resposta é a do item de índice
 * (09-movimento.md, seção 13.1).
 * Desde 19.11.2026 (a tela 10; o contrato da construção, seções 4.6 e 4.15): a ordem da T17; o lide logo abaixo do
 * título; na mesa, quatro colunas, Para quem e O Atlas como portas grandes (duas colunas, com miniatura) e as outras
 * quatro compactas; todas brancas, com a borda a 8% e sem sombra. As miniaturas só com imagens que o repositório já
 * tem: a primeira tela da Nutrição Icaraí (public/telas/nutricao.webp) e, em O Atlas, os retratos redondos dos sócios, sem aro
 * (até a parte AK, 25.11.2026, também o globo da marca; decisoes.md, item 33: "retire o globo e deixe apenas as fotos dos socios"). No ponteiro, a borda passa de 8
 * a 16% e a seta vira o ponto de bronze; no toque, 0,985 (a tela 11). O estilo da mesa fica no módulo
 * (portas.module.css): .vd-bloco, que as demos usam, não muda. Desde 22.11.2026, com ponteiro fino, os hovers
 * refinados: a seta sai e o ponto percorre o trilho da base; a borda acende por camada (app/movimento.css).
 * No celular, abaixo de 768 px, desde 23.11.2026 (N7.2, a parte K; a tela m06-a, "a galeria", a variante escolhida): a
 * galeria centrada e encaixada (o dedo a arrasta 1:1, pela rolagem nativa, com o elástico do sistema nas pontas), as
 * portas de 300 px na pele do cartão (28 px, branco, a sombra única), as duas grandes com a miniatura, o resumo no pé, e
 * o trilho em seis traços, com a vez em bronze, que anda com a rolagem da própria galeria (sem script). A miniatura da
 * Nutrição na proporção da captura (624 × 1350): na tela, ela saía esticada na altura, e por isso ampliada e mole.
 * Desde a parte D (24.11.2026; "a miniatura ampliada continua, mas [...] em boa qualidade e proporção"), ampliada de
 * verdade; desde a parte N, a mesma na mesa. Desde a parte U (24.11.2026; decisoes.md, item 15), a prévia de /planos
 * (a tela da mesa da Nutrição Icaraí no tom do site), na mesa e no celular, e, no celular, as portas compactas com um
 * desenho do que a página tem (os quatro passos, os três degraus, as chapas do orçamento, as perguntas), sem o vazio.
 */
export function Portas() {
  return (
    <Secao aria-labelledby="portas" tom="claro" mapa={5} data-carta-cena="portas" className={css.secao}>
      <Envelope>
        <div className={cn("grid gap-8 lg:block", css.cabeca)}>
          <Titulo data-ancora="portas-titulo" linhas={portas.titulo} />
          <Lide data-ancora="portas-lide" className={css.lide}>
            {portas.lide}
          </Lide>
          <span id="portas" className="sr-only">
            {portas.rotulo}
          </span>
        </div>
        <div className={cn("vd-galeria-quadro mt-16 md:mt-20", css.quadro)} style={{ "--galeria-polegar": 1 / ordenadas.length } as React.CSSProperties}>
          <ul data-ancora="portas" className={cn("vd-galeria gap-5 md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3", css.grade)}>
            {ordenadas.map((pagina) => {
              const grande = GRANDES.includes(pagina.id);
              return (
                <li key={pagina.id} className={cn(grande && css.grandeLi)}>
                  {/* Duas camadas em todas as portas: o nome da página, com a seta, e o resumo; o desenho de cada porta carrega
                      o resto. Sem o número grande desde a adição 28 (decisões 28 e 29, 25.11.2026). */}
                  <Link
                    href={pagina.caminho}
                    data-ancora={grande ? ancoraDa(pagina.caminho) : undefined}
                    data-peca={grande ? undefined : "porta-compacta"}
                    className={cn(
                      "group vd-bloco vd-aresta relative flex h-full flex-col overflow-hidden rounded-xl p-8 no-underline md:p-10",
                      "hv-porta",
                      css.porta,
                      grande ? css.grande : css.compacta,
                      pagina.id === "atlas" && css.atlas
                    )}
                  >
                    <span className={cn("relative flex items-center justify-between gap-4 text-nota font-semibold", css.nome)}>
                      {pagina.menu}
                      <IconeSeta className="size-3.5 flex-none text-accent transition-transform duration-500 ease-atlas group-hover:translate-x-1.5" />
                    </span>{" "}
                    <span className={cn("relative mt-5 block max-w-[32ch] text-corpo text-muted-foreground", css.resumo)}>{pagina.porta.resumo}</span>
                    {pagina.id === "para-quem" && (
                      <span data-peca="miniatura" aria-hidden="true" className={cn("hidden lg:flex", css.miniatura)}>
                        {/* Desde a parte U (24.11.2026; decisoes.md, item 15: "prefiro a versão que copia a página planos"): a
                            prévia de /planos (secoes/planos.tsx), no tom do site, com a tela da mesa da Nutrição Icaraí a 14%
                            do alto e 7% de lado, e a sombra; na mesa e no celular. */}
                        <span data-tom="nutricao" className={cn("vd-previa", css.previa)}>
                          <img
                            src="/simulador/nutricao-computador-360.webp"
                            srcSet="/simulador/nutricao-computador-360.webp 360w, /simulador/nutricao-computador.webp 720w, /simulador/nutricao-computador-1440.webp 1440w"
                            sizes="(min-width: 1024px) 420px, 240px"
                            alt=""
                            width={720}
                            height={450}
                            loading="lazy"
                            decoding="async"
                            className={css.demo}
                          />
                        </span>
                      </span>
                    )}
                    {/* As portas compactas no celular (a parte U: "não quero esse espaço branco"): um desenho do que a página
                        tem, sem texto, na mesma caixa das grandes; na mesa, desde a decisão 49 (27.11.2026), também. */}
                    {!grande && (
                      <span data-peca="miniatura" data-desenho={pagina.id} aria-hidden="true" className={cn("md:max-lg:hidden", css.miniatura, css.desenho)}>
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                    )}
                    {pagina.id === "atlas" && (
                      <span data-peca="miniatura" aria-hidden="true" className={cn("hidden lg:block", css.miniatura)}>
                        <span className={css.retratos}>
                          {quemFaz.socios.map((s) => (
                            <img key={s.foto} data-peca="retrato" src={`/socios/${s.foto}.webp`} alt="" width={480} height={480} loading="lazy" />
                          ))}
                        </span>
                      </span>
                    )}
                    {/* O trilho e o ponto que o percorre (os hovers refinados, só com ponteiro fino). */}
                    <span aria-hidden="true" className="hv-trilho" />
                    <span aria-hidden="true" className="hv-leva">
                      <i />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div aria-hidden="true" className={cn("vd-galeria-trilho", css.trilho)} />
        </div>
      </Envelope>
    </Secao>
  );
}
