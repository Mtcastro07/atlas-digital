// lib/arraste.ts — o gesto 1:1, o elástico além do limite e a soltura para o destino, sem dependência
// (producao/esteira/09-movimento.md, seção 16, "O gesto 1:1 e o elástico"). Desde 10.11.2026.
// As funções puras (a velocidade, a resistência, os limites e o destino) se testam em testes/arraste.test.ts;
// `arrastar` liga os eventos de ponteiro a um elemento numa ilha ("use client").
// Nunca o único caminho: a peça que se arrasta tem também o botão, as setas e o teclado (WCAG 2.5.7 e 2.1.1).
// A rolagem da página nunca é sequestrada: o trilho horizontal deixa o eixo vertical nativo (touch-action: pan-y).
import { curva } from "./movimento.ts";

export type Amostra = { t: number; valor: number };
export type Limites = readonly [minimo: number, maximo: number];

/** A janela da velocidade, em ms, e os dois limiares do Vaul (src/constants.ts, MIT): 0,4 px/ms e 25% do curso. */
export const JANELA_DA_VELOCIDADE = 100;
export const LIMIAR_DE_VELOCIDADE = 0.4;
export const FRACAO_PARA_FECHAR = 0.25;
/** A constante do elástico [NV: a leitura corrente do iOS, sem fonte primária]. */
export const CONSTANTE_DO_ELASTICO = 0.55;

/**
 * A velocidade no fim do gesto, em px/ms: a média dos trechos dos últimos 100 ms, cada um pesado pela duração e pela
 * proximidade do fim [I: resiste ao último evento torto melhor que só o início e o fim, que o Vaul usa].
 */
export function velocidade(amostras: readonly Amostra[], janela = JANELA_DA_VELOCIDADE): number {
  if (amostras.length < 2) return 0;
  const fim = amostras[amostras.length - 1].t;
  let soma = 0;
  let pesos = 0;
  for (let i = 1; i < amostras.length; i++) {
    const a = amostras[i - 1];
    const b = amostras[i];
    if (b.t < fim - janela) continue;
    const dt = b.t - a.t;
    if (dt <= 0) continue;
    const peso = dt * (1 - (fim - b.t) / (janela * 2));
    soma += ((b.valor - a.valor) / dt) * peso;
    pesos += peso;
  }
  return pesos ? soma / pesos : 0;
}

/** O elástico: quanto cede uma distância d além do limite, numa peça de dimensão dim (cede cada vez menos). */
export const resistencia = (d: number, dim: number) =>
  Math.sign(d) * dim * (1 - 1 / ((Math.abs(d) * CONSTANTE_DO_ELASTICO) / Math.max(1, dim) + 1));

/** A alternativa do Vaul (src/helpers.ts, MIT): o amortecimento logarítmico. */
export const resistenciaLogaritmica = (d: number) => Math.sign(d) * Math.max(0, 8 * (Math.log(Math.abs(d) + 1) - 2));

/** O valor que o dedo pede, com o elástico além dos limites. */
export function aplicarLimites(valor: number, [minimo, maximo]: Limites, dim: number): number {
  if (valor > maximo) return maximo + resistencia(valor - maximo, dim);
  if (valor < minimo) return minimo - resistencia(minimo - valor, dim);
  return valor;
}

/**
 * O destino da soltura. Acima do limiar de velocidade, o destino seguinte na direção do arremesso; abaixo, entre os
 * dois destinos vizinhos, o seguinte se o gesto já passou da fração do trecho (a folha fecha com 25%; a galeria,
 * com a metade, que é o mais perto). Sem destinos, o valor preso aos limites.
 */
export function destinoDaSoltura({
  valor,
  velocidade: v,
  origem,
  destinos,
  limites,
  fracao = 0.5,
  limiar = LIMIAR_DE_VELOCIDADE,
}: {
  valor: number;
  velocidade: number;
  origem: number;
  destinos?: readonly number[];
  limites: Limites;
  fracao?: number;
  limiar?: number;
}): number {
  const preso = Math.min(limites[1], Math.max(limites[0], valor));
  if (!destinos?.length) return preso;
  const d = [...destinos].sort((a, b) => a - b);
  if (Math.abs(v) > limiar) {
    if (v > 0) return d.find((x) => x > valor) ?? d[d.length - 1];
    return [...d].reverse().find((x) => x < valor) ?? d[0];
  }
  if (preso <= d[0]) return d[0];
  if (preso >= d[d.length - 1]) return d[d.length - 1];
  const i = d.findIndex((x) => x > preso);
  const a = d[i - 1];
  const b = d[i];
  const trecho = b - a;
  if (preso >= origem) return preso - a >= fracao * trecho ? b : a; // indo para b
  return b - preso >= fracao * trecho ? a : b; // indo para a
}

