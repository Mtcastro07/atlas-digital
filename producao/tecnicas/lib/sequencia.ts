// tecnicas/lib/sequencia.ts — a parte pura da sequência de quadros (tecnicas/components/ilhas/sequencia-de-quadros.tsx;
// producao/esteira/09-movimento.md, seção 15.10; producao/esteira/08-imagem-e-fotografia.md, seção 9.3). Sem dependência:
// o teste é tecnicas/testes/sequencia.test.ts. Vai para lib/sequencia.ts do site, junto da ilha. Desde 18.11.2026.
//
// A sequência é a pasta que `ferramentas/preparar-video.mjs --tipo=rolagem` grava: 001.avif … NNN.avif e o quadros.json
// ({ quadros, largura, formato }). Os índices aqui começam em 0; o arquivo do índice 0 é o 001.

export type Formato = "avif" | "webp";

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** O arquivo do quadro `i` (de 0) na pasta pública: /videos/cena-rolagem/001.avif. */
export function caminhoDoQuadro(pasta: string, i: number, formato: Formato): string {
  return `${pasta.replace(/\/$/, "")}/${String(i + 1).padStart(3, "0")}.${formato}`;
}

/** O índice do quadro pelo progresso de 0 a 1 (o primeiro em 0, o último em 1). */
export function quadroDoProgresso(progresso: number, total: number): number {
  if (!(total > 0)) return 0;
  const p = Number.isFinite(progresso) ? limitar(progresso, 0, 1) : 0;
  return Math.round(p * (total - 1));
}

/**
 * O progresso da rolagem pelo retângulo do alvo na tela: 0 quando o topo dele chega a `inicio` da altura da tela (1 = o pé
 * da tela), 1 quando o pé dele chega a `fim` (0 = o alto da tela). Com a cena presa (o alvo alto, com o canvas `sticky`
 * dentro), o padrão `inicio: 0, fim: 1` percorre a sequência enquanto o canvas está preso.
 */
export function progressoDaRolagem({
  topo,
  altura,
  alturaDaTela,
  inicio = 1,
  fim = 0,
}: {
  topo: number;
  altura: number;
  alturaDaTela: number;
  inicio?: number;
  fim?: number;
}): number {
  const percurso = alturaDaTela * inicio - alturaDaTela * fim + altura;
  if (!(percurso > 0)) return topo <= alturaDaTela * inicio ? 1 : 0;
  return limitar((alturaDaTela * inicio - topo) / percurso, 0, 1);
}

/** O quadro pela posição do ponteiro na largura da tela (o retrato que segue o cursor). */
export function quadroDoPonteiro(x: number, larguraDaTela: number, total: number): number {
  if (!(larguraDaTela > 0)) return 0;
  return quadroDoProgresso(x / larguraDaTela, total);
}

/** O quadro depois de arrastar `dx` px a partir de `inicial`; com `laco` (o giro de 360°), dá a volta. */
export function quadroDoArraste(inicial: number, dx: number, pxPorQuadro: number, total: number, laco: boolean): number {
  if (!(total > 0)) return 0;
  const passo = pxPorQuadro > 0 ? Math.round(dx / pxPorQuadro) : 0;
  const i = inicial + passo;
  return laco ? ((i % total) + total) % total : limitar(i, 0, total - 1);
}

/**
 * A ordem de carga: o primeiro, o último e depois os meios, em largura (1/2, 1/4 e 3/4, …). Qualquer ponto da rolagem
 * ganha um quadro próximo cedo, e a sequência fica inteira no fim. Sem repetição.
 */
export function ordemDeCarga(total: number): number[] {
  if (!(total > 0)) return [];
  if (total === 1) return [0];
  const ordem = [0, total - 1];
  const visto = new Set(ordem);
  let intervalos: Array<[number, number]> = [[0, total - 1]];
  while (intervalos.length) {
    const proximos: Array<[number, number]> = [];
    for (const [a, b] of intervalos) {
      if (b - a < 2) continue;
      const m = Math.floor((a + b) / 2);
      if (!visto.has(m)) (visto.add(m), ordem.push(m));
      proximos.push([a, m], [m, b]);
    }
    intervalos = proximos;
  }
  for (let i = 0; i < total; i++) if (!visto.has(i)) ordem.push(i);
  return ordem;
}

/** O quadro carregado mais perto do desejado (o desejado, se já chegou); -1 se nenhum chegou. */
export function quadroMaisProximo(desejado: number, carregados: ArrayLike<boolean>): number {
  const n = carregados.length;
  if (!n) return -1;
  const d = limitar(Math.round(desejado), 0, n - 1);
  for (let r = 0; r < n; r++) {
    if (d - r >= 0 && carregados[d - r]) return d - r;
    if (d + r < n && carregados[d + r]) return d + r;
  }
  return -1;
}

/**
 * O recorte da imagem que cobre a tela (o `object-fit: cover` no canvas), com o ponto de foco de 0 a 1 em cada eixo
 * (0,5 e 0,5 = o centro). Devolve o retângulo da fonte, em px da imagem, para o drawImage.
 */
export function recorteCobrir(
  larguraDaImagem: number,
  alturaDaImagem: number,
  larguraDaTela: number,
  alturaDaTela: number,
  focoX = 0.5,
  focoY = 0.5,
): { sx: number; sy: number; sw: number; sh: number } {
  if (!(larguraDaImagem > 0 && alturaDaImagem > 0 && larguraDaTela > 0 && alturaDaTela > 0)) return { sx: 0, sy: 0, sw: larguraDaImagem, sh: alturaDaImagem };
  const escala = Math.max(larguraDaTela / larguraDaImagem, alturaDaTela / alturaDaImagem);
  const sw = larguraDaTela / escala;
  const sh = alturaDaTela / escala;
  return { sx: (larguraDaImagem - sw) * limitar(focoX, 0, 1), sy: (alturaDaImagem - sh) * limitar(focoY, 0, 1), sw, sh };
}
