// components/ilhas/demos/nutricao/cenas/emenda.ts — E1 aplicada (D12, 10.12.2026; agente diretor-de-arte, a pedido do condutor
// A CÓPIA, sem mudar valor, da partitura aprovada (direcao/demos/nutricao/lib/cenas/emenda.ts, D13): o import aponta para
// ../cena (a cópia de producao/base/lib/cena.ts). Na N6, 10.12.2026 (agente construtor). O texto abaixo é o da direção.
// simulado, no papel de Matheus Castro Oliveira de Luna Garcia; a ratificar pelo condutor real): as duas emendas lisas
// cortadas, da cena 2 para a 3 e da 5 para a 6, no tipo Cena do kit (producao/base/lib/cena.ts).
//
// As quatro condições de D12: (1) só nessas duas emendas, UMA vez, ao entrar à vista ("visivel"), nunca presa à rolagem;
// (2) até 600 ms: a faca em 250 ms, o giro até 600; (3) o ângulo sai do corte da capa (as metades a -5° e +4°: a fresta de
// 9°), e a faca é a mesma da capa e da ação (a linha clara de 2 px, pela curva da faca, --cena-curva-faca); (4) a unicidade
// contra o chanfro do depósito e o canto do petshop se mede na N6 (unicidade.mjs): se ficar "perto", a diagonal sai e a
// emenda volta reta (esta partitura e o .corte-emenda de ../../telas.css saem juntos).
//
// As peças (../../telas.css, "A ELEVAÇÃO APLICADA"; o HTML, ferramentas/telas-n4/montar.py, corte()):
//   .corte-faca   a linha do corte, da ponta mais alta à outra (scaleX); clara sobre a tinta de cima, da tinta de cima sobre
//                 a de baixo; só existe no movimento
//   .corte-par    a tinta de cima até a linha (a tampa) e a de baixo até ela (o depois), girando em torno do pivô (onde a
//                 diagonal cruza a emenda reta): girado até a reta, é a emenda de hoje; sem giro, o corte
// A pose de partida (.corte-emenda.fechado) a página põe antes de a emenda entrar à vista; sem script, com movimento
// reduzido e com a pausa, a pose final (o CSS), sem tocar. Só transform e opacity: o compositor. Nada em laço.
import type { Cena } from "../cena";

/** A inclinação das duas emendas: a fresta da capa (9°). A 2→3 sobe para a direita; a 5→6 desce. */
export const INCLINACAO_DO_CORTE = 9;

/** `angulo`: o ângulo da faca (a direção em que ela corre, da ponta mais alta); `giro`: o quanto o par gira para voltar à
 *  reta (o oposto da inclinação da linha na tela). */
const emendaCortada = (nome: string, angulo: number, giro: number): Cena => ({
  nome,
  gatilho: "visivel",
  teto: 600,
  batidas: [
    // a faca risca a diagonal (0–250 ms), com a emenda ainda reta
    { alvo: ".corte-faca", inicio: 0, duracao: 250, curva: "moveLongo", propriedades: ["transform"], quadros: [{ transform: `rotate(${angulo}deg) scaleX(0)` }, { transform: `rotate(${angulo}deg) scaleX(1)` }], reduzido: "final" },
    // e sai quando a emenda chega a ela (450–600 ms): a pose parada não a tem
    { alvo: ".corte-faca", inicio: 450, duracao: 150, curva: "saida", propriedades: ["opacity"], quadros: [{ opacity: 1 }, { opacity: 0 }], reduzido: "final" },
    // a emenda gira da reta à diagonal (150–600 ms), pela curva do corte da capa; nunca passa da pose final
    { alvo: ".corte-par", inicio: 150, duracao: 450, curva: "marca", propriedades: ["transform"], quadros: [{ transform: `rotate(${giro}deg)` }, { transform: "rotate(0deg)" }], reduzido: "final" },
  ],
});

/** Da cena 2 (o campo) para a 3 (o miolo): a linha sobe para a direita; a faca parte da ponta da direita. */
export const emenda23 = emendaCortada("emenda-2-3", 180 - INCLINACAO_DO_CORTE, INCLINACAO_DO_CORTE);
/** Da cena 5 (o verso) para a 6 (a folha): a linha desce para a direita; a faca parte da ponta da esquerda. */
export const emenda56 = emendaCortada("emenda-5-6", INCLINACAO_DO_CORTE, -INCLINACAO_DO_CORTE);

export const emendasCortadas = [emenda23, emenda56];
