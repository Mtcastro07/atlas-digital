// A máscara da capa na mesa (a hachura do globo rareia atrás do título), na coordenada da página. A carta a faz
// (carta-viva.tsx, medir) e a usava sozinha; desde a decisão 90 (02.12.2026), com a viagem pronta, o globo da capa é o
// primeiro quadro da viagem desde o alto (viagem-quadros.ts), e é ela quem a aplica. No celular, não há máscara (o véu do
// CSS cuida do lide). Sem DOM: só a folha e a versão, que muda a cada máscara nova.

export const mascaraDaCapa: { folha: HTMLCanvasElement | null; versao: number } = { folha: null, versao: 0 };
