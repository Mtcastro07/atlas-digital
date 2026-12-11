// components/ilhas/demos/nutricao/cenas/tambor.ts — a partitura do tambor do pico (cena 3), N5, 10.12.2026 (agente diretor-de-arte,
// A CÓPIA, sem mudar valor, da partitura aprovada (direcao/demos/nutricao/lib/cenas/tambor.ts, D13): o import aponta para
// ../cena (a cópia de producao/base/lib/cena.ts). Na N6, 10.12.2026 (agente construtor). O texto abaixo é o da direção.
// a pedido do condutor simulado; a ratificar pelo condutor real), no tipo Cena do kit (producao/base/lib/cena.ts).
//   o passo   a pessoa toca "Trocar a fruta": a faixa da janela sobe um passo (240 px, o espécime seguinte no fio), em
//             420 ms, pela curva do tambor (--cena-curva-tambor, passada como a curva da marca desta cena). Pela tecla, 0 ms
//             (09-movimento.md, seção 2: nada animado em ação de teclado). Reduzido (rodada 1, D9, item 9): a troca
//             sem giro, por tamborTrocaReduzida: a faixa nova já no lugar e, por cima, a cópia da faixa de antes, que se
//             dissolve em 150 ms. Antes, o "dissolve" do kit levava a faixa nova de opacidade 0 a 1 e a janela piscava vazia.
//   a volta   a passiva B (D7), refeita em D20, item 1 (abaixo, tamborVaiEVolta): quando o tambor fica à vista pela
//             primeira vez, as três janelas avançam uma opção e voltam à aprovada, uma depois da outra (o café, o almoço,
//             o jantar), e param. Uma vez por visita. Não roda com movimento reduzido nem com a pausa da demo (o repouso,
//             o desenho do fio, é a pose que se lê sozinha). Fora da tela, não começa.
// Os alvos são relativos ao tambor ([data-ancora="tambor"]); a faixa de cada refeição é [data-refeicao="<refeição>"] .faixa.
import type { Batida, Cena } from "../cena";

export const PASSO_DO_TAMBOR = 240; // px: o espécime de 220 px e o vão de 20 (rodada 1, D9, item 5; antes, 180)

const passo = (alvo: string, inicio: number, curso = PASSO_DO_TAMBOR): Batida => ({
  alvo, inicio, duracao: 420, curva: "marca", propriedades: ["transform"],
  quadros: [{ transform: "translateY(0px)" }, { transform: `translateY(-${curso}px)` }],
  reduzido: "final",
});

/** D20, item 1 (a porta do rascunho, 11.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo
 *  condutor real): o tambor nunca fica fora da tela aprovada. O repouso é sempre laranja, abóbora e couve, e a hidratação
 *  não muda nada (sai a partida de D18/D19, que punha goiaba, cenoura e espinafre na janela ao hidratar). A volta passa a
 *  ser IDA E VOLTA: cada janela avança uma opção (o passo da pessoa: 420 ms, a curva do tambor), fica nela um instante
 *  (180 ms) e volta à aprovada (outros 420 ms, a mesma curva), em escada de 330 ms: 2 × 330 + 1.020 = 1.680 ms, dentro do
 *  teto de 1.700. Dispara com ~35% da cena à vista (LIMIAR_DA_VOLTA: na mesa, o tambor; no celular, cada refeição); se a
 *  cena sai da vista no meio, a janela pousa na aprovada na hora (a animação se cancela: o transform volta a nada). Sem
 *  script, com movimento reduzido e na pausa: parado na aprovada. A linha do plano e a legenda não mudam durante a volta
 *  (o estado não muda: só a faixa anda e volta). */
export const VAI_E_VOLTA = { ida: 420, pausa: 180, volta: 420, intervalo: 330 } as const;
export const TETO_DA_VOLTA = 1700;
export const LIMIAR_DA_VOLTA = 0.35;

