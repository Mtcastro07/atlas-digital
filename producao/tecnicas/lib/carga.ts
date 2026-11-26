// tecnicas/lib/carga.ts — quando a cena pesada (o 3D, o Rive, o vídeo) começa a baixar, pela posição e pelo gesto
// (producao/esteira/09-movimento.md, seção 7, condição 2). Puro e sem dependência: o teste é tecnicas/testes/carga.test.ts.
// Vai para lib/carga.ts do site, junto da ilha que o usa (producao/tecnicas/README.md). Desde 10.11.2026.
//
// Os quatro casos:
// - a cena da primeira tela: depois do load, no ocioso, porque toda visita a vê (é "certa": 13-tecnologia-e-estrutura.md,
//   seção 3.1, regra 3);
// - a cena seguinte (a que começa a menos de uma altura de tela da primeira dobra): no ocioso, depois da primeira;
// - as demais: pela aproximação, com um IntersectionObserver de MARGEM_DE_APROXIMACAO (uma tela antes de entrar);
// - a peça que só abre por gesto (a cena dentro de um diálogo, o configurador): no primeiro sinal de intenção
//   (pointerenter, touchstart, focusin), como a regra 2 de 13-tecnologia-e-estrutura.md, seção 3.1.
// Em todos, com a economia de dados (navigator.connection.saveData), a cena não baixa: fica o pôster.

export type Posicao = "primeira" | "seguinte" | "abaixo";
export type Gatilho = "ocioso" | "perto" | "intencao" | "nunca";

/** A margem do IntersectionObserver da aproximação: uma altura de tela antes de a cena entrar. */
export const MARGEM_DE_APROXIMACAO = "100% 0px";
/** Os eventos que valem como intenção, na peça que só abre por gesto. */
export const SINAIS_DE_INTENCAO = ["pointerenter", "touchstart", "focusin"] as const;

/** A posição da cena pelo topo dela na carga (em px do documento) e pela altura da tela. */
export function posicaoDaCena(topo: number, alturaDaTela: number): Posicao {
  if (!(alturaDaTela > 0)) return "abaixo";
  if (topo < alturaDaTela) return "primeira";
  if (topo < 2 * alturaDaTela) return "seguinte";
  return "abaixo";
}

/** O gatilho da carga, pelos quatro casos da seção 7, condição 2. */
export function quandoCarregar({ posicao, gesto = false, saveData = false }: { posicao: Posicao; gesto?: boolean; saveData?: boolean }): Gatilho {
  if (saveData) return "nunca";
  if (gesto) return "intencao";
  return posicao === "abaixo" ? "perto" : "ocioso";
}
