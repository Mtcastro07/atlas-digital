// components/ilhas/demos/nutricao/cenas/tambor.ts — a partitura do tambor do pico (cena 3), N5, 10.12.2026 (agente diretor-de-arte,
// A CÓPIA, sem mudar valor, da partitura aprovada (direcao/demos/nutricao/lib/cenas/tambor.ts, D13): o import aponta para
// ../cena (a cópia de producao/base/lib/cena.ts). Na N6, 10.12.2026 (agente construtor). O texto abaixo é o da direção.
// a pedido do condutor simulado; a ratificar pelo condutor real), no tipo Cena do kit (producao/base/lib/cena.ts).
//   o passo   a pessoa toca "Trocar a fruta": a faixa da janela sobe um passo (240 px, o espécime seguinte no fio), em
//             420 ms, pela curva do tambor (--cena-curva-tambor, passada como a curva da marca desta cena). Pela tecla, 0 ms
//             (09-movimento.md, seção 2: nada animado em ação de teclado). Reduzido (rodada 1, D9, item 9): a troca
//             sem giro, por tamborTrocaReduzida: a faixa nova já no lugar e, por cima, a cópia da faixa de antes, que se
//             dissolve em 150 ms. Antes, o "dissolve" do kit levava a faixa nova de opacidade 0 a 1 e a janela piscava vazia.
//   a volta   a passiva B (D7): quando o tambor fica à vista pela primeira vez, com a rolagem parada, as três janelas dão um
//             passo cada, uma depois da outra (o café, o almoço, o jantar), e param. 3 × 420 ms, a 640 ms uma da outra:
//             1,7 s, uma vez por visita. Não roda com movimento reduzido nem com a pausa da demo (o repouso, o desenho do
//             fio, é a pose que se lê sozinha); por isso o protótipo não a chama nesses casos, e o "final" abaixo não se usa.
//             Fora da tela, não começa.
// Os alvos são relativos ao tambor ([data-ancora="tambor"]); a faixa de cada refeição é [data-refeicao="<refeição>"] .faixa.
import type { Batida, Cena } from "../cena";

export const PASSO_DO_TAMBOR = 240; // px: o espécime de 220 px e o vão de 20 (rodada 1, D9, item 5; antes, 180)

const passo = (alvo: string, inicio: number, curso = PASSO_DO_TAMBOR): Batida => ({
  alvo, inicio, duracao: 420, curva: "marca", propriedades: ["transform"],
  quadros: [{ transform: "translateY(0px)" }, { transform: `translateY(-${curso}px)` }],
  reduzido: "final",
});

/** N8 (D18, item 5; 11.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real): a volta
 *  termina na tela aprovada (laranja, abóbora e couve). Primeiro, a volta inteira (três passos por janela, 2.540 ms); o
 *  condutor a devolveu ao tempo de antes, porque encurta as entradas (o perfil, seção 5.2). Agora, um passo por janela,
 *  como em D7, a 640 ms uma da outra: 2 × 640 + 420 = 1.700 ms. A volta PARTE da opção antes da aprovada (a última da
 *  linha: goiaba, cenoura e espinafre), na qual a ilha põe cada janela ao hidratar, e o passo, o mesmo da pessoa, pousa
 *  na primeira (PARTIDA_DA_VOLTA). Sem script, com movimento reduzido e na pausa, a volta não roda e a janela fica na
 *  aprovada, com o negrito dela. */
export const PARTIDA_DA_VOLTA = (opcoes: number) => opcoes - 1;

/** A volta única ao entrar à vista (D7, B). */
export const tamborVolta: Cena = {
  nome: "tambor-volta",
  gatilho: "visivel",
  teto: 1700,
  batidas: [passo('[data-refeicao="cafe"] .faixa', 0), passo('[data-refeicao="almoco"] .faixa', 640), passo('[data-refeicao="jantar"] .faixa', 1280)],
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
 *  A volta única por refeição: no celular as três janelas não entram juntas, e cada uma dá o seu passo quando fica inteira
 *  à vista, com a rolagem parada 200 ms; as que ficam juntas, a 640 ms uma da outra (o `atraso`). A raiz é a refeição. */
export const tamborPassoNoCurso = (curso: number): Cena => ({ ...tamborPasso, batidas: [{ ...passo(".faixa", 0, curso), reduzido: "dissolve" }] });
/** O passo da volta de uma refeição, depois de `atraso` (a escada de 640 ms); na mesa e no celular. */
export const tamborVoltaDaRefeicao = (curso: number, atraso: number): Cena => ({
  nome: "tambor-volta-da-refeicao",
  gatilho: "visivel",
  teto: atraso + 420,
  batidas: [passo(".faixa", atraso, curso)],
});
export const tamborVoltaNoCurso = (curso: number): Cena => ({
  ...tamborVolta,
  batidas: tamborVolta.batidas.map((b) => ({ ...b, quadros: [{ transform: "translateY(0px)" }, { transform: `translateY(-${curso}px)` }] })),
});
