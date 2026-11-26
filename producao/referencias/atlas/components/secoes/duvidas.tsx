import { Envelope, Secao } from "@/components/estrutura";
import { duvidas } from "@/conteudo/duvidas";
import { figuras } from "@/conteudo/site";

/**
 * <details> nativo: abre e fecha sem script, e a busca do navegador
 * encontra as respostas. A altura anima onde o navegador sabe animar para
 * "auto" (vd-duvida, app/vidro.css); o "+" gira até virar "×". Desde
 * 16/10, direto na névoa, entre dois filetes, e sem o índice de 01 a 10:
 * até então, num painel branco (mais um cartão numa cena clara) e com o
 * número que o mapa da abertura já mostrava (o crítico de fora).
 */
// Toda pergunta do arquivo está num momento do mapa (conteudo/site.ts, figuras.momentos): a lista não perde nenhuma.
if (new Set(figuras.momentos.flatMap((m) => m.itens.map((i) => i.duvida))).size !== duvidas.length) throw new Error("duvidas: um momento sem pergunta, ou uma pergunta sem momento");
export function Duvidas() {
  return (
    <Secao id="duvidas" tom="claro">
      <Envelope>
        {/* Nos quatro momentos do mapa da abertura, na mesma ordem e com o mesmo nome, cada um com o seu h2 (a parte AA,
            25.11.2026; o critique do Impeccable: o índice levava a uma lista em outra ordem, sem títulos). O número de cada
            pergunta (o id duvida-N, a âncora do mapa) e os dados estruturados não mudam. */}
        <div className="mx-auto max-w-3xl">
          {figuras.momentos.map((m, g) => (
            <section key={m.momento} aria-labelledby={`momento-${g + 1}`} className={g > 0 ? "mt-14" : undefined}>
              <h2 id={`momento-${g + 1}`} className="font-sans text-rotulo font-semibold tracking-normal text-accent lg:text-pequeno">
                {m.momento}
              </h2>
              <div className="mt-3 border-y border-border">
                {m.itens.map(({ duvida: n }) => {
                  const d = duvidas[n - 1];
                  return (
                    <details key={n} id={`duvida-${n}`} open={n === 1} className="vd-duvida group scroll-mt-28 border-b border-border last:border-b-0">
                      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-sub text-corpo font-medium tracking-sub transition-colors duration-300 ease-atlas hover:text-accent [&::-webkit-details-marker]:hidden">
                        <h3 className="font-[inherit] text-[length:inherit] tracking-[inherit] [line-height:inherit]">{d.pergunta}</h3>
                        <span
                          aria-hidden="true"
                          className="relative size-7 flex-none rounded-full bg-muted transition-[transform,background-color] duration-500 ease-atlas group-open:rotate-[135deg] group-hover:bg-foreground/10"
                        >
                          <span className="absolute top-1/2 left-1/2 h-px w-3 -translate-1/2 bg-current" />
                          <span className="absolute top-1/2 left-1/2 h-3 w-px -translate-1/2 bg-current" />
                        </span>
                      </summary>
                      <p className="max-w-[56ch] pb-6 text-corpo text-muted-foreground">{d.resposta}</p>
                    </details>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </Envelope>
    </Secao>
  );
}
