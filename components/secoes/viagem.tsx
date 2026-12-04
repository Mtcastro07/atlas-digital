import { Celular } from "@/components/aparelho/celular";
import { IlhaDaViagem } from "@/components/ilhas/viagem";
import { ROLAGEM, viagemProvisoria } from "@/components/ilhas/viagem-comum";
import { contato } from "@/conteudo/site";

import { celularDoDemonstrativo } from "./destaques";
import destaques from "./destaques.module.css";
import css from "./viagem.module.css";

/**
 * A viagem do globo ao balcão (o item 32; decisões 34, 36, 37 e 38 de registros/atlas/decisoes.md; a parte AS, 26.11.2026):
 * envolve a capa. No HTML (sem script, sem WebGL, na carga, na pausa e com movimento reduzido), a reserva: a capa como
 * sempre e, logo abaixo, o balcão parado, numa tela. Com a viagem pronta (ilhas/viagem.tsx), o palco fica atrás da capa,
 * preso ao alto da tela enquanto a câmera desce do globo ao balcão (a versão "presa" do protótipo, aprovada na decisão 38:
 * a imagem se segura no globo, na porta e no balcão), e a capa passa por cima dele, sem o fundo. Para o leitor de tela, a viagem é uma imagem só (um rótulo, sem
 * texto à vista), depois da capa; o canvas, o ponto e o rótulo desenhado ("Niterói", em CSS) ficam fora da árvore.
 */
// o nome da viagem para o leitor de tela, no lugar do desenho (o canvas) ou da imagem de reserva: nenhum texto à vista
// (a parte BU, 28.11.2026: até então, "num comércio de Icaraí", que não batia com o celular da barbearia de Santa Rosa)
// a viagem provisória (a decisão 74; ilhas/viagem-comum.ts), bloqueante, logo depois da capa (ela mede o pôster e a capa)
const PROVISORIA = `(${viagemProvisoria.toString()})(document.currentScript.parentElement, ${ROLAGEM})`;

const DESCRICAO =
  "Do globo, a câmera desce até Niterói e entra num comércio da cidade, até o balcão, onde está o celular com o site de exemplo da Barbearia Santa Rosa.";

export function Viagem({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: o script abaixo põe data-viva e as alturas antes de o React hidratar
    <div data-carta-cena="viagem" className={css.jornada} suppressHydrationWarning>
      <div aria-hidden="true" className={css.palco}>
        <canvas data-viagem="canvas" className={css.canvas} />
        <span data-viagem="ponto" className={css.ponto} />
        <span data-viagem="rotulo" data-texto={contato.cidade} className={css.rotulo} />
      </div>
      {/* a decisão 52 (27.11.2026): no fim, o celular dos Destaques aceso no balcão; com a rolagem, ele voa até o lugar dele
          na página e lá o entrega (o motor). Fora da árvore: o dos Destaques é o que se lê. Desde a decisão 87, num trilho
          preso à tela como o palco (e solto com ele): a rolagem nativa o carrega, e o script só faz o caminho */}
      <div className={css.trilho}>
        <div aria-hidden="true" data-viagem="voo" className={css.voo}>
          <Celular {...celularDoDemonstrativo} alt="" className={destaques.aparelho} />
        </div>
      </div>
      <div className={css.sobre}>{children}</div>
      <script dangerouslySetInnerHTML={{ __html: PROVISORIA }} />
      {/* para o leitor de tela, a viagem é uma imagem só, lida depois da capa, nos dois modos */}
      <span role="img" aria-label={DESCRICAO} className="sr-only" />
      <picture className={css.reserva}>
        <source media="(width < 64rem)" type="image/avif" srcSet="/viagem/balcao-celular-780.avif 780w, /viagem/balcao-celular-1170.avif 1170w" sizes="100vw" />
        <source media="(width < 64rem)" type="image/webp" srcSet="/viagem/balcao-celular-780.webp 780w, /viagem/balcao-celular-1170.webp 1170w" sizes="100vw" />
        <source type="image/avif" srcSet="/viagem/balcao-1440.avif 1440w, /viagem/balcao-2880.avif 2880w" sizes="100vw" />
        <img src="/viagem/balcao-1440.webp" srcSet="/viagem/balcao-1440.webp 1440w, /viagem/balcao-2880.webp 2880w" sizes="100vw" alt="" width={1440} height={900} loading="lazy" decoding="async" />
      </picture>
      <IlhaDaViagem />
    </div>
  );
}
