// O que a viagem do globo ao balcão divide entre o HTML (secoes/viagem.tsx), a ilha (ilhas/viagem.tsx) e o motor
// (ilhas/viagem-motor.ts), sem o three.js: a rota em telas de rolagem, o download dos dados e a viagem provisória.
// 01.12.2026 (decisão 74): o condutor viu, no ar, o balcão parado embaixo da capa e o globo desdobrando por cima dele.
// Era a reserva, que a página mostrava enquanto o motor carregava (cerca de 5 s no 4G): a capa sem a viagem desdobra o
// globo na carta, sobre a imagem do balcão; e, pronta a viagem, a rolagem saltava para o fim dela.

// ---- A rota (as fases em p, de 0 a 1) e o ritmo da rolagem -----------------------------------------------------------
// 0–0,16 o globo vira para Niterói e a câmera se aproxima; 0,16–0,40 a descida (o globo se abre em Niterói, no relevo);
// 0,40–0,62 o voo baixo sobre o relevo e a cidade; 0,62–0,82 a rua, até a porta; 0,82–1 a porta passa e o balcão.
export const F1 = 0.16;
export const F2 = 0.4;
export const F3 = 0.62;
// cada trecho: [telas de rolagem, p no começo, p no fim] (o compasso dos premiados: o trânsito rápido, os capítulos devagar).
// A versão "presa" (a decisão 38, item 1; a variante ?v=presa do protótipo): p parado é a cena segurada, no globo de frente
// para Niterói, na porta e no balcão. Só nesta seção a regra de 03.11 (nada preso na rolagem) não vale.
export const TRECHOS: [number, number, number][] = [
  [0.5, 0, F1],
  [0.3, F1, F1],
  [0.55, F1, F2],
  [0.55, F2, F3],
  [0.6, F3, 0.82],
  [0.25, 0.82, 0.82],
  [0.55, 0.82, 1],
  [0.45, 1, 1],
];
export const TELAS = TRECHOS.reduce((s, t) => s + t[0], 0);

// ---- O download dos dados, um só na visita -----------------------------------------------------------------------------
// A ilha o começa no load (a decisão 74), e o motor, quando chega, pega as mesmas promessas. Em etapas (a decisão 79): o
// globo primeiro (378 KB), que é tudo o que a viagem desenha no começo; o relevo (a grade e a máscara, 402 KB) e as curvas
// (589 KB, no formato compacto de ferramentas/compactar-curvas.mjs) só depois dele, para não dividirem a banda. Antes,
// um arquivo só de 2,17 MB e o globo, juntos. Os arquivos vão em gzip (o servidor não comprime o binário).
type Dados = { globo: Promise<ArrayBuffer>; relevo: Promise<ArrayBuffer>; curvas: Promise<ArrayBuffer> };
let dados: Dados | null = null;

async function baixar(caminho: string) {
  const r = await fetch(caminho);
  if (!r.ok) throw new Error(`${caminho}: ${r.status}`);
  const bruto = new Uint8Array(await r.arrayBuffer());
  // um proxy que já desfez o gzip entrega o binário puro: só descomprime o que começa com a assinatura do gzip
  if (bruto[0] !== 0x1f || bruto[1] !== 0x8b) return bruto.buffer;
  return new Response(new Blob([bruto]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
}

/** O globo, o relevo e as curvas, cada um na sua promessa; numa falha, a próxima chamada tenta de novo. */
export function dadosDaViagem(): Dados {
  if (!dados) {
    const globo = baixar("/viagem/globo.bin.gz");
    const depois = globo.catch(() => null);
    const relevo = depois.then(() => baixar("/viagem/relevo-grade.bin.gz"));
    const curvas = depois.then(() => baixar("/viagem/curvas.bin.gz"));
    dados = { globo, relevo, curvas };
    for (const p of [globo, relevo, curvas]) p.catch(() => (dados = null));
  }
  return dados;
}

// ---- A viagem provisória ------------------------------------------------------------------------------------------------
/**
 * Põe a seção no desenho da viagem (data-viva e as alturas que o motor mediria) antes da primeira pintura, quando ela
 * vai rodar: com script, com WebGL 2, sem a economia de dados, sem menos movimento e sem a pausa. Assim a reserva (o
 * balcão parado embaixo da capa) só aparece onde a viagem nunca roda, e a página não muda de altura quando o motor chega.
 * Vai ao HTML pelo toString, como script bloqueante no fim da seção (secoes/viagem.tsx), e roda de novo na ilha na volta a
 * / pela navegação do cliente (o React não executa o script): por isso, nada de fora dela além dos argumentos.
 * As contas são as do motor (medir, em viagem-motor.ts): Y0 a 156 unidades do pôster na mesa (o raio de 100 numa caixa
 * de 208) e, no celular, o pé das ações da capa (passagemNoCelular); a altura, Y0 mais as telas da rota e a do balcão.
 */
export function viagemProvisoria(jornada: HTMLElement, telas: number) {
  try {
    const n = navigator as Navigator & { connection?: { saveData?: boolean } };
    const h = document.documentElement;
    if (
      n.connection?.saveData ||
      typeof DecompressionStream === "undefined" ||
      typeof WebGL2RenderingContext === "undefined" ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      h.classList.contains("movimento-reduzido") ||
      h.classList.contains("ambiente-pausado")
    )
      return false;
    jornada.setAttribute("data-viva", "1");
    const mesa = matchMedia("(min-width: 64rem)").matches;
    const w = jornada.querySelector("[data-carta='poster']")?.getBoundingClientRect().width ?? 0;
    // no celular, a passagem quando as ações da capa saem da tela (a decisão 82; passagemNoCelular, abaixo)
    const acoes = jornada.querySelector("[data-ancora='capa-acoes']");
    const y0 = mesa ? Math.round(156 * (w > 0 ? w / 208 : 3.125)) : acoes ? Math.round(acoes.getBoundingClientRect().bottom + scrollY) : 4;
    jornada.style.setProperty("--altura-da-viagem", `${Math.round(y0 + (telas + 1) * innerHeight)}px`);
    const capa = jornada.querySelector("[data-carta-cena='capa']");
    if (capa) jornada.style.setProperty("--altura-da-capa", `${Math.round(capa.getBoundingClientRect().height)}px`);
    return true;
  } catch {
    return false;
  }
}

/**
 * A passagem no celular (a decisão 82): a rolagem em que as ações da capa saem do alto da tela. Até ela, o globo da capa
 * fica no lugar e gira (carta-viva.tsx), e o texto e as ações sobem por cima; dali, a viagem o assume e o amplia. Antes,
 * 4 px: a viagem ampliava o globo com as ações ainda na tela. A mesma conta vai na viagem provisória, acima.
 */
export function passagemNoCelular() {
  const acoes = document.querySelector("[data-ancora='capa-acoes']");
  return acoes ? Math.round(acoes.getBoundingClientRect().bottom + window.scrollY) : 4;
}
