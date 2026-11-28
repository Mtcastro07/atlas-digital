import { cn } from "@/lib/utils";

// O globo do logotipo em traço, ampliado, ao fundo do cartão de vidro
// líquido de "O Atlas" (secoes/quem-faz.tsx). Mesma construção do globo
// medido do cartão (components/marca/logotipo.tsx): círculo, um meridiano
// com 0,45 do raio e dois paralelos a ±0,345 do raio; a retícula
// secundária, apagada, só dá escala. Coordenadas num quadrado de -100 a
// 100, raio 90. Parado, ao fundo do cartão; com `girando` (a figura de
// O Atlas, desde 03/10), os meridianos andam devagar: cada um percorre a
// sua longitude, uma volta a cada 36 s (.mov-longitude, app/movimento.css).
//
// Cada meridiano é uma elipse do tamanho do globo estreitada por scaleX
// até a largura aparente da sua longitude (o cosseno; .vd-meridiano,
// app/vidro.css).
//
// Com `ponto` (desde 19.11.2026; as telas p6 e 10; o contrato da construção,
// seção 4.8): o ponto de bronze em Niterói (22°53′ S), no meridiano da
// marca, a 0,389 do raio abaixo do equador e, em repouso, a 0,4127 do raio
// à direita do eixo (0,448 × cos 22°53′). Com `girando`, ele anda com o
// meridiano (a mesma fase, 36 s), a 35% na metade de trás; para na pausa e
// fora da tela, e fica parado com movimento reduzido (.mov-ponto,
// app/movimento.css). O globo e o ponto vão então num invólucro que recebe o
// `className` (o tamanho e o lugar); sem `ponto`, o desenho é o de antes. Até
// a parte G (23.11.2026), só na mesa; desde ela, também no celular (as telas
// m06-a e m09-p6). A medida do
// anel, do miolo, do traço e do fundo vem das variáveis --ponto-anel,
// --ponto-miolo, --ponto-traco e --ponto-fundo (o padrão é o da p6;
// app/vidro.css).

const R = 90;
const PARALELO = R * 0.345;
const corda = (y: number) => Math.sqrt(R * R - y * y);

/** Fase do meridiano da marca: o cosseno de 2π·fase é 0,448 (0,45 do raio). */
const FASE_DA_MARCA = Math.acos(0.448) / (2 * Math.PI);
/** Duração de uma volta do globo que gira, em segundos (igual a `animation-duration` de .mov-longitude). */
const VOLTA = 36;

/** Quatro meridianos, a cada 45° de longitude; o primeiro é o da marca. */
const MERIDIANOS = [0, 1, 2, 3].map((k) => {
  const fase = FASE_DA_MARCA + k / 8;
  // Atraso negativo: a animação começa no ponto da volta em que a largura é o cosseno da fase (a mesma do desenho parado).
  return { fase, escala: Math.cos(2 * Math.PI * fase), atraso: `-${(fase * VOLTA).toFixed(2)}s`, marca: k === 0 };
});

type GloboProps = {
  className?: string;
  girando?: boolean;
  /** O ponto de Niterói: parado, ou girando com o globo (`girando`). */
  ponto?: boolean;
  /** O data-ancora do ponto (a fidelidade às telas; regra 1.2.8 do contrato da construção). */
  ancoraDoPonto?: string;
};

export function Globo({ className, girando = false, ponto = false, ancoraDoPonto }: GloboProps) {
  const reticula = R * 0.66;

  const globo = (
    <svg viewBox="-100 -100 200 200" aria-hidden="true" className={cn("vd-globo", ponto ? "absolute inset-0 size-full" : className)}>
      <g className="reticula">
        {[-reticula, reticula].map((y) => (
          <path key={y} d={`M${-corda(y)} ${y}H${corda(y)}`} />
        ))}
      </g>
      {MERIDIANOS.map((m) => (
        <g
          key={m.fase}
          className={cn("vd-meridiano", m.marca ? "marca" : "reticula", girando && "mov-longitude")}
          style={{ "--escala": m.escala.toFixed(4), "--atraso-longitude": m.atraso } as React.CSSProperties}
        >
          <ellipse rx={R} ry={R} />
        </g>
      ))}
      <g className="marca">
        <circle r={R} />
        {[-PARALELO, PARALELO].map((y) => (
          <path key={y} d={`M${-corda(y)} ${y}H${corda(y)}`} />
        ))}
      </g>
    </svg>
  );
  if (!ponto) return globo;
  return (
    <span className={cn("vd-globo-com-ponto relative block", className)}>
      {globo}
      <span aria-hidden="true" data-ancora={ancoraDoPonto} className={cn("vd-ponto", girando && "mov-ponto")} />
    </span>
  );
}
