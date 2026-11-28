// tecnicas/lib/qualidade.ts — a qualidade adaptativa: três níveis, do aparelho e dos quadros (producao/esteira/09-movimento.md,
// seção 15.15; o princípio 15 de 00-principios.md). Sem dependência: o teste é tecnicas/testes/qualidade.test.ts. Vai para
// lib/qualidade.ts do site (producao/tecnicas/README.md). Desde 26.11.2026, da parte BA do site do Atlas, medida lá; os
// níveis são a regra aprovada (decisão 46 do site do Atlas). O nome do evento é o único ponto mudado do arquivo do Atlas.
//
// Três níveis: 2, o cheio (o desenho aprovado); 1, o médio (sem a refração do vidro, com metade dos pixels nos canvas);
// 0, o baixo (também com menos desfoque, sem o antisserrilhado do WebGL e com os canvas a DPR 1 numa janela comum).
// - O começo vem do aparelho: a economia de dados, a memória (`deviceMemory`) e os núcleos.
// - Ao vivo, os laços que já animam contam os próprios quadros (`marcarQuadro`), e o monitor conta os quadros enquanto
//   isso; com atraso sustentado, desce um nível. Só desce, nunca sobe na mesma visita: sem pingue-pongue.
// O nível vive no `<html data-qualidade>` (ausente no cheio) e neste módulo, que dura a visita inteira (a troca de página
// do App Router não recarrega): nada se grava no aparelho, nem cookie, nem armazenamento (a régua exige 0). O evento
// `EVENTO_DA_QUALIDADE` avisa quem precisa refazer.
export type Nivel = 0 | 1 | 2;
export const EVENTO_DA_QUALIDADE = "site-qualidade";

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

function baixar() {
  const n = nivel();
  if (n === 0) return;
  atual = (n - 1) as Nivel;
  document.documentElement.dataset.qualidade = String(atual);
  window.dispatchEvent(new Event(EVENTO_DA_QUALIDADE));
}

/** A densidade de pixels de um canvas de w × h no nível de agora: a da tela, até 2, dentro do orçamento. */
export function dprPara(w: number, h: number) {
  const tela = Math.min(2, window.devicePixelRatio || 1);
  return Math.max(1, Math.min(tela, Math.sqrt(ORCAMENTO[nivel()] / Math.max(1, w * h))));
}

// O monitor: enquanto um laço anima (o globo da capa, a viagem, a rolagem suave), ele marca o quadro, e o monitor segue
// numa corrente própria de requestAnimationFrame, que não descansa: cada intervalo dela é um quadro de verdade, sem
// confundir o laço que parou com o atraso. Meio segundo sem marca, ela para. De 90 intervalos, 30% acima de 25 ms (um
// quadro perdido a 60 Hz) desce um nível; depois, 3 s de carência. Acima de 1 s é a aba escondida, e não conta.
const JANELA = 90;
let ativoAte = 0;
let laco = 0;
let anterior = 0;
let amostras = 0;
let atrasados = 0;
let carencia = 0;

function passo(agora: number) {
  laco = 0;
  const dt = agora - anterior;
  if (anterior && agora >= carencia && dt < 1000) {
    amostras++;
    if (dt > 25) atrasados++;
    if (amostras >= JANELA) {
      if (atrasados / amostras >= 0.3) {
        baixar();
        carencia = agora + 3000;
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
