import { cn } from "@/lib/utils";

// O contorno do município de Niterói e os bairros dos três sites de exemplo (a parte AF, 25.11.2026; decisoes.md, itens 28 e
// 29: as adições 13 e 30). O contorno é o limite oficial do IBGE (a malha do município 3303302, na qualidade máxima,
// https://servicodados.ibge.gov.br/api/v3/malhas/municipios/3303302; dado público), o anel principal, sem as ilhas,
// simplificado (Douglas-Peucker, de 293 para 103 pontos) e projetado em equirretangular a 22°55′ S, num quadro de 200 de
// largura. Os bairros são o centro das relações de limite do OpenStreetMap (Nominatim, 25.11.2026; © colaboradores do
// OpenStreetMap, ODbL), no mesmo quadro. A receita está no relatório da parte AF. Nada se pede à rede no uso.

export const QUADRO = { largura: 200, altura: 149.1 };

const CONTORNO =
  "M36 0L31 8.6L28.8 7.5L29.9 10.3L26.5 12.1L26.9 25.6L25.1 10.8L23 10.2L12.3 19.3L21.8 23L20.2 24.7L24 30.1L18.2 31.7L15.8 25.9L8.9 24.3L5 25.6L2.5 34.3L5.8 34.1L8.1 37.2L8.2 42.5L13.1 43.3L10.3 47.5L0.8 49.5L0 56.2L5.7 62.2L5.9 65.6L7.1 62.4L11.7 61.9L13.6 58.4L20.1 57.4L28.4 65.4L28 70.6L39.1 68.9L44.5 71L44.1 83L37.4 93.1L26.7 94L24.3 90.8L25.4 85.6L21 88.6L18.2 79L13.2 79.4L14.4 88.1L10.5 89.9L10.1 94.2L1.4 97.7L21.6 96.4L22.7 101L17.3 103.6L17.6 106.1L25.1 105.5L27.6 111.5L24.1 112.6L28.4 115.7L35.8 116.6L38.3 114.6L43.5 117.3L69.7 119.5L72.6 123.3L92.1 127.5L98.9 138.1L92.5 143.9L91.7 148.2L93.3 149.1L99.1 146.7L105.3 140.4L107.2 142.2L108.8 140.7L116 142L117.8 147.9L122.1 147.5L122.6 141.5L133.2 143.6L123.2 136.5L121.9 132.1L124.6 129.3L124.9 123.8L134.7 119.3L135.2 113.1L142 110.8L145.4 105.8L157.6 100L159.1 95.8L169 88.7L167.5 83.9L174.9 78.3L176.2 74.5L198.4 62.8L200 56.6L195.9 53.2L166.4 63.1L164.4 61.2L162.6 42.9L158.7 38.1L138.6 41.8L118.3 23.7L110.9 25.2L103.7 19.8L96 18.6L92.8 20.5L75.2 16.2L70.6 12.6L43.9 5.6Z";

/** O lugar de cada bairro no quadro do contorno (x, y). */
export const BAIRROS: Record<string, { x: number; y: number }> = {
  Icaraí: { x: 33.5, y: 57.2 },
  Engenhoca: { x: 45.9, y: 18.2 },
  "Santa Rosa": { x: 44.4, y: 51.1 },
};

/** O lugar de um bairro em porcentagem do quadro, para posicionar peças do DOM sobre o contorno. */
export const emPorcento = (bairro: string) => ({ left: `${(BAIRROS[bairro].x / QUADRO.largura) * 100}%`, top: `${(BAIRROS[bairro].y / QUADRO.altura) * 100}%` });

/** O contorno, só desenho (aria-hidden), na cor do texto (`currentColor`); com `pontos`, os bairros em bronze. */
export function ContornoDeNiteroi({ className, pontos = [] }: { className?: string; pontos?: readonly string[] }) {
  return (
    <svg viewBox={`0 0 ${QUADRO.largura} ${QUADRO.altura}`} aria-hidden="true" className={cn("overflow-visible", className)}>
      <path d={CONTORNO} fill="currentColor" fillOpacity={0.04} stroke="currentColor" strokeOpacity={0.38} strokeWidth={1.2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      {pontos.map((b) => (
        <circle key={b} cx={BAIRROS[b].x} cy={BAIRROS[b].y} r={3.2} fill="#d9a76b" />
      ))}
    </svg>
  );
}
