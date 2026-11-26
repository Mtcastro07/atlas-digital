"use client";
// tecnicas/components/ilhas/video-de-ambiente.tsx — o vídeo de ambiente (producao/esteira/08-imagem-e-fotografia.md, seção 9;
// producao/esteira/09-movimento.md, seção 15.6, item 4; producao/tecnicas/README.md). Desde 10.11.2026. Sem dependência.
//
// O que faz: um <video muted playsInline loop preload="none" poster>, sem som e sem controles próprios, que só toca à vista
// (a metade dele na tela), sem a economia de dados, sem movimento reduzido (do sistema ou do "Reduzir movimento" do
// controle) e sem a pausa do ambiente (ambiente-pausado na <html>, pela ilha de pausa da base, que vai ao cabeçalho: o vídeo
// em laço passa de 5 s, e a pausa é lei, WCAG 2.2.2). Nos três últimos casos, fica o pôster, que é a imagem principal
// (o width e o height dão o lugar: CLS 0). Decorativo: aria-hidden e fora do teclado; o que ele mostra que informa está no
// texto da página. Sem script, o pôster.
//
// As fontes em ordem (o AV1, depois o H.264; a do celular, com `media`, antes da da mesa), servidas do próprio domínio: o MP4
// progressivo não pede bloco na política (13-tecnologia-e-estrutura.md, seção 5.4).
import { useEffect, useRef } from "react";
import { aoMudarOMovimento } from "@/components/ilhas/controle-do-movimento";

export type FonteDoVideo = { src: string; type: string; media?: string };

export function VideoDeAmbiente({
  fontes,
  poster,
  largura,
  altura,
  className,
}: {
  fontes: FonteDoVideo[];
  /** O pôster: o quadro escolhido, preparado como as fotos (a versão reduzida e a da carga). */
  poster: string;
  largura: number;
  altura: number;
  className?: string;
}) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const html = document.documentElement;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    let aVista = false;
    let menos = true;
    const decidir = () => {
      const tocar = aVista && !menos && !saveData && !html.classList.contains("ambiente-pausado");
      if (tocar && v.paused) v.play().catch(() => undefined);
      else if (!tocar && !v.paused) v.pause();
    };
    const io = new IntersectionObserver(([e]) => ((aVista = e.intersectionRatio >= 0.5), decidir()), { threshold: [0, 0.5] });
    io.observe(v);
    const mo = new MutationObserver(decidir);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    const parar = aoMudarOMovimento((m) => {
      menos = m;
      // No reduzido, volta ao pôster (o primeiro quadro não é o pôster, e o pôster é a versão reduzida).
      if (m && v.currentTime > 0) v.load();
      decidir();
    });
    return () => (io.disconnect(), mo.disconnect(), parar(), v.pause());
  }, []);

  return (
    <div data-ambiente="" className={className}>
      <video
        ref={video}
        muted
        playsInline
        loop
        preload="none"
        poster={poster}
        width={largura}
        height={altura}
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
        className="block size-full object-cover"
      >
        {fontes.map((f) => (
          <source key={f.src} src={f.src} type={f.type} media={f.media} />
        ))}
      </video>
    </div>
  );
}