/** A ida e volta de uma janela, depois de `atraso` (a escada), num curso de `curso` px. A curva do tambor vai em cada
 *  trecho (a ida e a volta); a curva da batida é a "marca", que a ilha passa como linear, para as duas não se somarem. */
export const tamborVaiEVolta = (curso: number, atraso: number, curvaDoTambor: string, pausa: number = VAI_E_VOLTA.pausa): Cena => {
  const { ida, volta } = VAI_E_VOLTA;
  const duracao = ida + pausa + volta;
  const em = (ms: number) => +(ms / duracao).toFixed(5);
  return {
    nome: "tambor-vai-e-volta",
    gatilho: "visivel",
    teto: atraso + duracao,
    batidas: [
      {
        alvo: ".faixa", inicio: atraso, duracao, curva: "marca", propriedades: ["transform"],
        quadros: [
          { transform: "translateY(0px)", offset: 0, easing: curvaDoTambor },
          { transform: `translateY(-${curso}px)`, offset: em(ida) },
          { transform: `translateY(-${curso}px)`, offset: em(ida + pausa), easing: curvaDoTambor },
          { transform: "translateY(0px)", offset: 1 },
        ],
        reduzido: "final",
      },
    ],
  };
};

/** A volta inteira na mesa, as três janelas em escada (para a validação da partitura: termina em 1.680 ms). */
export const tamborVolta: Cena = {
  nome: "tambor-volta",
  gatilho: "visivel",
  teto: TETO_DA_VOLTA,
  batidas: (["cafe", "almoco", "jantar"] as const).map((id, ordem) => ({
    ...tamborVaiEVolta(PASSO_DO_TAMBOR, ordem * VAI_E_VOLTA.intervalo, "cubic-bezier(0.65, 0, 0.35, 1)").batidas[0],
    alvo: `[data-refeicao="${id}"] .faixa`,
  })),
};

/** O passo de uma janela, pelo botão "Trocar". A raiz é a refeição tocada. */
export const tamborPasso: Cena = {
  nome: "tambor-passo",
  gatilho: "ponteiro",
  teto: 420,
  batidas: [{ ...passo(".faixa", 0), reduzido: "dissolve" }],
};

/** A troca com movimento reduzido (rodada 1, D9, item 9): só esta cena toca no reduzido, e ela mesma é a versão reduzida
 *  (nada se desloca; a dissolução de 150 ms, a DISSOLUCAO_REDUZIDA do kit). A raiz é a refeição; .faixa-antes é a cópia da
 *  faixa como estava, posta por cima da faixa já avançada: as duas se cruzam pela opacidade, e o desenho de antes vira o de
 *  agora sem passar pelo vazio (o fio do plano segue à vista por trás das duas). */
export const tamborTrocaReduzida: Cena = {
  nome: "tambor-troca-reduzida",
  gatilho: "ponteiro",
  teto: 150,
  batidas: [
    { alvo: ".faixa-antes", inicio: 0, duracao: 150, curva: "move", propriedades: ["opacity"], quadros: [{ opacity: 1 }, { opacity: 0 }], reduzido: "dissolve" },
    { alvo: ".faixa", inicio: 0, duracao: 150, curva: "move", propriedades: ["opacity"], quadros: [{ opacity: 0 }, { opacity: 1 }], reduzido: "dissolve" },
  ],
};

/** N7 (11.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real): o celular
 *  (identidade.md, "O premium no celular"). O passo, o mesmo (420 ms, vertical, a curva do tambor), no curso da janela do
 *  celular: o espécime de 144 px e o vão de 12, 156 px (o token --tambor-curso de nutricao.css; na mesa, os 240 de cima).
 *  A volta por refeição: no celular as três janelas não entram juntas, e cada uma dá a sua ida e volta (tamborVaiEVolta, no
 *  curso do celular) quando ~35% dela fica à vista; as que entram juntas, em escada (o `atraso`). A raiz é a refeição. */
export const tamborPassoNoCurso = (curso: number): Cena => ({ ...tamborPasso, batidas: [{ ...passo(".faixa", 0, curso), reduzido: "dissolve" }] });
