import type { Metadata } from "next";

import { Envelope } from "@/components/estrutura";
import { IconeSeta } from "@/components/icones";
import { CaminhoDeVolta } from "@/components/ilhas/caminho-de-volta";
import { Logotipo } from "@/components/marca/logotipo";
import { Lide } from "@/components/tipografia";
import { buttonVariants } from "@/components/ui/button";
import { acaoOrcamento, contato, rodape } from "@/conteudo/site";

export const metadata: Metadata = { title: "Página não encontrada · Atlas Digital" };

/**
 * Página inexistente: o caminho de volta, na mesma linguagem do site — o
 * título no degrau das aberturas (text-display) e o lide do site (até
 * 03/10, uma cópia das classes dele, em Archivo Light).
 * Desde a parte D (24.11.2026; a proposta dos críticos de fora, aceita pelo condutor), o relevo da entrada da baía, o
 * mesmo do Fim (public/fim/, Copernicus DEM), parado no pé da página, apagado no alto; o texto sobe para cima dele.
 * A 404 não tem o rodapé do site: a nota da licença do Copernicus (art. 6, a e b; decisão 112) fica nela mesma, embaixo
 * dos contatos, no miúdo do rodapé.
 * Desde a parte AE (25.11.2026; decisoes.md, item 28, a adição 6), o ponto de Niterói fora do lugar, no mar do relevo,
 * e um traço pontilhado até "Voltar ao início" (ilhas/caminho-de-volta.tsx): a página perdida vira a carta com o caminho
 * de volta. A caixa do ponto repete a do relevo, e o ponto fica no mar de cada recorte (o celular e a chapa da mesa).
 */
export default function NaoEncontrada() {
  return (
    // id="conteudo": o destino do vínculo "Ir para o conteúdo", do layout raiz.
    // O estilo do relevo fica nas classes, e não num módulo: a 404 é do layout raiz, e a folha dela iria a toda página, até
    // às demos. No celular, o recorte de 390 × 390 da tela m07; na mesa, a chapa de 1440 × 488; mais largo que a chapa
    // (o celular acima de 430 px, o tablet), as bordas dos lados também se apagam; acima de 1440, a chapa cresce com a
    // janela, de borda a borda (decisoes.md, item 42; a parte AZ).
    <main id="conteudo" tabIndex={-1} data-tom="escuro" className="relative grid min-h-svh items-center overflow-hidden pb-[200px] text-center lg:pb-[240px]">
      <picture aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 -ml-[195px] h-[390px] w-[390px] lg:ml-[calc(max(1440px,100vw)/-2)] lg:h-[calc(max(1440px,100vw)*0.338889)] lg:w-[max(1440px,100vw)]">
        <source media="(width < 64rem)" srcSet="/fim/relevo-celular.webp" width={975} height={976} />
        <img
          src="/fim/relevo-1440.webp"
          srcSet="/fim/relevo-1440.webp 1440w, /fim/relevo-2880.webp 2880w"
          sizes="max(1440px, 100vw)"
          alt=""
          width={1440}
          height={488}
          decoding="async"
          className="block size-full [mask-image:linear-gradient(180deg,transparent_0,#000_45%)] lg:[mask-image:linear-gradient(180deg,transparent_0,#000_55%)] min-[430px]:max-lg:[mask-image:linear-gradient(180deg,transparent_0,#000_50%),linear-gradient(90deg,transparent,#000_18%,#000_82%,transparent)] min-[430px]:max-lg:[mask-composite:intersect]"
        />
      </picture>
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 -ml-[195px] h-[390px] w-[390px] lg:ml-[calc(max(1440px,100vw)/-2)] lg:h-[calc(max(1440px,100vw)*0.338889)] lg:w-[max(1440px,100vw)]">
        <svg
          data-ponto-perdido=""
          viewBox="-14 -14 28 28"
          className="absolute top-[62.8%] left-[57.7%] size-7 -translate-1/2 transition-[opacity,scale] delay-300 duration-500 ease-atlas starting:scale-50 starting:opacity-0 motion-reduce:transition-none in-[.movimento-reduzido]:transition-none lg:top-[61.5%] lg:left-[72.2%]"
        >
          <circle r="13" fill="none" stroke="#d9a76b" strokeOpacity=".5" strokeWidth="1.6" />
          <circle r="4.7" fill="#d9a76b" />
        </svg>
      </div>
      <CaminhoDeVolta />
      <Envelope className="relative py-16">
        <a
          href="/"
          aria-label="Atlas Digital — início"
          className="inline-flex min-h-11 items-center text-foreground transition-colors duration-300 ease-atlas motion-reduce:hover:text-accent"
        >
          <Logotipo recorte="globo-404" className="h-[34px] w-auto" decorativo />
        </a>
        <p className="mt-14 text-rotulo font-semibold text-accent">Erro 404</p>
        <h1 className="mx-auto mt-3 max-w-[14ch] text-display">Esta página não existe</h1>
        <Lide className="mx-auto mt-6 max-w-[44ch]">
          O endereço pode ter mudado, ou foi digitado com algum caractere a mais. O restante do site continua no lugar.
        </Lide>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          <a href="/" data-volta="" className={buttonVariants({ size: "lg" })}>
            Voltar ao início
          </a>
          {/* O destino já é um caminho (/orcamento). Até 03/10, levava "/" na frente e virava //orcamento, outro domínio. */}
          <a href={acaoOrcamento.destino} className={buttonVariants({ variant: "link", size: "link" })}>
            {acaoOrcamento.rotulo}
            <IconeSeta className="size-3.5" />
          </a>
        </div>
        <p data-contatos="" className="mt-16 text-rotulo text-muted-foreground">
          {contato.dominio} · {contato.email}
        </p>
        <p data-atribuicao="" className="mx-auto mt-4 max-w-[62ch] text-rotulo leading-[1.5] text-balance text-muted-foreground max-lg:text-nota">
          {rodape.atribuicao}
        </p>
      </Envelope>
    </main>
  );
}
