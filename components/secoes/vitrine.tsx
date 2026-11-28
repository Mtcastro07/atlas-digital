import { Celular } from "@/components/aparelho/celular";
import { Envelope, Secao } from "@/components/estrutura";
import { IconeSeta } from "@/components/icones";
import { fonteDoNicho, fontesDosNichos } from "@/components/nichos/fontes";
import { formaDosNichos } from "@/components/nichos/forma";
import { marcasDosNichos } from "@/components/nichos/marcas";
import { Apoio, Lide, Titulo } from "@/components/tipografia";
import { buttonVariants } from "@/components/ui/button";
import { demonstrativos } from "@/conteudo/nichos";
import { planos } from "@/conteudo/planos";
import { acaoOrcamento, figuras, simulador, vitrine } from "@/conteudo/site";
import { ContornoDeNiteroi, emPorcento, QUADRO } from "@/components/marca/contorno-de-niteroi";

/**
 * Os dois demonstrativos, cada um com notas numeradas ligadas aos
 * marcadores da tela (hover em um destaca o outro, app/vidro.css).
 * No celular, um por vez: o seletor são rádios nativos e a troca é CSS
 * (.vd-alternador) — funciona sem script e pelo teclado; o que entra só
 * se acende. A opção não escolhida clareia sob o ponteiro (desde 03/10,
 * regra 4: antes, só a escolhida mudava de cor). A partir de 1024 px, os
 * dois lado a lado.
 * Da branchCto, a identidade de cada nicho (components/nichos/): a marca
 * e o nome da casa na fonte e na postura dela, e o aparelho sobre um palco
 * no tom do nicho, com o padrão gerado da marca (parede de blocos e fita
 * zebrada; manchas de horta).
 * Desde 19.11.2026 (a tela 07; o contrato da construção, seção 4.9): o
 * `id="vitrine"` fica na grade dos exemplos, onde a ação da capa chega
 * (/para-quem#vitrine; `data-folga`, ilha Ancoras: os exemplos a 73,5 px do
 * alto da janela). Na mesa, sob o nome da casa, a saída e a volta (a T13): a
 * pílula que abre o site em nova aba, o endereço e o aviso; o plano do
 * exemplo e o orçamento. O palco é o próprio vínculo para o site, cortado
 * embaixo, a 640 px; os marcadores saem da tela do aparelho (`data-palco`,
 * app/vidro.css) e as notas ficam abaixo do palco.
 */
