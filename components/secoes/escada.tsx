import { Abertura, Envelope, Secao } from "@/components/estrutura";
import { IconeSeta } from "@/components/icones";
import { EscadaDemo } from "@/components/ilhas/escada-demo";
import { Simulador } from "@/components/ilhas/simulador";
import { buttonVariants } from "@/components/ui/button";
import { BarsSpinner } from "@/components/ui/spell/bars-spinner";
import { Apoio } from "@/components/tipografia";
import { planos } from "@/conteudo/planos";
import { escada, simulador } from "@/conteudo/site";
import { reais } from "@/lib/moeda";

/**
 * "A distância não está na lista. Está na tela.": um site completo em cada
 * nicho, agrupados por plano, no palco da escada (desde 08/10, até quatro
 * por plano; antes, um). O seletor dos três níveis escolhe o plano, e o de
 * nichos, o site dele em cena; a troca é encenada com a camada de
 * movimento de cada nível (ilha EscadaDemo: no Essencial, tudo surge de
 * uma vez; no Profissional, em camadas; no Completo, o nome se compõe
 * palavra a palavra e os blocos assentam). Cada site traz o plano, o nome,
 * o nicho, o resumo e a prévia no computador e no celular
 * (public/simulador/<nicho>-*.webp); "Abrir no simulador" e a própria
 * prévia abrem o site vivo num diálogo (ilha Simulador, à maneira do
 * Webild). Todos ficam desenhados aqui, no servidor: sem script, aparecem
 * um embaixo do outro, e os vínculos levam ao site em nova aba.
 */