export type OpcoesDoArraste = {
  eixo: "x" | "y";
  limites: Limites;
  /** Os pontos de parada (a folha aberta e fechada; cada foto da galeria). */
  destinos?: readonly number[];
  /** O valor de partida (o destino em que a peça está). */
  valorInicial?: number;
  /** A fração do trecho que troca de destino sem arremesso: 0,25 na folha que fecha; 0,5 (o padrão) na galeria. */
  fracao?: number;
  aoMover?: (valor: number) => void;
  aoSoltar?: (r: { valor: number; velocidade: number; destino: number }) => void;
};

/**
 * Liga o arraste a um elemento. Durante o gesto, nada se interpola: a classe `arrastando` (com `transition: none` no
 * CSS do site) e o transform escrito direto. Na soltura, o destino chega pela curva da folha em 450 ms, pela Web
 * Animations API; com movimento reduzido, o arraste continua 1:1 e o destino chega por dissolução de até 150 ms.
 * Devolve a função que desfaz os ouvintes.
 */
export function arrastar(elemento: HTMLElement, opcoes: OpcoesDoArraste): () => void {
  const { eixo, limites, destinos, fracao, aoMover, aoSoltar } = opcoes;
  let atual = opcoes.valorInicial ?? destinos?.[0] ?? limites[0];
  let inicioDoPonteiro = 0;
  let origem = atual;
  let ponteiro: number | null = null;
  let amostras: Amostra[] = [];
  let moveu = false;
  let animacao: Animation | null = null;

  const escrever = (v: number) => {
    elemento.style.transform = eixo === "x" ? `translate3d(${v}px, 0, 0)` : `translate3d(0, ${v}px, 0)`;
  };
  const coordenada = (e: PointerEvent) => (eixo === "x" ? e.clientX : e.clientY);
  const dimensao = () => {
    const r = elemento.getBoundingClientRect();
    return eixo === "x" ? r.width : r.height;
  };

  elemento.style.touchAction = eixo === "x" ? "pan-y" : "pan-x";
  escrever(atual);

  const descer = (e: PointerEvent) => {
    if (ponteiro !== null || (e.pointerType === "mouse" && e.button !== 0)) return;
    ponteiro = e.pointerId;
    elemento.setPointerCapture(e.pointerId);
    if (animacao) {
      // A peça parada onde estava, e não no fim da animação: o dedo a pega no ar.
      const m = new DOMMatrixReadOnly(getComputedStyle(elemento).transform);
      atual = eixo === "x" ? m.m41 : m.m42;
      animacao.cancel();
      animacao = null;
      escrever(atual);
    }
    inicioDoPonteiro = coordenada(e);
    origem = atual;
    amostras = [{ t: e.timeStamp, valor: atual }];
    moveu = false;
    elemento.classList.add("arrastando");
  };

  const mover = (e: PointerEvent) => {
    if (e.pointerId !== ponteiro) return;
    const delta = coordenada(e) - inicioDoPonteiro;
    if (Math.abs(delta) > 4) moveu = true;
    atual = aplicarLimites(origem + delta, limites, dimensao());
    amostras.push({ t: e.timeStamp, valor: atual });
    if (amostras.length > 20) amostras.shift();
    escrever(atual);
    aoMover?.(atual);
  };

  const soltar = (e: PointerEvent) => {
    if (e.pointerId !== ponteiro) return;
    ponteiro = null;
    elemento.classList.remove("arrastando");
    const v = velocidade(amostras);
    const destino = destinoDaSoltura({ valor: atual, velocidade: v, origem, destinos, limites, fracao });
    const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const de = atual;
    atual = destino;
    escrever(destino);
    if (de !== destino) {
      const quadro = (x: number) => ({ transform: eixo === "x" ? `translate3d(${x}px, 0, 0)` : `translate3d(0, ${x}px, 0)` });
      animacao = reduzido
        ? elemento.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 150, easing: "linear" })
        : elemento.animate([quadro(de), quadro(destino)], {
            duration: 450,
            easing: `cubic-bezier(${curva.folha.join(", ")})`,
          });
      animacao.onfinish = () => (animacao = null);
    }
    aoSoltar?.({ valor: de, velocidade: v, destino });
  };

  // O clique que encerra um arraste não aciona o que está embaixo.
  const clique = (e: MouseEvent) => {
    if (!moveu) return;
    moveu = false;
    e.preventDefault();
    e.stopPropagation();
  };

  elemento.addEventListener("pointerdown", descer);
  elemento.addEventListener("pointermove", mover);
  elemento.addEventListener("pointerup", soltar);
  elemento.addEventListener("pointercancel", soltar);
  elemento.addEventListener("click", clique, true);
  return () => {
    elemento.removeEventListener("pointerdown", descer);
    elemento.removeEventListener("pointermove", mover);
    elemento.removeEventListener("pointerup", soltar);
    elemento.removeEventListener("pointercancel", soltar);
    elemento.removeEventListener("click", clique, true);
    animacao?.cancel();
  };
}