export function Vitrine() {
  return (
    <Secao tom="claro" data-ancora="vitrine" className="max-lg:pb-16">
      <Envelope className="vd-alternador">
        {/* Centrada: a cena de cima, os públicos, é na margem e no mesmo tom (de 14 a 16/10, o contrário,
            quando os públicos eram três blocos centrados). A abertura de estrutura.tsx, com a medida do lide da 07. */}
        <div data-ancora="vitrine-abertura" className="lg:text-center">
          <Titulo linhas={vitrine.titulo} className="lg:mx-auto" />
          <Lide className="mt-8 lg:mx-auto lg:max-w-[34em]">{vitrine.texto}</Lide>
        </div>

        {/* min-w-0: o fieldset tem largura mínima no conteúdo; com a letra a 200%, alargava a página (16/10).
            Desde a parte AF (25.11.2026; decisoes.md, itens 28 e 29: a adição 30), o seletor é o mapa de Niterói: cada exemplo é
            um ponto no bairro dele, e o ponto é o rádio (o mesmo de antes: a troca segue em CSS, sem script, e pelo teclado). O
            mapa tem a largura que separa os dois pontos por mais de 44 px ("cuidado [...] para não ficar desproporcional"). */}
        <fieldset className="mx-auto mt-10 w-full max-w-sm min-w-0 lg:hidden">
          <legend className="sr-only">{vitrine.seletor}</legend>
          <div data-ancora="mapa-dos-exemplos" className="relative mx-auto w-[228px]" style={{ aspectRatio: `${QUADRO.largura} / ${QUADRO.altura}` }}>
            <ContornoDeNiteroi className="absolute inset-0 size-full text-foreground" />
            {demonstrativos.map((d, i) => {
              const caminho = simulador.sites.find((s) => s.id === d.id)?.caminho;
              const bairro = figuras.bairros.exemplos.find((e) => e.caminho === caminho)?.bairro ?? "";
              return (
                <label
                  key={d.id}
                  style={emPorcento(bairro)}
                  className="group/opcao absolute z-[1] flex min-h-11 -translate-x-5.5 -translate-y-1/2 cursor-pointer items-center pr-2"
                >
                  <input type="radio" name="demonstrativo" value={d.id} defaultChecked={i === 0} className="peer sr-only" />
                  {/* O ponto: o anel em repouso; escolhido, o bronze cheio e o halo (só opacidade e escala, em 320 ms). */}
                  <span aria-hidden="true" className="grid size-11 flex-none place-items-center rounded-full peer-focus-visible:outline-2 peer-focus-visible:outline-ring">
                    <span className="size-3 rounded-full border-[1.5px] border-accent bg-card transition-transform duration-320 ease-atlas group-hover/opcao:scale-125 group-has-checked/opcao:scale-125 group-has-checked/opcao:bg-accent motion-reduce:transition-none" />
                  </span>
                  <span className="-ml-2 flex flex-col leading-tight">
                    <span className="text-rotulo font-semibold text-accent">{d.rotuloCurto}</span>
                    <span className="text-nota font-semibold text-muted-foreground transition-colors duration-300 group-hover/opcao:text-foreground group-has-checked/opcao:text-foreground">{bairro}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* data-folga: a distância, em px, da base do cabeçalho (72) ao topo dos exemplos na chegada (a tela 07: 73,5). */}
        <div id="vitrine" data-folga="1.5" className="mt-12 grid gap-20 lg:mt-18 lg:grid-cols-2 lg:gap-16">
          {demonstrativos.map((d) => {
            const Marca = marcasDosNichos[d.id];
            const forma = formaDosNichos[d.id];
            const site = simulador.sites.find((s) => s.id === d.id)!;
            const plano = planos.find((p) => p.id === site.plano)!;
            const [antes, nome, depois] = vitrine.planoDoExemplo(plano);
            return (
              <article key={d.id} data-demonstrativo={d.id} data-anotacoes className={`vd-troca min-w-0 ${fontesDosNichos[d.id]}`}>
                {/* No celular, em coluna, com a saída e a volta no pé, depois das notas (a tela m10-a; a parte G). */}
                <div data-ancora={`demonstrativo-${d.id}`} className="flex flex-col lg:block">
                  <header data-nicho={d.id} className="flex flex-col items-center text-center">
                    <Marca className="size-11" />
                    <p className="mt-3 text-rotulo font-semibold text-accent lg:text-pequeno lg:tracking-normal">{d.nicho}</p>
                    <h3 className={`mt-1 text-destaque lg:leading-[27.5px] ${fonteDoNicho} ${forma.nome}`}>{d.casa}</h3>
                  </header>
                  {/* A saída e a volta (a T13; N2, seção 6.2). Um filete só, a 9%, entre as duas. Desde a parte G, também no celular. */}
                  <div data-ancora={`saida-e-volta-${d.id}`} className="order-last mx-auto mt-7 w-full max-w-md border-y border-transparent text-left tracking-normal lg:order-none lg:mt-5.5 lg:max-w-none">
                    <div className="flex flex-col items-start gap-4 pt-3.5 pb-3 lg:flex-row lg:items-center">
                      <a
                        href={site.caminho}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-peca="abrir"
                        className={buttonVariants({
                          variant: "secondary",
                          size: "sm",
                          // 40 px à vista, como a tela; a área de toque, 44 (a régua), por uma camada 2 px além de cada borda.
                          className: "hv-botao lg:min-h-10 lg:gap-2.25 lg:px-4.5 lg:py-2.5 lg:text-interface lg:leading-5 lg:after:absolute lg:after:-inset-y-0.5 lg:after:inset-x-0 lg:after:content-['']",
                        })}
                      >
                        {simulador.novaAba}
                        <svg viewBox="0 0 14 14" aria-hidden="true" className="size-3.25" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M5 2.5h6.5V9M11.5 2.5 2.5 11.5" />
                        </svg>
                        <span className="sr-only">, abre em nova aba</span>
                      </a>
                      <p className="text-pequeno leading-[1.4] text-muted-foreground">
                        <b className="block font-medium text-foreground max-[20em]:[overflow-wrap:anywhere]">{site.endereco}</b>
                        {vitrine.saida}
                      </p>
                    </div>
                    <div data-peca="volta" className="flex flex-col items-start gap-1 border-t border-border pt-2.75 pb-3 lg:flex-row lg:items-center lg:justify-between lg:gap-3">
                      <p className="text-pequeno leading-[1.4] text-muted-foreground">
                        {antes}
                        <b className="font-semibold text-foreground">{nome}</b>
                        {depois}
                      </p>
                      <a
                        href={`${acaoOrcamento.destino}#orcamento-${plano.id}`}
                        className={buttonVariants({ variant: "link", size: "link", className: "hv-vinc flex-none lg:min-h-0 lg:gap-1.5 lg:text-interface lg:after:absolute lg:after:-inset-y-[11px] lg:after:inset-x-0 lg:after:content-['']" })}
                      >
                        <span className="hv-tx">{acaoOrcamento.rotulo}</span>
                        <IconeSeta className="size-3" />
                      </a>
                    </div>
                  </div>
                  {/* O palco: o tom e o padrão do nicho atrás do aparelho, e o vínculo para o site, em nova aba. */}
                  <a
                    href={site.caminho}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-tom={d.id}
                    data-palco
                    data-ancora={`palco-${d.id}`}
                    aria-label={`${d.descricao} (abre em nova aba)`}
                    className={`relative mt-8 block overflow-hidden rounded-xl bg-deep px-6 py-10 no-underline md:py-12 lg:mt-7 lg:h-160 lg:shadow-cartao ${forma.fundo}`}
                  >
                    {d.id === "deposito" && <span aria-hidden="true" className="vd-zebrada absolute inset-x-0 top-0 h-2" />}
                    {/* Na mesa, o aparelho inclinado em repouso, como a tela 07 (o TiltCard o inclina a mais sob o ponteiro). */}
                    <Celular
                      src={d.imagem}
                      alt={d.descricao}
                      marcadores={d.marcadores}
                      inclina
                      className="relative mx-auto w-[min(76%,300px)] lg:[transform:perspective(1400px)_rotateX(4deg)_rotateY(-5deg)]"
                    />
                  </a>
                  <ol className="mx-auto mt-10 max-w-md space-y-1">
                    {d.notas.map((nota, i) => (
                      <li key={nota} data-nota={i + 1} className="vd-nota flex gap-3.5 rounded-lg p-3 text-[15px]/[1.45] text-foreground lg:text-nota lg:text-muted-foreground">
                        <span
                          data-numero
                          aria-hidden="true"
                          className="grid size-6 flex-none place-items-center rounded-full border border-accent text-rotulo font-bold text-accent tabular-nums"
                        >
                          {i + 1}
                        </span>{" "}
                        <span className="pt-0.5">{nota}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            );
          })}
        </div>

        {/* No celular, desde a parte U (24.11.2026; decisoes.md, item 15: "minimize sua exposição"), uma linha discreta, perto
            do último exemplo, e a seção fecha mais cedo (o aviso continua: os exemplos são fictícios). */}
        <Apoio className="mx-auto mt-8 text-center text-pequeno max-lg:max-w-none max-lg:tracking-normal lg:mt-16 lg:text-nota">{vitrine.nota}</Apoio>
      </Envelope>
    </Secao>
  );
}
