// components/ilhas/demos/nutricao/cenas/troca.ts — a troca de página (rodada 1 do caderno, D9, item 9; 10.12.2026; agente
// A CÓPIA, sem mudar valor, da partitura aprovada (direcao/demos/nutricao/lib/cenas/troca.ts, D13): o import aponta para
// ../cena (a cópia de producao/base/lib/cena.ts). Na N6, 10.12.2026 (agente construtor). O texto abaixo é o da direção.
// diretor-de-arte, a pedido do condutor simulado; a ratificar pelo condutor real), no tipo Cena do kit
// (producao/base/lib/cena.ts). É interface, e não momento: a pessoa toca um item da navegação, e
//   o fio      o fio de 1 px embaixo do item corrente corre até o item novo, em 200 ms, pela curva "move" (começa e termina
//              à vista); a posição e a largura saem da navegação medida (de, para), e por isso a partitura é uma função;
//   o conteúdo a página de antes sai primeiro (0–80 ms, pela curva "saida") e a nova entra depois (80–200 ms, pela
//              "entrada"): as duas nunca estão à vista ao mesmo tempo. Nada se desloca; o cabeçalho fica.
// ELEVAÇÃO APLICADA (D12, 10.12.2026): antes, as duas se cruzavam pela opacidade em 150 ms, e no meio da troca os dois
// títulos se sobrepunham (o crítico 3 viu "não é virar" sob "Quanto custa"). Agora, em sequência, no mesmo teto de 200 ms.
// O antes: material/demos/nutricao/arquivo-morto/antes-elevacao/direcao/lib/cenas/troca.ts.
// N8 (D18, item 6; 11.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real): sem o
// quadro vazio. Entre a saída e a entrada, a tela ficava só com o cabeçalho sobre o fundo da página de antes (e, no
// quadro seguinte, sobre o da nova). Agora o fundo da troca (.fundo-da-troca, preso à janela, atrás das páginas e do
// cabeçalho), no tom da primeira cena da página nova, acende junto com a saída (0–80 ms, a mesma curva, só a opacidade):
// a página de antes se apaga já sobre o chão da nova. O roteador parte um quadro antes do fim da saída, e a entrada
// começa ao montar, um quadro adiantada (entrada-da-pagina.tsx): a nova aparece no quadro em que a de antes some. Os dois
// títulos continuam nunca juntos (a de antes sai da árvore quando a nova entra).
// Reduzido: seca (o fio no item novo e a página nova, sem tempo: "final"). Pela tecla, 0 ms (09-movimento.md, seção 2).
// Os tempos: --troca-dur-fio, --troca-dur-saida e --troca-dur-entrada, em ../../movimento.css.
import type { Cena } from "../cena";

export type Faixa = { x: number; largura: number };

/** O fio da navegação é um elemento de 100 px de largura, com a origem à esquerda: a posição pelo translateX, a largura
 *  pelo scaleX (o compositor, sem refazer o leiaute). */
const fio = ({ x, largura }: Faixa) => `translateX(${x}px) scaleX(${+(largura / 100).toFixed(4)})`;

export const trocaDePagina = (de: Faixa, para: Faixa): Cena => ({
  nome: "troca-de-pagina",
  gatilho: "ponteiro",
  teto: 200,
  batidas: [
    { alvo: ".fio-da-navegacao", inicio: 0, duracao: 200, curva: "move", propriedades: ["transform"], quadros: [{ transform: fio(de) }, { transform: fio(para) }], reduzido: "final" },
    { alvo: ".pagina-antes", inicio: 0, duracao: 80, curva: "saida", propriedades: ["opacity"], quadros: [{ opacity: 1 }, { opacity: 0 }], reduzido: "final" },
    { alvo: ".fundo-da-troca", inicio: 0, duracao: 80, curva: "saida", propriedades: ["opacity"], quadros: [{ opacity: 0 }, { opacity: 1 }], reduzido: "final" },
    { alvo: ".pagina-nova", inicio: 80, duracao: 120, curva: "entrada", propriedades: ["opacity"], quadros: [{ opacity: 0 }, { opacity: 1 }], reduzido: "final" },
  ],
});

/** A troca medida a 1440 px (de "A consulta" a "Valores"), para a conferência e o caderno. */
export const trocaDaMesa = trocaDePagina({ x: 0, largura: 85 }, { x: 117, largura: 58 });
