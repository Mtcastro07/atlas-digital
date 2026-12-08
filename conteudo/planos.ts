// Preços publicados. Fonte única: seção Planos, montador de orçamento,
// destaques da capa e dados estruturados leem daqui.
// Fonte: ata de decisões, bloco 07 (desconto só na criação, nunca na mensalidade).

import { reais } from "@/lib/moeda";

export type Plano = {
  id: string;
  nome: string;
  criacao: number;
  mensal: number;
  itens: string[];
  destaque?: boolean;
};

export type Modulo = {
  id: string;
  nome: string;
  descricao: string;
  criacao: number;
  /** Ausente quando o módulo não tem recorrência. */
  mensal?: number;
  /** Cobrança por unidade pedida, fora do montador. */
  porPagina?: boolean;
};

/**
 * A condição de fundação na conta e na mensagem do montador (a parte AC, 25.11.2026; decisoes.md, item 26): metade da
 * criação do plano, nunca dos módulos nem da mensalidade (a ata, IV.3). Os valores (R$ 450, R$ 750 e R$ 1.200) foram
 * confirmados pelo condutor em 25.11.2026 e saem daqui, do preço do plano, sem número gravado à parte.
 */
export const fundacaoNaConta = { rotulo: "Condição de fundação", vaga: "se ainda houver vaga" };
// a decisão 50 (27.11.2026): o início da mensalidade, na mensagem do WhatsApp. Desde 30.11.2026 (decisão 63, item 5): a
// partir do mês seguinte à publicação, sem permanência mínima, e a isenção dos cinco primeiros contratos.
export const mensalidadeNaMensagem = "a partir do mês seguinte à publicação, sem permanência mínima; isenta por até 6 meses na condição de fundação, se ainda houver vaga";
export const criacaoNaFundacao = (plano: Pick<Plano, "criacao">) => plano.criacao / 2;

export const planos: Plano[] = [
  {
    id: "essencial",
    nome: "Essencial",
    criacao: 900,
    mensal: 190,
    itens: [
      "Até três páginas",
      "Redação dos textos incluída",
      "Botão de WhatsApp e mapa",
      // Desde 19.11.2026, no lugar de "Otimização para a busca local" (a T5 do contrato da construção; N2, seção 9).
      "Pronto para o Google e para as respostas de IA.",
      // Até 16/10, "Movimento: revelação e transições" (o jargão da agência; Impeccable, heurística 2). O mesmo fato.
      "Conteúdo que aparece ao rolar e troca suave de página",
    ],
  },
  {
    id: "profissional",
    nome: "Profissional",
    criacao: 1500,
    mensal: 250,
    destaque: true,
    itens: [
      "Até seis páginas",
      "Galeria e formulário",
      "Uma funcionalidade sob medida",
      "Relatório mensal de acessos",
      // Até 16/10, "Movimento: galeria, vidro e navegação viva". A navegação viva é o menu que marca a página aberta.
      "Galeria de fotos que se passa com o dedo e menu que marca a página aberta",
      // Nos três planos, desde 19.11.2026 (a T5; N2, seção 9): aqui e no Completo, como último item.
      "Pronto para o Google e para as respostas de IA.",
    ],
  },
  {
    id: "completo",
    nome: "Completo",
    criacao: 2400,
    mensal: 400,
    itens: [
      "Páginas sem limite definido",
      "Duas funcionalidades sob medida",
      "Revisões trimestrais de conteúdo",
      "Atendimento prioritário",
      // Até 16/10, "Movimento: camada completa".
      "Todos os efeitos de movimento",
      "Pronto para o Google e para as respostas de IA.",
    ],
  },
];

export const modulos: Modulo[] = [
  {
    id: "agenda",
    nome: "Agenda",
    descricao: "Marcação e confirmação automáticas.",
    criacao: 400,
    mensal: 80,
  },
  {
    id: "presenca",
    nome: "Presença",
    descricao: "Perfil no Google e gestão de avaliações.",
    criacao: 300,
    mensal: 100,
  },
  {
    id: "pagina-adicional",
    nome: "Página adicional",
    descricao:
      "Redação, diagramação e publicação de uma página nova, quando houver o pedido.",
    criacao: 250,
    porPagina: true,
  },
];

/**
 * O preço do módulo, em criação e mensalidade (a página adicional é cobrada por página, sem recorrência). Aqui, e
 * não na seção Planos, desde 16/10: o llms.txt (app/llms.txt/route.ts) repete o preço com as mesmas palavras.
 */
export function precoDoModulo(m: Modulo) {
  if (m.porPagina) return { criacao: `${reais(m.criacao)} por página`, mensal: "sem recorrência" };
  return { criacao: reais(m.criacao), mensal: `${reais(m.mensal ?? 0)} por mês` };
}

/** Módulos que entram no montador: os de cobrança recorrente. */
export const modulosDoMontador = modulos.filter((m) => !m.porPagina);

export const faixaDePreco = {
  minimo: Math.min(...planos.map((p) => p.criacao)),
  maximo: Math.max(...planos.map((p) => p.criacao)),
};

/** O mês de referência dos preços (CDC, art. 30: o preço publicado obriga; producao/esteira/17-conformidade-e-normas.md,
 *  seção 3.2). Muda junto com qualquer preço deste arquivo. "dezembro de 2026" desde a decisão 111 (08.12.2026, os sócios). */
export const mesDosValores = "dezembro de 2026";
export const valoresDoMes = `Valores de ${mesDosValores}.`;

/** A mensalidade, do menor ao maior plano (o rodapé e a descrição do negócio; a T7 do contrato da construção). */
export const faixaDeMensalidade = {
  minimo: Math.min(...planos.map((p) => p.mensal)),
  maximo: Math.max(...planos.map((p) => p.mensal)),
};
