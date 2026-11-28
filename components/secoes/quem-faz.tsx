import { existsSync, statSync } from "node:fs";
import path from "node:path";

import { Envelope, Secao } from "@/components/estrutura";
import { Globo } from "@/components/marca/globo";
import { GloboDoLogotipo } from "@/components/marca/logotipo";
import { Lide, Titulo } from "@/components/tipografia";
import { quemFaz } from "@/conteudo/site";

// Símbolo do logotipo para a nota sobre o nome: a mesma letra A de
// public/marca.svg (traçado copiado, não referenciado: o arquivo fica uma
// semana em cache no navegador, e uma referência nova a ele chegava vazia
// a quem já o tinha — o "A" sumia) e o globo do próprio logotipo, na mesma
// cor e com o mesmo recorte (desde 03/10, a pedido: antes, o globo daqui
// era bronze e sem recorte).
const LETRA_A =
  "M52,14 L103,14 L126,80 L146,80 L146,58 L178,58 L178,81 Q178,108 138,111 L156,166 L112,166 L98,120 Q96,110 94,110 L74,110 Q54,110 54,132 L54,166 L0,166 Z M77,50 L85,79 L69,79 Z";

/** Extensões aceitas para a foto de um sócio, na ordem de preferência. */
const EXTENSOES = [".webp", ".avif", ".jpg", ".jpeg", ".png"];
/** Acima disso, em desenvolvimento, a vaga avisa que a foto está pesada. */
const LIMITE_KB = 200;

type Foto = { src: string; kb: number };

/**
 * A foto de um sócio, se o arquivo já estiver em public/socios/ (a
 * primeira extensão que existir). Lida no servidor, na compilação: a foto
 * nova entra na próxima compilação (no npm run dev, na próxima carga).
 */
function fotoDe(nome: string): Foto | null {
  for (const extensao of EXTENSOES) {
    const arquivo = path.join(process.cwd(), "public", "socios", nome + extensao);
    if (existsSync(arquivo)) return { src: `/socios/${nome}${extensao}`, kb: Math.round(statSync(arquivo).size / 1024) };
  }
  return null;
}

/** As marcações de vaga só aparecem em desenvolvimento; o site publicado nunca as mostra. */
const emDesenvolvimento = process.env.NODE_ENV === "development";

/** A marcação da vaga: a foto que falta, com o caminho esperado, ou a pesada demais, com a ferramenta que a converte. */
function avisoDaVaga(nome: string, foto: Foto | null) {
  if (!emDesenvolvimento) return null;
  if (!foto) return { rotulo: "Foto pendente:", caminho: `public/socios/${nome}.webp` };
  if (foto.kb > LIMITE_KB) return { rotulo: `Foto pesada (${foto.kb} KB):`, caminho: "node ferramentas/preparar-fotos.mjs" };
  return null;
}

/**
 * Os sócios numa fileira só, entre dois filetes, um por linha (no celular)
 * ou coluna (a partir de 1024 px), com a foto de cada um (conteudo/site.ts, quemFaz.socios;
 * arquivos em public/socios/) — e, enquanto a foto não existe, o
 * monograma das iniciais no mesmo lugar. Em desenvolvimento, a vaga sem
 * foto aparece com um traço tracejado e o caminho do arquivo esperado,
 * e a foto acima de 200 KB, com o aviso para convertê-la
 * (ferramentas/preparar-fotos.mjs). Enquanto a foto carrega, o círculo
 * pulsa devagar (vd-esqueleto). No hover, o retrato ganha um anel
 * de bronze. Nas colunas, monograma e nome ficam centrados um
 * sobre o outro: o nome longo quebra em duas linhas sem desalinhar os
 * outros. Depois, a origem do nome, num bloco navy com o símbolo da
 * marca — o globo solto sobre o ombro da letra, que gira como o do
 * logotipo. No celular, o símbolo abre o bloco, como o ícone dos cartões.
 * Da branchCto: ao fundo do bloco, o globo da marca ampliado, em traço de
 * bronze; o texto fica num cartão que passa sobre ele (de vidro líquido
 * até 24.11.2026; desde a parte D, sólido, no tom do cartão, a pedido do
 * condutor: o vidro fica só no cabeçalho, na faixa de /orcamento e na
 * cápsula da capa). O cartão nunca tem mais folga por dentro que o
 * bloco em volta dele (até 03/10, 20 px dentro de 16 px, no celular).
 * Na mesa, desde 19.11.2026 (a tela 08; o contrato da construção, seção
 * 4.10): a carta em volta da página de rosto, com a luz por cima; os
 * filetes transparentes (o ar separa os sócios); o retrato num aro de
 * névoa, com o anel de 1 px e uma sombra só, sem o anel de bronze no
 * ponteiro; e, sob os rostos, a fala assinada pelos sócios (a T10; D3). Desde 28.11.2026, dois (decisoes.md, item 55).
 */
