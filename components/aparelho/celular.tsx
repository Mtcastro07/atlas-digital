import { TiltCard } from "@/components/ui/spell/tilt-card";
import { cn } from "@/lib/utils";

type Marcador = { numero: number; x: number; y: number };

type CelularProps = {
  /** Imagem da tela, 390 × 844 (public/telas/). */
  src: string;
  /** A mesma tela em mais larguras (`srcSet` e `sizes` do img; desde 16/10, o demonstrativo do início). */
  srcSet?: string;
  sizes?: string;
  /** Descrição do que a tela mostra. */
  alt: string;
  /** Marcadores numerados, em % da tela (conteudo/telas-posicoes.json). */
  marcadores?: Marcador[];
  /** Inclina em 3D sob o ponteiro, com o brilho que o acompanha (Spell UI, Tilt Card; desde 03/10). */
  inclina?: boolean;
  /** A página inteira do site, 390 px de largura e `altura` de alto, que a tela desce e sobe sozinha (app/movimento.css, .vd-rola). */
  pagina?: { src: string; srcSet: string; altura: number };
  className?: string;
};

/**
 * Celular com a tela de um demonstrativo. A moldura é CSS puro e escala
 * com a largura do contêiner (.vd-aparelho, app/vidro.css); a tela é uma
 * única imagem — bem mais leve para hidratar do que a tela em HTML.
 * Enquanto a imagem não chega, a tela se desenha em linhas finas, uma vez
 * (vd-gravura, desde a parte AE; antes, o pulso do vd-esqueleto; até 03/10,
 * ficava branca). A imagem é preguiçosa: os celulares ficam abaixo
 * da dobra desde que saíram da capa (03/10).
 */
export function Celular({ src, srcSet, sizes, alt, marcadores = [], inclina, pagina, className }: CelularProps) {
  const aparelho = (
    <div className="vd-celular">
      <div className="vd-tela">
        {/* A espera em gravura (a parte AE; app/vidro.css): por baixo da imagem, que, sem fundo, a deixa à vista até chegar. */}
        <span aria-hidden="true" data-ambiente="" className="vd-gravura" />
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={390}
          height={844}
          loading="lazy"
          fetchPriority="auto"
          decoding="async"
          className="relative"
        />
        {pagina && (
          <span
            aria-hidden="true"
            data-ambiente=""
            className="vd-rola"
            style={{ "--fim": `${(-(1 - 844 / pagina.altura) * 100).toFixed(2)}%` } as React.CSSProperties}
          >
            <img src={pagina.src} srcSet={pagina.srcSet} sizes={sizes} alt="" width={390} height={pagina.altura} loading="lazy" decoding="async" />
          </span>
        )}
        {marcadores.map((m) => (
          <span
            key={m.numero}
            data-marcador={m.numero}
            aria-hidden="true"
            className="vd-marcador"
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
          >
            {m.numero}{" "}
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div className={cn("vd-aparelho", className)}>
      {inclina ? (
        <TiltCard limite={7} raio="15cqw">
          {aparelho}
        </TiltCard>
      ) : (
        aparelho
      )}
    </div>
  );
}