export function Escada() {
  // `abrir` é só do palco; o resto dos rótulos vai ao diálogo.
  const { sites, abrir, ...textos } = simulador;

  return (
    <Secao id="escada" tom="escuro">
      <Envelope>
        <Abertura titulo={escada.titulo} lide={escada.lide} />
        <Simulador dados={{ textos, sites }}>
          <EscadaDemo niveis={escada.niveis} sites={sites.map(({ id, plano, rotulo }) => ({ id, plano, rotulo }))} rotuloDosNichos={escada.nichos}>
            {sites.map((site, i) => {
              const plano = planos.find((p) => p.id === site.plano)!;
              const palavras = site.nome.split(" ");
              return (
                <div key={site.id} className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
                  <div>
                    <p data-parte="texto" className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-rotulo font-semibold text-accent">{plano.nome}</span>{" "}
                      <span className="text-nota text-muted-foreground tabular-nums">
                        {reais(plano.criacao)} {textos.criacao}
                      </span>
                    </p>
                    {/* Título grande de bloco: o nome do site em cena, em Archivo Black (de 03 a 05/10, na
                        família do texto), no degrau dos títulos (até 03/10, de 30 a 44 px). */}
                    <h3 data-parte="titulo" className="mt-3 font-display tracking-titulo text-titulo font-normal">
                      {/* Cada palavra numa janela própria: no nível Completo, sobe de dentro dela. A folga de 0,08 em
                          embaixo guarda as descendentes. */}
                      {palavras.map((palavra, j) => (
                        <span key={j}>
                          <span className="inline-block overflow-hidden pb-[0.08em] align-top">
                            <span data-palavra className="inline-block">
                              {palavra}
                            </span>
                          </span>
                          {j < palavras.length - 1 && " "}
                        </span>
                      ))}
                    </h3>
                    <p data-parte="texto" className="mt-2 text-corpo text-muted-foreground">
                      {site.nicho}
                    </p>
                    <p data-parte="texto" className="mt-5 max-w-[46ch] text-corpo text-muted-foreground">
                      {site.resumo}
                    </p>
                    <div data-parte="texto" className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <a href={site.caminho} target="_blank" rel="noopener noreferrer" data-simulador={i} className={buttonVariants({ size: "lg", className: "hv-botao" })}>
                        <span className="vd-espera-rotulo">{abrir}</span>
                        {/* Enquanto o simulador baixa (aria-busy, ilhas/simulador.tsx): as barras no lugar do rótulo. */}
                        <span aria-hidden="true" className="vd-espera">
                          <BarsSpinner tamanho={18} />
                        </span>
                        <span className="sr-only">, abre em nova aba</span>
                      </a>{" "}
                      <a href={site.caminho} target="_blank" rel="noopener noreferrer" className={buttonVariants({ variant: "link", size: "link", className: "hv-vinc" })}>
                        <span className="hv-tx">{textos.novaAba}</span>
                        <IconeSeta className="size-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* A prévia: o site no computador e no celular, sobre o tom do próprio site. Também abre o simulador. */}
                  <a
                    href={site.caminho}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-simulador={i}
                    data-parte="bloco"
                    aria-label={`${abrir}: ${site.nome}, abre em nova aba`}
                    className="hv-cartao hv-cartao-escada group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    {/* Com ponteiro fino, a prévia aproxima (os hovers refinados, app/movimento.css; de 03/10 a 22.11.2026,
                        inclinava em 3D sob o ponteiro, com um brilho: o Tilt Card do Spell UI). O isolate guarda o contexto
                        de empilhamento que a perspectiva dele dava à espera (o selo "Recomendado" saiu na decisão 49, 27.11.2026). */}
                      <span data-tom={site.tom} className="vd-previa relative isolate block aspect-[16/11] overflow-hidden rounded-xl border border-border">
                        {/* Enquanto o simulador baixa, as barras num disco, no centro da prévia. */}
                        <span aria-hidden="true" className="vd-espera z-20">
                          <span className="grid size-14 place-items-center rounded-full bg-background/85 text-foreground">
                            <BarsSpinner tamanho={22} />
                          </span>
                        </span>
                        {/* As duas telas flutuam com sombras de 75 e 80% de preto (saíram em 03/10 pela regra 3 das
                            Diretrizes de Design Premium e voltaram no mesmo dia, a pedido do usuário: são parte da
                            identidade do site); enquanto a imagem não chega, o lugar dela pulsa devagar (vd-esqueleto),
                            em vez de ficar vazio. */}
                        <span className="hv-previa">
                        <span className="absolute top-[9%] left-[6%] w-[80%] overflow-hidden rounded-[10px] bg-deep shadow-[0_24px_50px_-24px_rgb(0_0_0/0.75)] ring-1 ring-foreground/10 transition-transform duration-500 ease-atlas group-hover:-translate-y-1">
                          <span aria-hidden="true" className="flex h-4 items-center gap-1 bg-card px-2">
                            {[0, 1, 2].map((k) => (
                              <span key={k} className="size-1.5 rounded-full bg-foreground/25" />
                            ))}
                          </span>
                          <img
                            src={`/simulador/${site.id}-computador.webp`}
                            // a tela a ~413 px na mesa pede 826 na densidade 2: a de 1440 (a parte BJ; a de 720 saía ampliada)
                            srcSet={`/simulador/${site.id}-computador.webp 720w, /simulador/${site.id}-computador-1440.webp 1440w`}
                            sizes="(min-width: 1024px) 420px, 60vw" // no celular, a tela tem ~60% da largura: fica na de 720
                            alt=""
                            width={720}
                            height={450}
                            loading="lazy"
                            decoding="async"
                            className="vd-esqueleto block aspect-[16/10] w-full object-cover object-top"
                          />
                        </span>
                        <span className="vd-moldura-de-celular absolute right-[5%] bottom-[-12%] w-[23%] overflow-hidden rounded-[16px] border-[3px] shadow-[0_24px_50px_-20px_rgb(0_0_0/0.8)] transition-transform duration-500 ease-atlas group-hover:-translate-y-2">
                          <img
                            src={`/simulador/${site.id}-celular.webp`}
                            alt=""
                            width={293}
                            height={633}
                            loading="lazy"
                            decoding="async"
                            className="vd-esqueleto block w-full rounded-[13px]"
                          />
                        </span>
                        </span>
                      </span>
                  </a>
                </div>
              );
            })}
          </EscadaDemo>
        </Simulador>
        {/* Os sites do palco são de estabelecimentos fictícios: o aviso em texto, fora do diálogo que só abre com script,
            centrado logo abaixo da nota do nível, como uma legenda só do palco (o da vitrine também é centrado). */}
        <Apoio className="mx-auto mt-2 text-center text-nota">{textos.aviso}</Apoio>
      </Envelope>
    </Secao>
  );
}
