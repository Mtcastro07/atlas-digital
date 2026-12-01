/**
 * A qualidade adaptativa do Atlas (a parte BA, 26.11.2026; decisões 42 e 44: "a fluidez em primeiro lugar").
 * Três níveis: 2, a cheia (o desenho aprovado); 1, sem a refração do vidro e com menos pixels nos canvas (no máximo
 * DPR 1,5); 0, também com menos desfoque, sem o antisserrilhado da viagem e com os canvas a DPR 1.
 * - O começo vem do aparelho: a economia de dados, a memória (`deviceMemory`) e os núcleos.
 * - Ao vivo, os laços que já animam (o globo da capa, a viagem, a rolagem suave) contam os próprios quadros
 *   (`marcarQuadro`), e o monitor conta os quadros enquanto isso; com atraso sustentado, desce um nível (dois, com atraso
 *   na maior parte dos quadros). Só desce, nunca sobe na mesma visita: sem pingue-pongue.
 * O nível vive no `<html data-qualidade>` (ausente na cheia) e neste módulo, que dura a visita inteira (a troca de página
 * do App Router não recarrega): nada se grava no aparelho, nem cookie, nem armazenamento (a régua exige 0). O evento
 * `atlas-qualidade` avisa quem precisa refazer.
 */
export type Nivel = 0 | 1 | 2;
export const EVENTO_DA_QUALIDADE = "atlas-qualidade";

/** Pixels por canvas em cada nível: a cheia é a de uma janela de 1440 × 900 a DPR 2 (o desenho aprovado fica igual até ela). */
const ORCAMENTO = [1440 * 900, 1440 * 900 * 2, 1440 * 900 * 4];

let atual: Nivel | null = null;

function doAparelho(): Nivel {
  const n = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (n.connection?.saveData) return 0;
  const memoria = n.deviceMemory ?? 8;
  const nucleos = n.hardwareConcurrency || 8;
  if (memoria <= 2 || nucleos <= 2) return 0;
  if (memoria <= 4 || nucleos <= 4) return 1;
  return 2;
}

export function nivel(): Nivel {
  if (atual !== null) return atual;
  atual = doAparelho();
  if (atual < 2) document.documentElement.dataset.qualidade = String(atual);
  return atual;
}

function baixar(passos: 1 | 2) {
  const n = nivel();
  if (n === 0) return;
  atual = Math.max(0, n - passos) as Nivel;
  document.documentElement.dataset.qualidade = String(atual);
  window.dispatchEvent(new Event(EVENTO_DA_QUALIDADE));
}

/**
 * O teto da densidade em cada nível (01.12.2026, decisão 71). Só o orçamento não bastava no celular: a tela pequena cabe
 * a DPR 2 até no orçamento do nível 0 (390 × 844 a 1,98), e descer de nível não tirava um pixel da viagem. Na mesa, o
 * orçamento já dava estes valores ou menos: lá, nada muda.
 */
const TETO = [1, 1.5, 2];

/** A densidade de pixels de um canvas de w × h no nível de agora: a da tela, até o teto do nível, dentro do orçamento. */
export function dprPara(w: number, h: number) {
  const n = nivel();
  const tela = Math.min(TETO[n], window.devicePixelRatio || 1);
  return Math.max(1, Math.min(tela, Math.sqrt(ORCAMENTO[n] / Math.max(1, w * h))));
}

// O monitor: enquanto um laço anima (o globo da capa, a viagem, a rolagem suave), ele marca o quadro, e o monitor segue
// numa corrente própria de requestAnimationFrame, que não descansa: cada intervalo dela é um quadro de verdade, sem
// confundir o laço que parou com o atraso. Meio segundo sem marca, ela para. Acima de 1 s é a aba escondida, e não conta.
// Desde 01.12.2026 (decisão 71): de 60 intervalos (eram 90), 30% atrasados descem um nível, e 60%, dois; depois, 2 s de
// carência (eram 3). O atraso é relativo à cadência da tela, o menor intervalo visto na visita: acima de 1,5 dela, e
// nunca abaixo de 25 ms (um quadro perdido a 60 Hz; numa tela de 120 Hz, manter 60 não é atraso). Em economia de
// bateria, o Safari do iPhone entrega o requestAnimationFrame a 30 Hz: todo intervalo passava de 25 ms, o monitor via
// atraso onde havia só o teto do sistema e levava ~9 s para descer, a 90 quadros por janela a 30 Hz.
const JANELA = 60;
let cadencia = 0;
let ativoAte = 0;
let laco = 0;
let anterior = 0;
let amostras = 0;
let atrasados = 0;
let carencia = 0;

function passo(agora: number) {
  laco = 0;
  const dt = agora - anterior;
  if (anterior && dt < 1000) cadencia = cadencia ? Math.min(cadencia, dt) : dt;
  if (anterior && agora >= carencia && dt < 1000) {
    amostras++;
    if (dt > Math.max(25, 1.5 * cadencia)) atrasados++;
    if (amostras >= JANELA) {
      const parte = atrasados / amostras;
      if (parte >= 0.3) {
        baixar(parte >= 0.6 ? 2 : 1);
        carencia = agora + 2000;
      }
      amostras = atrasados = 0;
    }
  }
  anterior = agora;
  if (agora < ativoAte && nivel() > 0) laco = requestAnimationFrame(passo);
}

export function marcarQuadro() {
  ativoAte = performance.now() + 500;
  if (laco || nivel() === 0) return;
  anterior = 0;
  laco = requestAnimationFrame(passo);
}
