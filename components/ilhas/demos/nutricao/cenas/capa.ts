// components/ilhas/demos/nutricao/cenas/capa.ts — a partitura do momento-assinatura da capa e da emenda com a cena 2 (N5,
// A CÓPIA, sem mudar valor, da partitura aprovada (direcao/demos/nutricao/lib/cenas/capa.ts, D13): o import aponta para
// ../cena (a cópia de producao/base/lib/cena.ts). Na N6, 10.12.2026 (agente construtor). O texto abaixo é o da direção.
// 10.12.2026; agente diretor-de-arte, a pedido do condutor simulado; a ratificar pelo condutor real), no tipo Cena do kit
// (producao/base/lib/cena.ts, lido sem cópia: o repositório não tem lib/cena.ts na raiz; o atrito, no aprendizado.md).
// É o "lib/cenas/<cena>.ts do caderno" (producao/01-roteiro-da-sessao.md, N5, item 1): conferida por validarCena
// (ferramentas/validar-cenas.mjs), tocada por paraWaapi no protótipo (prototipos/momento-capa/), e o arquivo que a N6
// importa depois de escolhida a variante. Os tempos são os tokens de ../../movimento.css (a conferência cruza os dois).
//
// As peças (prototipos/momento-capa/index.html; os desenhos de ../../desenhos/r1/, gerar-r1.mjs, desde a rodada 1):
//   .metade-1, .metade-2        cada metade da beterraba cortada (a casca, a polpa, os anéis escuros e, por cima, os
//                               fios claros e o brilho): o transform leva da pose fechada à pose da prancha aprovada
//   .aneis.fora|meio|dentro     os fios claros dos anéis, de fora para dentro, nas duas metades
//   .faca                       a linha clara do corte, que passa pela diagonal (o mesmo gesto da faca da ação principal)
//   .deriva-1, .deriva-2        o invólucro de cada metade, que a rolagem afasta mais (a emenda com a cena 2)
// A pose da prancha (gerar-n4.mjs, s = 1), em torno do centro do corte (390, 410 na caixa da figura):
//   a metade 1, translate(-60px, -60px) rotate(-5deg); a metade 2, translate(70px, 90px) rotate(4deg).
// O LCP: a camada .base de cada metade, que nunca parte de opacidade 0 (só o invólucro dela se move).
import type { Batida, Cena } from "../cena";

const FECHADA = "translate(0px, 0px) rotate(0deg)";
const ABERTA_1 = "translate(-60px, -60px) rotate(-5deg)";
const ABERTA_2 = "translate(70px, 90px) rotate(4deg)";
const FACA_0 = "rotate(-45deg) scaleX(0)";
const FACA_1 = "rotate(-45deg) scaleX(1)";

const acende = (alvo: string, inicio: number, duracao: number): Batida => ({
  alvo, inicio, duracao, curva: "marca", propriedades: ["opacity"], quadros: [{ opacity: 0 }, { opacity: 1 }], reduzido: "final",
});
const abre = (inicio: number, duracao: number, curva: Batida["curva"] = "marca", aberta1 = ABERTA_1, aberta2 = ABERTA_2): Batida[] => [
  { alvo: ".metade-1", inicio, duracao, curva, propriedades: ["transform"], quadros: [{ transform: FECHADA }, { transform: aberta1 }], reduzido: "final" },
  { alvo: ".metade-2", inicio, duracao, curva, propriedades: ["transform"], quadros: [{ transform: FECHADA }, { transform: aberta2 }], reduzido: "final" },
];
const faca = (inicio: number, apaga: number): Batida[] => [
  { alvo: ".faca", inicio, duracao: 300, curva: "moveLongo", propriedades: ["transform"], quadros: [{ transform: FACA_0 }, { transform: FACA_1 }], reduzido: "final" },
  { alvo: ".faca", inicio: apaga, duracao: 200, curva: "move", propriedades: ["opacity"], quadros: [{ opacity: 1 }, { opacity: 0 }], reduzido: "final" },
];

/** RODADA 1 (D8 e D9, item 9; 10.12.2026): "O corte primeiro", comprimido, a variante escolhida na parada da N5. A faca
 *  no primeiro quadro (300 ms) e as metades logo atrás dela, abertas até 700 ms; os anéis acendem só pela opacidade, de
 *  dentro para fora, até 1.400 ms (o teto da abertura do kit, tetoDaCena.abertura, sem teto próprio). O h1, o LCP do texto,
 *  não entra na cena: nunca parte de opacidade 0, e nenhuma entrada de texto passa de 600 ms. As três variantes da N5
 *  (2,2 s) ficam no arquivo morto: material/demos/nutricao/arquivo-morto/antes-rodada-1/direcao/lib/cenas/capa.ts. */
export const capaOCorte: Cena = {
  nome: "capa-o-corte",
  gatilho: "carga",
  lcp: ".metade .base",
  batidas: [
    ...faca(0, 260),
    ...abre(200, 500),
    acende(".aneis.dentro", 500, 600),
    acende(".aneis.meio", 650, 600),
    acende(".aneis.fora", 800, 600),
  ],
};

/** N7 (11.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real): o mesmo momento no
 *  celular (identidade.md, "O premium no celular": "O mesmo momento, a mesma partitura (D8)"). As mesmas batidas, os
 *  mesmos tempos e as mesmas curvas; só a pose aberta é a da capa do celular aprovada (celular-beterraba.svg, de
 *  gerar-r1.mjs: as metades a translate(-26 -26) rotate(-5) e translate(34 44) rotate(4), na caixa de 420 × 460 mostrada
 *  a 340 × 372, a 0,8087 px por unidade). As camadas: public/demos/nutricao/desenhos/celular-metade-<n>-<camada>.svg. */
export const ABERTA_1_CELULAR = "translate(-21.03px, -21.03px) rotate(-5deg)";
export const ABERTA_2_CELULAR = "translate(27.5px, 35.58px) rotate(4deg)";
export const capaOCorteCelular: Cena = {
  ...capaOCorte,
  nome: "capa-o-corte-celular",
  batidas: [
    ...faca(0, 260),
    ...abre(200, 500, "marca", ABERTA_1_CELULAR, ABERTA_2_CELULAR),
    acende(".aneis.dentro", 500, 600),
    acende(".aneis.meio", 650, 600),
    acende(".aneis.fora", 800, 600),
  ],
};

export const variantesDaCapa = [capaOCorte];

/** A emenda da capa com a cena 2: nos primeiros 300 px de rolagem, as metades se afastam mais 24 px (o roteiro), 12 px cada
 *  uma ao longo da própria abertura; a metade de baixo entra mais no campo da polpa. Ligada à rolagem (o gatilho "rolagem":
 *  o início e a duração em milésimos do curso), tocada pelo CSS (animation-timeline: scroll(), dentro de @supports), sem
 *  prender nem saltar (M8). Com movimento reduzido, parada. */
export const emendaCapaCena2: Cena = {
  nome: "emenda-capa-cena-2",
  gatilho: "rolagem",
  batidas: [
    { alvo: ".deriva-1", inicio: 0, duracao: 1000, curva: "move", propriedades: ["transform"], quadros: [{ transform: "translate(0px, 0px)" }, { transform: "translate(-8.5px, -8.5px)" }], reduzido: "final" },
    { alvo: ".deriva-2", inicio: 0, duracao: 1000, curva: "move", propriedades: ["transform"], quadros: [{ transform: "translate(0px, 0px)" }, { transform: "translate(7.4px, 9.5px)" }], reduzido: "final" },
  ],
};
