// lib/movimento.ts — os mesmos tokens de app/movimento.css, para as ilhas com script (producao/esteira/09-movimento.md,
// seções 2, 3 e 16; o estudo: producao/estudos/2026-11-10-percepcao-premium/02-animacoes.md, seção 3.8). Desde 10.11.2026.
// Sem importar o Motion: a base não o tem, e ele entra quando o roteiro de movimento o pede (13-tecnologia-e-estrutura.md,
// seção 10.0).
// As molas estão no formato de transição do Motion e servem como vieram a `transition={mola.media}`.

/** As curvas, pelo papel, em [x1, y1, x2, y2]: as mesmas de app/movimento.css. */
export const curva = {
  entrada: [0.05, 0.7, 0.1, 1], // Material 3, "emphasized decelerate"
  entradaViva: [0.23, 1, 0.32, 1],
  saida: [0.3, 0, 0.8, 0.15], // Material 3, "emphasized accelerate": só o que sai da tela
  move: [0.2, 0, 0, 1], // Material 3, "standard"
  recolhe: [0.2, 0, 0, 1],
  moveLongo: [0.77, 0, 0.175, 1],
  folha: [0.32, 0.72, 0, 1], // a curva do Vaul
  produtivo: [0.2, 0, 0.38, 0.9], // IBM Carbon, "standard productive": a tarefa
  expressivo: [0.4, 0.14, 0.3, 1], // IBM Carbon, "standard expressive": o momento (a curva de partida da cena, lib/cena.ts)
} as const;

/**
 * As molas. As de interface vêm do Material 3 (a documentação dos componentes Android: razão de amortecimento 0,9 para
 * o espaço, com rigidez 1.400, 700 e 300; 1,0 para os efeitos, sem ultrapassar). Com massa 1, damping = ζ × 2 × √rigidez.
 * Corrigido em 10.11.2026: o kit citava 0,8 e 380, sem conferência.
 */
export const mola = {
  pressao: { type: "spring", visualDuration: 0.15, bounce: 0 },
  icone: { type: "spring", duration: 0.3, bounce: 0 },
  pequena: { type: "spring", stiffness: 1400, damping: 67, mass: 1 },
  media: { type: "spring", stiffness: 700, damping: 48, mass: 1 },
  grande: { type: "spring", stiffness: 300, damping: 31, mass: 1 },
  efeitoPequeno: { type: "spring", stiffness: 3800, damping: 123, mass: 1 },
  efeitoMedio: { type: "spring", stiffness: 1600, damping: 80, mass: 1 },
  efeitoGrande: { type: "spring", stiffness: 800, damping: 57, mass: 1 },
  retorno: { type: "spring", visualDuration: 0.2, bounce: 0 }, // o gesto cancelado volta, sem quique
  soltura: { type: "spring", visualDuration: 0.35, bounce: 0.15 }, // só depois de um gesto, nunca num clique
  // A peça grande, superamortecida: ζ = 1 / (1 + bounce) = 1,25 no Motion 14.7 ou mais (o mapeamento do SwiftUI:
  // 0 é crítico, 1 tende a sem amortecimento e -1 a infinitamente amortecido; packages/motion-dom, generators/spring.ts).
  // Antes da 14.7.0, a mola superamortecida chegava ao fim de um salto ("Fix overdamped springs snapping to target").
  peca: { type: "spring", visualDuration: 0.5, bounce: -0.2 },
} as const;

/**
 * A razão de amortecimento que o Motion (14.7 ou mais) dá a um `bounce`, pelo mapeamento do SwiftUI. Conferência do
 * token, sem importar o Motion (testes/movimento.test.ts): > 1 é superamortecida, 1 é crítica, < 1 quica.
 */
export const amortecimentoDoBounce = (bounce: number) =>
  bounce < 0 ? 1 / Math.max(1 + bounce, 0.05) : Math.max(1 - bounce, 0.05);

/** As escalas: nunca de 0. */
export const escala = {
  pressaoP: 0.96,
  pressaoM: 0.97,
  pressaoG: 0.985,
  entradaDica: 0.97,
  entradaMenu: 0.95,
  entradaDialogo: 0.96,
  entradaIcone: 0.25,
} as const;

/** A escala da pressão pelo maior lado da peça, em px: encolher de 2 a 5 px, qualquer que seja o tamanho. */
export const escalaDePressao = (maiorLado: number) => Math.min(0.99, Math.max(0.96, 1 - 5 / Math.max(1, maiorLado)));

/**
 * A duração pela distância, em ms (inferência do estudo, não especificação): cresce com a raiz da distância, porque o
 * olho percebe a velocidade. Teto de 400 ms na mesa e 300 ms no celular; mais 40 ms se a peça cobre mais da metade da tela.
 */
export const duracaoPorDistancia = (px: number, celular = false, grande = false) =>
  Math.round(Math.min(celular ? 300 : 400, Math.max(120, 100 + 6 * Math.sqrt(Math.abs(px)) + (grande ? 40 : 0))));

/** O teto total do escalonamento, em ms, pela frequência de uso. */
export const tetoDoEscalonamento = { frequente: 0, ocasional: 300, visita: 500 } as const;

/**
 * O passo do escalonamento, em ms: 40 ms, reduzido para caber no teto; só os seis primeiros itens escalonam
 * (o sétimo em diante entra com o sexto). Com movimento reduzido, passe 0 como teto.
 */
export const passo = (itens: number, teto: number = tetoDoEscalonamento.ocasional, base = 40) =>
  Math.min(base, teto / Math.max(1, Math.min(itens, 6) - 1));

/** O atraso do item de índice i (a partir de 0), com o passo de `passo()`. */
export const atrasoDoItem = (i: number, itens: number, teto: number = tetoDoEscalonamento.ocasional) =>
  Math.min(i, 5) * passo(itens, teto);
