// lib/contar.ts — o número que conta, escrevendo o texto direto, num nó que o React não redesenha
// (producao/esteira/13-tecnologia-e-estrutura.md, seção 3.9, item 5; 15-desempenho.md, seção 5.5; 16-acessibilidade.md,
// seção 3.11). Desde 10.11.2026, sem dependência.
// O HTML do servidor já traz o valor final: sem script e com movimento reduzido, é o que fica.
// O uso: o <span> que conta é filho de uma ilha, com aria-hidden="true", font-variant-numeric: tabular-nums e
// min-width em ch igual ao valor final (nenhum deslocamento); o valor final fica ao lado, em texto só para leitor de tela.
// Dispara uma vez, ao entrar na tela (contarAoEntrar). O número é do briefing: nada inventado (10-texto-e-conteudo.md).

export type OpcoesDeContagem = { de?: number; duracao?: number; casas?: number };

/** O formato do número em pt-BR, com as casas fixas (o mesmo do valor final do HTML). */
export const formatoDoNumero = (casas = 0) =>
  new Intl.NumberFormat("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });

/** A desaceleração da entrada (a cúbica de saída), de 0 a 1. */
export const desacelera = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

/**
 * Conta de `de` até `ate` em `duracao` ms, escrevendo o texto do elemento. Devolve a limpeza, que para a contagem e
 * deixa o valor final. Com movimento reduzido, não escreve nada (o HTML já tem o valor final).
 */
export function contar(el: HTMLElement, ate: number, { de = 0, duracao = 900, casas = 0 }: OpcoesDeContagem = {}) {
  const formato = formatoDoNumero(casas);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const inicio = performance.now();
  let quadro = 0;
  const passo = (agora: number) => {
    const t = Math.min(1, (agora - inicio) / duracao);
    el.textContent = formato.format(de + (ate - de) * desacelera(t));
    if (t < 1) quadro = requestAnimationFrame(passo);
  };
  quadro = requestAnimationFrame(passo);
  return () => {
    cancelAnimationFrame(quadro);
    el.textContent = formato.format(ate);
  };
}

/**
 * Conta uma vez, quando ao menos metade do elemento entra na tela. Devolve a limpeza (desliga o observador e,
 * se a contagem começou, deixa o valor final).
 */
export function contarAoEntrar(el: HTMLElement, ate: number, opcoes: OpcoesDeContagem = {}) {
  let parar: (() => void) | undefined;
  const observador = new IntersectionObserver(
    (entradas) => {
      if (!entradas.some((e) => e.isIntersecting)) return;
      observador.disconnect();
      parar = contar(el, ate, opcoes);
    },
    { threshold: 0.5 },
  );
  observador.observe(el);
  return () => {
    observador.disconnect();
    parar?.();
  };
}
