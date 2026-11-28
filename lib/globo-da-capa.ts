/**
 * O globo da capa, entre os dois motores do início: o da carta (ilhas/carta-viva.tsx), que o gira no alto, e o da viagem
 * (ilhas/viagem-motor.ts, a parte AS; decisões 36 e 37), que o assume ao rolar e o leva até o balcão. O da carta escreve
 * aqui a longitude no centro da vista a cada quadro; a viagem a lê quando assume, e o globo continua de onde estava.
 */
export const globoDaCapa = { lon: -36 };

const RAD = Math.PI / 180;
const norm = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;

/**
 * O ponto subsolar na hora dada, em graus: a declinação e a equação do tempo pela série de Spencer (a da NOAA, com erro
 * abaixo de 0,5°, sem rede). O dia e a noite reais sobre o globo (a parte AF, 25.11.2026; decisoes.md, itens 28 e 29: a
 * adição 15): a noite na hora em que a página abre.
 */
export function subsolar(d: Date) {
  const inicioDoAno = Date.UTC(d.getUTCFullYear(), 0, 1);
  const horas = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600;
  const g = ((2 * Math.PI) / 365) * (Math.floor((d.getTime() - inicioDoAno) / 864e5) + (horas - 12) / 24);
  const dec = 0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) + 0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const eqt = 229.18 * (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  return { lat: dec / RAD, lon: norm(-15 * (horas - 12 + eqt / 60)) };
}