export function QuemFaz() {
  return (
    // No creme da história, de cima (desde 14/10): o branco depois do creme ficava a 0,035 de L, uma emenda, não uma virada.
    <Secao id="atlas" tom="claro" data-ancora="quem-faz" className="overflow-x-clip">
      <Envelope className="relative isolate">
        {/* Sem a carta e sem a luz em volta do título (a parte AB; decisões.md, item 24): a mancha tonal da tela c2 se
            lia como névoa cinza (os críticos de fora da rodada 2). O fundo fica no creme da seção, num tom só. */}
        <div data-ancora="quem-faz-abertura" className="text-center">
          <Titulo linhas={quemFaz.titulo} className="mx-auto" />
          <Lide className="mx-auto mt-8 lg:max-w-[30em] lg:text-balance">{quemFaz.lide}</Lide>
        </div>

        {/* Direto na névoa, entre dois filetes (até 16/10, num painel branco: mais um cartão na cena; o crítico de fora). */}
        {/* Dois sócios desde 28.11.2026 (a decisão 55): as duas colunas na medida de duas das três de antes, centradas. */}
        <ul data-ancora="retratos" className="mt-9 grid grid-cols-[minmax(0,1fr)] border-y border-transparent md:mt-20 lg:mx-auto lg:mt-18 lg:max-w-[46rem] lg:grid-cols-2">
          {quemFaz.socios.map((socio) => {
            const foto = fotoDe(socio.foto);
            const aviso = avisoDaVaga(socio.foto, foto);
            return (
              <li
                key={socio.nome}
                data-peca="socio"
                className="group flex flex-wrap items-center gap-5 border-transparent px-1 py-3.5 not-last:border-b md:px-8 lg:flex-col lg:gap-4.5 lg:pt-9 lg:pb-8.5 lg:text-center lg:not-last:border-r lg:not-last:border-b-0 lg:not-last:border-transparent"
              >
                {/* O retrato: a foto, ou as iniciais enquanto ela não existe. Decorativo — o nome está ao lado. */}
                <span
                  aria-hidden="true"
                  data-peca="retrato"
                  className={`grid size-18 flex-none place-items-center overflow-hidden rounded-full bg-background p-1 font-display text-destaque text-secondary-foreground shadow-[0_0_0_1px_var(--borda-claro),var(--shadow-perto)] lg:size-26 ${
                    aviso && !foto ? "outline-1 outline-offset-4 outline-primary outline-dashed" : ""
                  }`}
                >
                  {foto ? (
                    <img src={foto.src} alt="" width={480} height={480} loading="lazy" decoding="async" className="vd-esqueleto size-full rounded-full object-cover" />
                  ) : (
                    socio.iniciais
                  )}
                </span>
                <div className="min-w-[min(7rem,100%)] flex-1 [overflow-wrap:anywhere] lg:flex-none">
                  {/* A função acima do nome, também no HTML (a tela 08, 19.11.2026): as funções ficam na mesma linha nas
                      colunas, e só o nome longo desce mais, sem desalinhar os outros. */}
                  <p className="text-pequeno font-semibold tracking-[0.01em] text-accent">{socio.funcao}</p>
                  <h3 className="mt-1.5 text-destaque lg:leading-[1.25]">{socio.nome}</h3>
                  {aviso && (
                    <p className="mt-1.5 font-mono text-rotulo text-accent">
                      {aviso.rotulo}{" "}
                      {/* O caminho quebra só nas barras e nos hífens (<wbr>, que não vai junto quando se copia). */}
                      {aviso.caminho.split(/(?<=[/-])/).map((parte, i) => (
                        <span key={i}>
                          {i > 0 && <wbr />}
                          {parte}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        {/* A fala assinada (a T10; a tela 08; no celular desde a parte E, 24.11.2026, a tela c2: à esquerda, a 22 px, sob os
            rostos). Só se publica com o aval escrito dos sócios (D3). */}
        <figure data-ancora="fala-assinada" className="mt-6.5 lg:mx-auto lg:mt-12 lg:max-w-[880px] lg:text-center">
          <blockquote className="font-sub text-citacao font-light tracking-[-0.012em] text-pretty text-foreground max-lg:text-[1.375rem] max-lg:leading-[1.27] lg:text-balance">
            <span data-peca="aspa" className="font-display text-aspas leading-0 tracking-normal text-accent">
              {quemFaz.fala.at(0)}
            </span>
            {quemFaz.fala.slice(1, -1)}
            <span data-peca="aspa" className="font-display text-aspas leading-0 tracking-normal text-accent">
              {quemFaz.fala.at(-1)}
            </span>
          </blockquote>
          <figcaption className="mt-6.5 text-pequeno leading-normal tracking-normal text-muted-foreground lg:mt-5.5 lg:text-interface lg:leading-(--text-interface--line-height)">{quemFaz.assinatura}</figcaption>
        </figure>

        <div
          data-tom="escuro"
          className="mov-giro relative mt-6 grid items-center gap-8 overflow-hidden rounded-xl bg-background p-4 md:grid-cols-[1fr_auto] md:gap-16 md:p-8"
        >
          {/* O traço mais apagado (0,45; até 16/10, 0,8): sob o vidro de antes, onde passava sob o texto, o cinza do texto caía a 3,84:1 (Impeccable, Q1). */}
          <Globo className="pointer-events-none absolute top-1/2 left-[22%] w-[34rem] -translate-y-1/2 opacity-45 md:left-[34%] md:w-[46rem]" />
          {/* Sem a caixa de dentro (a parte AA, 25.11.2026; o crítico de IA, F9: o cartão dentro do cartão ficou depois que o
              vidro saiu, na parte D): no lugar da borda e do fundo, um véu marinho de borda desfeita, que apaga as linhas do
              globo sob o texto (sem ele, o texto caía a 2,8:1 nos cruzamentos; medido no pixel). */}
          <div className="relative isolate p-4 before:absolute before:inset-0 before:-z-10 before:rounded-[2rem] before:bg-background/90 before:blur-[18px] md:p-7">
            <h3 className="font-display tracking-titulo text-numero font-normal">{quemFaz.nome.titulo}</h3>
            <p className="mt-4 max-w-[56ch] text-corpo text-muted-foreground">{quemFaz.nome.texto}</p>
          </div>
          <svg viewBox="-8 -8 204 184" data-globo className="mov-globo relative order-first ml-4 w-24 md:order-none md:mr-6 md:ml-0 md:w-50" aria-hidden="true">
            <path d={LETRA_A} fill="currentColor" fillRule="evenodd" />
            <GloboDoLogotipo recorte="globo-do-nome" />
          </svg>
        </div>
      </Envelope>
    </Secao>
  );
}
