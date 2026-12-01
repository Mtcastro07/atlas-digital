// Os prazos que o site anuncia, num lugar só. A oferta publicada obriga (Código de Defesa do Consumidor, art. 30): o
// site diz o que o contrato diz.
//
// Desde 30.11.2026 (decisão 64): os do contrato modelo B, o dos cinco primeiros contratos. Até então, os do contrato
// modelo A (abaixo), com o "24h" na capa.
//
// No 5º contrato assinado, o site volta ao contrato A (decisão 63, item 6): troque `prazos` por `contratoA` e confira o
// prazo escrito à mão fora daqui, que não lê este arquivo:
// - a máscara do globo da capa, com as palavras do título medidas (components/ilhas/carta-viva.tsx, MASCARA e
//   MASCARA_CELULAR);
// - o cartão de compartilhamento (ferramentas/capturar-compartilhamento.mjs), que depois se gera de novo.

export type Prazos = {
  /** O rascunho navegável, em horas. */
  horas: number;
  /** De quando o prazo do rascunho conta: por extenso (na frase), curto (na legenda do número) e o "corre a partir…". */
  aPartirDe: { frase: string; curto: string; corre: string };
  /** As rodadas de revisão incluídas. */
  rodadas: { numero: number; frase: string };
  /** A publicação: o número, a legenda dele e a frase. */
  publicacao: { valor: string; rotulo: string; frase: string };
  /** A resposta de Dúvidas a "O que significa 'em …h'?". */
  explicacao: string;
  /**
   * A régua do prazo de O trabalho (components/paginas/figuras.tsx): a proporção, em dias úteis do briefing completo.
   * As horas do rascunho viram dias (72 h, 3 dias); as revisões dependem do retorno do cliente, e o trecho delas é a
   * estimativa com retornos em dia.
   */
  regua: { dias: number; trechos: { rotulo: string; de: number; ate: number; tipo: "cheio" | "tracejado" | "janela" }[]; escala: number[] };
};

/** Contrato modelo B (os cinco primeiros contratos), cláusulas 3.2 e 3.5. */
const contratoB: Prazos = {
  horas: 72,
  aPartirDe: { frase: "após o briefing completo e o pagamento da parcela inicial", curto: "após o briefing e a parcela inicial", corre: "do briefing completo e da parcela inicial" },
  rodadas: { numero: 3, frase: "até três rodadas de revisão" },
  publicacao: { valor: "até 7", rotulo: "dias úteis após a aprovação", frase: "em até sete dias úteis após a aprovação" },
  explicacao:
    "O prazo corresponde ao primeiro rascunho navegável, contado do briefing completo e do pagamento da parcela inicial — não ao site publicado. Cada nova versão, depois de um retorno, também sai em até 72 horas, em até três rodadas. A publicação ocorre em até sete dias úteis após a aprovação.",
  // Três rodadas de até 3 dias cada, com o retorno do cliente entre elas (3 a 12); a publicação, até 7 dias depois (12 a 19).
  regua: {
    dias: 20,
    trechos: [
      { rotulo: "Rascunho", de: 0, ate: 3, tipo: "cheio" },
      { rotulo: "Revisões e aprovação", de: 3, ate: 12, tipo: "tracejado" },
      { rotulo: "Publicação, em até 7 dias", de: 12, ate: 19, tipo: "janela" },
    ],
    escala: [0, 5, 10, 15, 20],
  },
};

/** Contrato modelo A (do 6º contrato em diante): o texto do site até 30.11.2026. */
export const contratoA: Prazos = {
  horas: 24,
  aPartirDe: { frase: "após o briefing completo", curto: "após o briefing completo", corre: "do briefing completo" },
  rodadas: { numero: 2, frase: "duas rodadas de revisão" },
  publicacao: { valor: "7 a 15", rotulo: "dias úteis, em geral", frase: "em 7 a 15 dias úteis" },
  explicacao:
    "O prazo corresponde ao primeiro rascunho navegável, contado da entrega do briefing completo — não ao site publicado. A publicação ocorre depois das duas revisões e da aprovação, em geral entre sete e quinze dias úteis.",
  regua: {
    dias: 15,
    trechos: [
      { rotulo: "Rascunho", de: 0, ate: 1, tipo: "cheio" },
      { rotulo: "Revisões e aprovação", de: 1, ate: 7, tipo: "tracejado" },
      { rotulo: "Publicação, em geral", de: 7, ate: 15, tipo: "janela" },
    ],
    escala: [0, 5, 10, 15],
  },
};

export const prazos: Prazos = contratoB;
