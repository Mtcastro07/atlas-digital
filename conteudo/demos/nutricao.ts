// Nutrição Icaraí: o site de exemplo do plano Essencial (três páginas, o limite do plano). Estabelecimento fictício.
// O texto da etapa 5 (10.12.2026), escrito pelo redator a pedido do condutor simulado (agente `condutor`), no papel de
// Matheus Castro Oliveira de Luna Garcia, por ordem dos sócios de 10.12.2026; a ratificar pelo condutor real.
//
// - O ponto de partida: o texto das telas aprovadas com o caderno (D13; direcao/demos/nutricao/telas.html e inicio.html;
//   material/demos/nutricao/direcao/), e o ROTEIRO (registros/demos/nutricao/ROTEIRO.md) onde a tela não chega.
// - A voz: a folha de voz composta (registros/demos/nutricao/identidade.md, seção 1.2): a nutricionista em primeira
//   pessoa no texto corrido, no máximo duas frases por cena e nunca seguidas, nunca numa promessa; quem lê é "você";
//   os dados sem pessoa; os botões no infinitivo.
// - Os fatos: cada um com a origem no briefing (registros/demos/nutricao/briefing.md); a tabela das afirmações está no
//   ROTEIRO. Cada fato tem uma fonte só, aqui embaixo (o preço e a duração em `consultas`; os prazos em `prazos`; o
//   horário em `horario`), e as frases que se repetem de uma página a outra têm uma redação só (`frases`).
// - As vedações: as da etapa 3 (registros/demos/nutricao/decisoes.md, "Normas do conselho aplicadas" e D2).
// - O comum das demos (o selo de ficção, o crédito, o número fictício) vem de ./comum, sem mudança.
//
// Mudou contra as telas, só onde o condutor mandou (D13, condição 6): o h2 da cena 4 e o "30 dias" do retorno.
// Na construção (N6, 10.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real), as
// respostas de D14 com o texto exato: o intervalo do retorno no lide da cena 4 e na linha do retorno em Valores (1); a
// legenda da couve da emenda 2 → 3 (3); "Perguntas frequentes" sai como título visível (4); o texto de hoje
// (nutricao-legado.ts e `nutricaoSite`) sai (5). Na porta da mesa (D15, o texto exato): a linha do retorno em Valores
// numa frase só, de duas linhas, como na tela (1); a legenda da couve da emenda, "a folha inteira", para não repetir a
// do tambor (4).
// No polimento (N8, D18, 11.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real), o
// texto exato: o intervalo do retorno sem o coloquial, "cerca de 30 dias" (1); sai a frase de interface da cena 6, e a
// remarcação sem o "basta" (2); os dois h2 que deixavam uma palavra sozinha na última linha, com o fim da frase preso por
// espaços que não quebram, e o "2 dias úteis" inteiro (3).
// Na porta do rascunho (N9, D20, 11.12.2026; o redator, a pedido do condutor simulado; a ratificar pelo condutor real): a
// nota da cena 5 pelo que cada norma diz (2; normas I35); a frase do formato na voz dela, diferente no Início e no
// Consultório (3), e por isso fora de `frases`; a descrição da 404 (4; normas T14); as duas páginas legais, que não contam
// no limite de três (7): `paginasLegais`, `legais`, `avisoDePrivacidade`, `declaracaoDeAcessibilidade`. As frases que o
// aviso repete do Início (o dado de saúde, o número fictício) passam a `frases`, com a mesma redação. O que a declaração
// afirma leva o marcador "[a medir na porta]": o verificador mede, confirma e tira o marcador (ou corrige a frase).
// Na porta do rascunho, D22, item 1 (11.12.2026; o redator, a pedido do condutor simulado; a ratificar pelo condutor
// real): os 14 marcadores saem pelas medidas do verificador (relatorio-de-qa--rascunho--2026-12-11.md, seção 7), com a
// data; a régua dita também para a página que não existe (as falhas de toda página de erro); dois períodos partidos em
// dois, para a mediana da página ficar abaixo do teto de 14 palavras, sem fato a menos.

import { creditoDoPlano, seloDeFiccao, whatsappVisivel } from "./comum";

const raiz = "/demos/nutricao";

/* ============================================================================================================
   Os tipos
   ============================================================================================================ */

/** Um título desenhado em linhas: cada entrada é uma linha, na mesa e no celular, sem <br> no texto (10-texto, seção 7). */
export type Linhas = readonly string[];

export type Pagina = {
  id: "inicio" | "valores" | "consultorio";
  caminho: string;
  /** O nome na navegação do cabeçalho e do rodapé. */
  rotulo: string;
  /**
   * O <title>. No início, inteiro, com a marca ("Marca · o que faz, onde"); nas outras, sem a marca: os metadados
   * acrescentam " · Nutrição Icaraí" e, no exemplo, " · demonstração" (producao/base/lib/metadados.ts).
   * Não é o h1: cada página escreve o seu (os títulos em linhas, abaixo).
   */
  titulo: string;
  /** O og:title, sem a marca (o WhatsApp mostra o nome do site à parte). */
  tituloCurto: string;
  /** A meta description; os metadados acrescentam " Estabelecimento fictício.". */
  descricao: string;
  /** O og:description, o essencial nos primeiros ~80 caracteres; idem, com " Estabelecimento fictício.". */
  descricaoCurta: string;
};

/** Um serviço com preço: a única fonte do valor e da duração (10-texto, seção 7, "Preço numa fonte só"). */
export type Consulta = {
  id: "primeira" | "retorno";
  nome: string;
  /** Em minutos. A tela escreve "60 min"; o texto corrido, "60 minutos". */
  duracao: number;
  /** Em reais, inteiro. A tela escreve "R$ 250", com U+00A0 entre "R$" e o número (10-texto, seção 7). Só em Valores. */
  preco: number;
  /** O que a consulta compreende, na linha do serviço (no retorno, também quando vem: D14, resposta 1; D15, item 1). */
  compreende: string;
};

/**
 * A legenda de um desenho. O <img> leva alt vazio: a legenda ao lado diz o que é (10-texto, seção 9; as telas).
 * `vista` é o que a tela mostra; `lida`, quando existe, é o que o leitor de tela ouve no lugar dela (as partes que os
 * fios nomeiam, que na tela são aria-hidden). O alimento sempre termina em "Desenho." (D6, condição 1).
 */
export type Legenda = { vista: string; lida?: string };

/** Os nomes dos fios de anatomia (E4, D12): só a parte do alimento, nunca o nutriente nem o benefício (CFN 599/2018, art. 56). */
export type Nomes = readonly string[];

/** Uma opção do tambor das trocas: o nome na linha do plano e a legenda do desenho na janela. */
export type Opcao = { id: string; nome: string; legenda: Legenda };

/**
 * Uma página legal (o aviso de privacidade, a declaração de acessibilidade): obrigação, e não conteúdo; não conta no
 * limite de três páginas do Essencial (producao/esteira/17-conformidade-e-normas.md, seção 4; D20, item 7). Os mesmos
 * campos de `Pagina`, para os mesmos metadados: o <title> "Página · Nutrição Icaraí · demonstração" e a descrição com
 * " Estabelecimento fictício." acrescentado. `rotulo` é o nome do vínculo no rodapé de toda página.
 */
export type PaginaLegal = Omit<Pagina, "id"> & { id: "privacidade" | "acessibilidade" };

/** Um bloco de uma página legal: o h2 e os parágrafos, a lista, ou os dois (os parágrafos antes da lista). */
export type BlocoLegal = { titulo: string; paragrafos?: readonly string[]; itens?: readonly string[] };

/**
 * O texto de uma página legal, na composição de Valores (D20, item 7): o h1 em duas linhas, a segunda recuada; o lide;
 * os blocos em texto corrido de até 75 caracteres por linha; a data no pé (`legais.data`).
 */
export type TextoLegal = { titulo: Linhas; lide: string; blocos: readonly BlocoLegal[]; data: string };

/** Uma refeição do tambor. A linha do plano é "laranja, ou mamão, ou goiaba." (`linhaDoPlano`). */
export type Refeicao = {
  id: "cafe" | "almoco" | "jantar";
  /** O h3, com os dois-pontos. */
  titulo: string;
  /** O botão: o rótulo visível e o nome acessível, que diz a refeição. */
  trocar: { rotulo: string; nomeAcessivel: string };
  /** Na ordem da linha do plano; a primeira é a que está na janela ao abrir. */
  opcoes: readonly Opcao[];
};

/* ============================================================================================================
   Os fatos, uma fonte só (a origem de cada um: briefing.md, a seção entre parênteses)
   ============================================================================================================ */

export const negocio = {
  caminho: raiz,
  /** (§1) */
  nome: "Nutrição Icaraí",
  /** (§1) Fictícia. */
  profissional: "Maria da Silva",
  /** (§1) A profissão, por extenso (CFN 599/2018, art. 21). */
  profissao: "nutricionista",
  /** (§1, §4) Fictício, no formato do CFN, com o hífen (D2). */
  registro: "CRN-4 00000",
  /** (§1) Por extenso, uma vez por página, no rodapé (Lei 6.583/1978, art. 1º, pela Lei 14.924/2024; D2). "4ª Região" sem quebra (D9). */
  conselho: "Conselho Regional de Nutrição da 4ª Região",
  /** (§3) Fictício. */
  rua: "Rua Gavião Peixoto, 000, sala 000",
  bairro: "Icaraí, Niterói",
  /** (§1, §4) */
  formato: "presencial ou por vídeo",
  plano: "Essencial",
} as const;

/** (§2, "Intervalo sugerido do retorno"; D14, resposta 1) Sem a forma "em 30 dias", que a folha de voz veda (o molde do
 *  prazo de resultado): o intervalo de costume, sem prazo mínimo. "Cerca de", e não o coloquial "uns" (D18, item 1). */
export const intervaloDoRetorno = "cerca de 30 dias";

/** (§2) Os dois serviços. O "Acompanhamento mensal" saiu na etapa 3 (D2: pacote; CFN 599/2018, art. 57). */
export const consultas = [
  {
    id: "primeira",
    nome: "Primeira consulta",
    duracao: 60,
    preco: 250,
    // "A história alimentar" dita pelo que é (D9, item 10; folha de voz, eixo 4).
    compreende: "Avaliação, o que você come e como, a rotina e os horários, e a definição do plano.",
  },
  {
    id: "retorno",
    nome: "Retorno",
    duracao: 40,
    preco: 180,
    /** O intervalo é o mesmo fato do lide da cena 4 (D14, resposta 1). O texto exato de D15, item 1: duas linhas, como na
     *  tela; a frase de D14 ("Costuma vir … depois da consulta anterior.") empurrava a identificação para baixo da dobra.
     *  Com "cerca de" (D18, item 1): "Ajuste do plano à rotina e ao que funcionou, cerca de 30 dias depois." */
    compreende: `Ajuste do plano à rotina e ao que funcionou, ${intervaloDoRetorno} depois.`,
  },
] as const satisfies readonly Consulta[];

const [primeira, retorno] = consultas;

/** O valor e a duração como a tela os escreve: "R$ 250" (com U+00A0 entre "R$" e o número) e "60 min". */
export const emReais = (valor: number) => `R$\u00a0${valor}`;
export const emMinutos = (minutos: number) => `${minutos} min`;

export const prazos = {
  /** (§1, diferencial 1; §2, entrega do material) */
  planoPorEscrito: "2\u00a0dias\u00a0úteis", // o prazo inteiro na mesma linha (U+00A0; D18, item 3)
  /** (§3, composto) */
  resposta: "um dia útil",
  /** (§3, composto, D4) */
  remarcacao: "24 horas",
} as const;

/** (§2; CDC, arts. 30 e 31; D2) O mês de referência dos valores. */
export const mesDosValores = "Valores de dezembro de 2026.";

/** (§3) O horário, uma fonte só; as formas de cada lugar saem dele (abaixo). */
export const horario = {
  aberto: [
    { dias: "Segunda a quinta", horas: "9h às 18h" },
    { dias: "Sexta", horas: "9h às 16h" },
  ],
  fechado: "Sábado, domingo e feriados nacionais",
} as const;

const horarioPorLinha = horario.aberto.map((g) => `${g.dias}, ${g.horas}.`);

/* ============================================================================================================
   As frases que se repetem de uma página a outra: uma redação só (10-texto, seção 2)
   ============================================================================================================ */

export const frases = {
  // O formato (presencial ou por vídeo, entre os que ela indicar) saiu daqui em D20, item 3: a mesma regra, com um texto
  // em cada página (`inicio.primeiraConsulta.formato`, `consultorio.formato`).
  /** Início, cena 6; Consultório. (§3, composto) */
  prazoDeResposta: `Respondo em até ${prazos.resposta}, com os horários livres da semana.`,
  /** Início, cena 4; Valores. (§2, "sem fidelidade nem prazo mínimo"; D2) */
  continuidade: "Não há prazo mínimo nem pacote: a cada consulta, você decide se volta.",
  /** Valores. (§3, composto, D4) Sem multa nem cobrança. Sem o "basta avisar" (o molde; D18, item 2). */
  remarcacao: `Para remarcar ou cancelar, avise por mensagem com ${prazos.remarcacao} de antecedência.`,
  /** Toda página: nome, profissão e registro (CFN 599/2018, art. 21; CFN 856/2026, art. 24). */
  identificacao: `${negocio.profissional}, ${negocio.profissao}, ${negocio.registro}`,
  /** Início, cena 6; o aviso de privacidade. (Lei 13.709/2018, art. 11; D2) */
  dadoDeSaude: "Nenhum dado de saúde é pedido antes da consulta.",
  /** Início, cena 6; o aviso de privacidade. Só na demo (D4): o fim do fluxo é um número que não existe (comum.ts,
   *  `whatsappFicticio`). */
  soNaDemo: "Neste site de exemplo, o número é fictício, e a mensagem não chega a ninguém.",
} as const;

/* ============================================================================================================
   As páginas e os metadados
   ============================================================================================================ */

export const paginas = [
  {
    id: "inicio",
    caminho: raiz,
    rotulo: "A consulta",
    titulo: `${negocio.nome} · nutricionista em Icaraí, Niterói`,
    tituloCurto: "Nutricionista em Icaraí, presencial ou por vídeo",
    descricao: `${frases.identificacao}, em Icaraí ou por vídeo. Plano alimentar por escrito, a partir da rotina, em até ${prazos.planoPorEscrito}.`,
    descricaoCurta: `O plano alimentar por escrito, a partir da rotina, em até ${prazos.planoPorEscrito}.`,
  },
  {
    id: "valores",
    caminho: `${raiz}/valores`,
    rotulo: "Valores",
    titulo: "Valores da consulta de nutrição em Icaraí",
    tituloCurto: "Valores da consulta de nutrição",
    // Sem o número: o cartão viaja pelo WhatsApp para fora da página Valores (CFN 599/2018, art. 57, leitura cautelosa).
    descricao: "Os valores da primeira consulta e do retorno, iguais para todos, com o que cada um compreende, o pagamento e o reembolso.",
    descricaoCurta: "Iguais para todos, com o que cada consulta compreende.",
  },
  {
    id: "consultorio",
    caminho: `${raiz}/consultorio`,
    rotulo: "Consultório",
    titulo: "Consultório de nutrição em Icaraí, Niterói",
    tituloCurto: "Consultório em Icaraí, Niterói",
    descricao: "Rua Gavião Peixoto, a duas quadras do Campo de São Bento, em Icaraí. Elevador, acesso sem degraus, horário e como chegar.",
    descricaoCurta: "A duas quadras do Campo de São Bento.",
  },
] as const satisfies readonly Pagina[];

export type IdDaPagina = (typeof paginas)[number]["id"];
export const paginaDe = (id: IdDaPagina) => paginas.find((p) => p.id === id)!;

/* ============================================================================================================
   A moldura: o que está em toda página
   ============================================================================================================ */

/** A ação principal: o vínculo do WhatsApp com a mensagem pronta (comum.ts, `vinculoDoWhatsapp`). (§3, §5) */
export const acao = {
  rotulo: "Agendar pelo WhatsApp",
  /** Na voz de quem envia; só o pedido, nenhum dado de saúde (Lei 13.709/2018, art. 11; D2). */
  mensagem: "Olá. Gostaria de agendar uma consulta.",
  /** O número à vista, vínculo também: a saída de quem está na mesa sem o WhatsApp (o mapa de pico e fim). */
  numero: `WhatsApp ${whatsappVisivel}`,
  /** No fim do nome acessível de todo vínculo que sai do site (o WhatsApp, o mapa). */
  novaAba: ", abre em nova aba",
} as const;

export const cabecalho = {
  pular: "Pular para o conteúdo",
  /** A placa: o nome e, embaixo, a identificação (também no celular). */
  nome: negocio.nome,
  identificacao: frases.identificacao,
  /** Na mesa, à direita da navegação; some no celular. */
  lugar: ["Icaraí, Niterói,", negocio.formato],
  /** O nome acessível da navegação. */
  navegacao: "Páginas",
} as const;

export const rodape = {
  nome: negocio.nome,
  /** O conselho por extenso, uma vez por página (D2). */
  quem: [`${negocio.profissional}, ${negocio.profissao}`, `${negocio.registro}, ${negocio.conselho}`],
  endereco: [negocio.rua, negocio.bairro],
  horario: horarioPorLinha,
  navegacao: "Páginas, no rodapé",
  /** A última frase é a obrigação da CFN 856/2026, art. 37 (D2): o texto e os desenhos tiveram apoio de ferramenta automatizada. */
  colofao:
    "Os desenhos são próprios, em tintas chapadas, sem foto. As letras são a Fraunces e a Newsreader (SIL Open Font License). O texto e os desenhos deste site tiveram apoio de ferramenta automatizada.",
  selo: seloDeFiccao,
  credito: creditoDoPlano(negocio.plano),
} as const;

/* ============================================================================================================
   Página 1 · A consulta (o início), na ordem das seis cenas (D4)
   ============================================================================================================ */

const tambor: readonly Refeicao[] = [
  {
    id: "cafe",
    titulo: "Café da manhã:",
    trocar: { rotulo: "Trocar a fruta", nomeAcessivel: "Trocar a fruta do café da manhã" },
    opcoes: [
      { id: "laranja", nome: "laranja", legenda: { vista: "Laranja, cortada ao meio. Desenho." } },
      { id: "mamao", nome: "mamão", legenda: { vista: "Mamão, cortado ao meio. Desenho." } },
      { id: "goiaba", nome: "goiaba", legenda: { vista: "Goiaba, cortada ao meio. Desenho." } },
    ],
  },
  {
    id: "almoco",
    titulo: "Almoço:",
    trocar: { rotulo: "Trocar o legume", nomeAcessivel: "Trocar o legume do almoço" },
    opcoes: [
      { id: "abobora", nome: "abóbora", legenda: { vista: "Abóbora, cortada ao meio. Desenho." } },
      { id: "beterraba", nome: "beterraba", legenda: { vista: "Beterraba, cortada ao meio. Desenho." } },
      { id: "cenoura", nome: "cenoura", legenda: { vista: "Cenoura, cortada ao comprido. Desenho." } },
    ],
  },
  {
    id: "jantar",
    titulo: "Jantar:",
    trocar: { rotulo: "Trocar a folha", nomeAcessivel: "Trocar a folha do jantar" },
    opcoes: [
      { id: "couve", nome: "couve", legenda: { vista: "Couve, a folha aberta. Desenho." } },
      { id: "alface", nome: "alface", legenda: { vista: "Alface, a folha aberta. Desenho." } },
      { id: "espinafre", nome: "espinafre", legenda: { vista: "Espinafre, a folha aberta. Desenho." } },
    ],
  },
];

/** As peças da linha escrita do plano (o tambor a escreve com a opção do fio em destaque): "laranja, ou mamão, ou goiaba.". */
export const partesDaLinha = { separador: ", ou ", fim: "." } as const;

/** A linha escrita do plano no alto de cada refeição (D7): "laranja, ou mamão, ou goiaba.". */
export const linhaDoPlano = (r: Refeicao) => `${r.opcoes.map((o) => o.nome).join(partesDaLinha.separador)}${partesDaLinha.fim}`;

export const inicio = {
  /** Cena 1 · a capa. */
  capa: {
    /** A definição no início, em rótulo (D9, item 7; 10-texto, seção 10). (§1) */
    definicao: "Consultório de nutrição em Icaraí, Niterói.",
    /** O h1, a quebra desenhada, igual na mesa e no celular (D9, proposta (a)). (§6, o ponto de vista) */
    titulo: ["Comer bem", "não é virar", "outra pessoa."] satisfies Linhas,
    /** (§1, o que faz) */
    lide: "Um plano alimentar escrito a partir da rotina que você já tem, com trocas previstas para cada refeição, e não uma lista de proibições.",
    /** A amostra de valores acima da dobra, onde o preço não vai. (§2) */
    amostra: `${primeira.nome} de ${primeira.duracao} minutos.`,
    secundaria: "Ver os valores",
    legenda: { vista: "Beterraba, cortada ao meio. Desenho." } satisfies Legenda,
  },

  /** Cena 2 · a primeira consulta. Uma frase na primeira pessoa no título, outra no formato (nunca seguidas). */
  primeiraConsulta: {
    /** Sem "ouvir." sozinho na última linha (D18, item 3): na mesa, a quebra desenhada, "Não prescrevo nada / antes de
     *  ouvir."; no celular, as duas partes correm juntas, com "de ouvir." preso por um espaço que não quebra (U+00A0). */
    titulo: ["Não prescrevo nada", "antes de\u00a0ouvir."] satisfies Linhas,
    /** (§2, primeira consulta; §6, o público) */
    lide: "Na primeira consulta, a conversa é sobre o que você come e como, a sua rotina, os horários de trabalho e o que já tentou antes.",
    /** (§2; §6, as perguntas práticas) */
    exames: "Se tiver exames recentes, traga. Ajudam, mas não são exigidos.",
    /** (§1, diferencial 3; §4; CFN 760/2023, art. 8º e parágrafo único, D2: a nutricionista indica, e a pessoa escolhe
     *  entre os indicados.) D20, item 3: na voz dela, e não o passivo "se escolhe", que se repetia igual no Consultório.
     *  A segunda frase é a segunda na primeira pessoa da cena (a outra é o h2), sem outra colada nela. Medido no build
     *  servido, com o texto trocado no DOM: as mesmas linhas de 320 a 1920 px (a 430, uma a menos). Antes: "A consulta é
     *  presencial, em Icaraí, ou por vídeo. O formato se escolhe entre os que eu indicar para o seu caso." */
    formato: "A consulta é presencial, em Icaraí, ou por vídeo. Indico os formatos para o seu caso, e você escolhe entre eles.",
    /** Os fios na folha de couve que atravessa a emenda 2 → 3 (E4, até dois na cena 2). */
    nomes: ["nervura", "talo"] satisfies Nomes,
    /** A legenda da couve, junto do fio do "talo", como a dos outros alimentos (D14, resposta 3; D6, condição 1). "A folha
     *  inteira" (D15, item 4): a do tambor, na mesma tela, diz "a folha aberta". */
    legenda: { vista: "Couve, a folha inteira. Desenho." } satisfies Legenda,
  },

  /** Cena 3 · o plano por escrito (o pico), com o tambor das trocas. */
  plano: {
    /** (§1, diferencial 1; §2, entrega) */
    titulo: `O plano chega por escrito em até ${prazos.planoPorEscrito}.`,
    /** (§6, o ponto de vista; §2) */
    texto: [
      "Escrevo o plano refeição por refeição, a partir do que você contou na consulta.",
      "Cada refeição traz trocas previstas para o que houver em casa ou no mercado do bairro.",
    ],
    /** (§2, entrega do material) */
    entrega: "Você recebe o PDF pelo WhatsApp.",
    /** O tambor: um exemplo composto (D5, D7), sem quantidade nem marca, sempre com a ressalva à vista. */
    tambor: {
      /** O nome acessível do grupo. */
      rotulo: "Exemplo de trocas de uma rotina fictícia",
      refeicoes: tambor,
    },
    /** A ressalva de toda orientação de exemplo (CFN 599/2018, art. 55, parágrafo único; D2). */
    ressalva: "Exemplo de uma rotina fictícia. Os resultados podem não ocorrer da mesma forma para todos.",
  },

  /**
   * Cena 4 · o retorno. MUDOU na etapa 5 (D13, condição 6) e na N6 (D14, resposta 1):
   * - o h2, antes "No retorno, o plano se ajusta à sua semana." (coincidia com o padrão, "cabe na sua semana");
   * - o lide, antes "O retorno é sugerido em 30 dias e dura 40 minutos." ("em 30 dias" é vedado pela folha de voz); na
   *   etapa 5, "O retorno vem depois de você testar o plano e dura 40 minutos."; na N6, o texto exato de D14.
   */
  retorno: {
    titulo: "No retorno, você me conta como foi cada refeição.",
    /** (§2, retorno: 40 min; o intervalo sugerido; D18, item 1, o texto exato. Antes, D14: "O retorno costuma vir uns 30
     *  dias depois e dura 40 minutos.") */
    lide: `O retorno costuma ser ${intervaloDoRetorno} depois e dura ${retorno.duracao} minutos.`,
    /** (§2, retorno; a frase 2 da folha de voz) */
    ajuste: "O que funcionou fica, e o que não coube na rotina é trocado.",
    continuidade: frases.continuidade,
    /** Os fios na abóbora cortada ao comprido (E4, cinco). "Fibras" ficou fora: lê como nutriente (D12). */
    nomes: ["pescoço", "casca", "sementes", "polpa", "cavidade"] satisfies Nomes,
    legenda: {
      vista: "Abóbora, cortada ao comprido. Desenho.",
      lida: "Abóbora, cortada ao comprido: a casca, o pescoço, a polpa, a cavidade e as sementes. Desenho.",
    } satisfies Legenda,
  },

  /** Cena 5 · o que este site não tem. (§2, o que o negócio não faz) */
  ausencia: {
    titulo: "Este site não mostra resultado de paciente.",
    lide: "Nem depoimento, nem avaliação, nem fotografia de antes e depois.",
    /**
     * Na voz dela (D9, item 6); a 856 no futuro (D12). Nunca que a 599 "veda depoimento" (D2, item 4). D20, item 2 (normas
     * I35): cada norma pelo que diz. A 599 veda garantir resultado (art. 56: "alegar exclusividade ou garantia dos
     * resultados") e a imagem do corpo como resultado (art. 58: "imagem corporal de si ou de terceiros, atribuindo
     * resultados"); mostrar resultado de paciente é da 856 (art. 69, § 2º), em vigor em 23.01.2027 (CFN 858/2026). A
     * primeira pessoa só na primeira frase; "a mesma razão" aponta para o resultado de paciente, logo antes. Sem "a partir
     * de", que a conferência de termos lê como preço (P4). Medido no build servido, com o texto trocado no DOM: a 1440 e a
     * 1920, de 4 para 5 linhas (a cena não muda de altura); de 320 a 430, uma linha a mais (+25 px na cena); a 1024 e a
     * 1280, as mesmas. Antes: "As normas do Conselho Federal de Nutrição não me permitem mostrar resultado de paciente
     * nem prometer resultado (Resolução CFN 599/2018; a partir de 23.01.2027, também a CFN 856/2026). Depoimento e
     * avaliação contam o resultado de outra pessoa e ficam fora pela mesma razão."
     */
    norma:
      "As normas do Conselho Federal de Nutrição não me permitem garantir resultado nem mostrar o corpo de paciente como resultado (CFN 599/2018). Em 23.01.2027, a CFN 856/2026 passa a vedar mostrar resultado de paciente. Depoimento e avaliação contam o resultado de outra pessoa e ficam fora pela mesma razão.",
    /** A moldura vazia, com fio, como toda prancha (D9, item 6). Não é alimento: sem "Desenho.". */
    legenda: { vista: "A moldura de uma foto de antes e depois, vazia de propósito." } satisfies Legenda,
  },

  /** Cena 6 · o pedido de horário (o fim). Dois grupos (D12): o ato e o miúdo. */
  pedido: {
    /** (§5, a ação principal) "por mensagem." preso numa linha (U+00A0; D18, item 3). Logo depois do título, a mensagem
     *  entre aspas: "O botão abre o WhatsApp com a mensagem pronta." saiu (frase de interface; D18, item 2). */
    titulo: "A primeira consulta se marca por\u00a0mensagem.",
    /** A mensagem pronta, escrita grande, entre aspas curvas na tela: “Olá. Gostaria de agendar uma consulta.” */
    mensagem: acao.mensagem,
    /** Só na demo (D4): o fim do fluxo é um número que não existe. (comum.ts, `whatsappFicticio`) */
    soNaDemo: frases.soNaDemo,
    prazo: frases.prazoDeResposta,
    /** (§3) Sem a pessoa: a frase do prazo, logo acima, já é a primeira pessoa da cena. */
    horario: `Horário do consultório: ${horario.aberto.map((g) => `${g.dias.toLowerCase()}, ${g.horas}`).join("; ")}.`,
    /** (nicho, seção 5.1; D2: só o tipo, o formato e o período) */
    oQueDizer: "Na conversa, diga se é primeira consulta ou retorno, se prefere o consultório ou o vídeo e o período do dia.",
    /** (Lei 13.709/2018, art. 11; D2) */
    dadoDeSaude: frases.dadoDeSaude,
    caminhos: { rotulo: "Outras páginas", valores: "Ver os valores", consultorio: "Como chegar ao consultório" },
    /** Os fios na beterraba inteira (E4, quatro). */
    nomes: ["folha", "talo", "casca", "raiz"] satisfies Nomes,
    legenda: {
      vista: "Beterraba, inteira, com as folhas. Desenho.",
      lida: "Beterraba, inteira, com as folhas: a folha, o talo, a casca e a raiz. Desenho.",
    } satisfies Legenda,
  },
} as const;

/* ============================================================================================================
   Página 2 · Valores
   ============================================================================================================ */

export const valores = {
  /** O h1, diferente do <title> (10-texto, seção 10: o h1 em campo próprio; a registrar no decisoes.md). (§6, a frase do público) */
  titulo: ["Quanto custa", "cada consulta."] satisfies Linhas,
  /** (§1, diferenciais 2 e 3; §2) */
  lide: `O valor é o mesmo para todas as pessoas, no consultório e por vídeo. ${mesDosValores}`,
  /** A tabela lê `consultas`: o nome, "60 min", "R$ 250" (o valor no corpo do nome, sem destaque; D2) e o que compreende. */
  itens: consultas,
  /** (§2, formas de pagamento) */
  pagamento: "Pix, cartão de débito ou de crédito, no dia da consulta.",
  /** Na linha do pagamento (D9, item 1). Responde a "E se eu precisar remarcar?" uma vez na página. */
  remarcacao: frases.remarcacao,
  /** Embaixo da tabela, como a assinatura do verbete (CFN 856/2026, art. 68, parágrafo único; D9, item 10). */
  identificacao: `${frases.identificacao}.`,
  perguntas: {
    /** (§6, as perguntas que mais ouve) Só para o leitor de tela: "Perguntas frequentes" saiu como título visível (D14,
     *  resposta 4); a estrutura da página pede o h2 entre a tabela e as perguntas. */
    titulo: "Perguntas sobre a consulta",
    itens: [
      {
        pergunta: "O plano de saúde cobre a consulta?",
        /** (§2, formas de pagamento) */
        resposta: "O atendimento é particular. Você recebe um recibo com o CRN para pedir o reembolso ao plano de saúde, quando o seu contrato o prevê.",
      },
      {
        pergunta: "O retorno é obrigatório?",
        resposta: frases.continuidade,
      },
    ],
  },
} as const;

/* ============================================================================================================
   Página 3 · Consultório
   ============================================================================================================ */

export const consultorio = {
  /** O h1, diferente do <title> (idem Valores). (§3) */
  titulo: ["Uma sala", "em Icaraí."] satisfies Linhas,
  /** (§3, o prédio) */
  lide: "O prédio tem elevador e acesso sem degraus.",
  endereco: [negocio.rua, negocio.bairro],
  /** Na abertura, embaixo do endereço; sábado, domingo e feriados numa linha só (D9, item 1). (§3; comum.ts, feriados) */
  horario: [horarioPorLinha.join(" "), `${horario.fechado}, fechado.`],
  /** O endereço é fictício: a busca do Campo de São Bento, a referência real, em nova aba. */
  mapa: {
    rotulo: "Abrir no mapa",
    vinculo: `https://www.openstreetmap.org/search?query=${encodeURIComponent("Campo de São Bento, Icaraí, Niterói")}`,
  },
  /** Os nomes no caminho desenhado (a figcaption da abertura). */
  caminho: {
    campo: "Campo de São Bento",
    sala: "A sala, na Rua Gavião Peixoto",
    escala: "Desenho, fora de escala.",
  },
  /** (§3, a referência e o prédio) */
  comoChegar: {
    titulo: "Como chegar",
    itens: [
      { id: "a-pe", modo: "A pé", texto: "Duas quadras a partir do Campo de São Bento." },
      { id: "onibus", modo: "De ônibus", texto: "Ponto a uma quadra do prédio." },
      { id: "carro", modo: "De carro", texto: "Estacionamento rotativo na rua." },
    ],
  },
  /** (§1, diferencial 3; §4; CFN 760/2023, art. 8º e parágrafo único, D2.) D20, item 3: a mesma regra da cena 2 do Início,
   *  noutro texto, a partir da sala. A primeira pessoa só na primeira frase: a frase seguinte da página, o prazo
   *  ("Respondo em até…"), também é dela, e antes as duas ficavam coladas. Medido no build servido, com o texto trocado no
   *  DOM: as mesmas linhas de 320 a 1920 px (a 430, uma a menos). Antes: a frase da cena 2, "A consulta é presencial, em
   *  Icaraí, ou por vídeo. O formato se escolhe entre os que eu indicar para o seu caso." */
  formato: "Se o vídeo servir para o seu caso, eu indico os dois formatos. A escolha entre a sala e o vídeo é sua.",
  /** Obrigatório nesta página (nicho, seção 4.1). */
  prazo: frases.prazoDeResposta,
} as const;

/* ============================================================================================================
   A página que não existe
   ============================================================================================================ */

export const naoEncontrada = {
  /** O <title>, sem a marca (os metadados a acrescentam). */
  rotulo: "Página não encontrada",
  /** A meta description (D20, item 4; normas T14, o texto proposto). Antes, a do Atlas, do layout raiz ("Sites
   *  profissionais para pequenos negócios de Niterói…"), sem "Estabelecimento fictício.". Como nas outras páginas, os
   *  metadados acrescentam " Estabelecimento fictício." (components/demos/nutricao/metadados.ts, `FICTICIO`): publicada,
   *  "A página procurada não existe no site da Nutrição Icaraí, nutricionista em Icaraí, Niterói. Estabelecimento
   *  fictício." (§1) */
  descricao: `A página procurada não existe no site da ${negocio.nome}, ${negocio.profissao} em ${negocio.bairro}.`,
  titulo: ["Esta página", "não existe."] satisfies Linhas,
  /** "O site tem três páginas: a consulta, os valores e o consultório.", cada página um vínculo (D9, item 10). */
  texto: {
    antes: "O site tem três páginas: ",
    /** Entre os vínculos, antes do último e no fim da frase. */
    entre: ", ",
    ultimo: " e ",
    fim: ".",
    vinculos: [
      { id: "inicio", texto: "a consulta" },
      { id: "valores", texto: "os valores" },
      { id: "consultorio", texto: "o consultório" },
    ] satisfies readonly { id: IdDaPagina; texto: string }[],
  },
  voltar: "Voltar à consulta",
  legenda: { vista: "Meia beterraba, em traço. Desenho." } satisfies Legenda,
} as const;

/* ============================================================================================================
   As páginas legais (D20, item 7): o aviso de privacidade e a declaração de acessibilidade
   ============================================================================================================ */

// Obrigação de todo site, e não conteúdo: não contam no limite de três páginas (producao/esteira/17-conformidade-e-normas.md,
// seções 3.3 e 4; 03-planos.md). Os modelos: producao/esteira/modelos/aviso-de-privacidade.md e declaracao-de-acessibilidade.md;
// o precedente do mesmo plano: o pet shop (conteudo/demos/petshop.ts). Adaptadas à ficção: nada se coleta; nenhum cookie,
// armazenamento ou pedido a outro domínio (medido em 11.12.2026, relatorio-de-qa--celular--2026-12-11.md); o WhatsApp
// fictício; quem responde de verdade pelo endereço, a Atlas Digital (conteudo/privacidade.ts, "Quem responde").
// A voz: "você" para quem lê, os fatos sem pessoa, e nenhuma frase na primeira pessoa (a folha de voz pede no máximo duas
// por cena): é a norma citada, como a nota de D2 na folha, e o "eu" de uma pessoa fictícia num texto legal confundiria
// quem responde de fato. Fora de `paginas`, que a navegação do cabeçalho e a vitrine do Atlas (conteudo/nichos.ts) leem.

export const paginasLegais = [
  {
    id: "privacidade",
    caminho: `${raiz}/privacidade`,
    rotulo: "Privacidade",
    titulo: "Aviso de privacidade",
    tituloCurto: "Aviso de privacidade",
    descricao: "Os dados de quem visita este site: nenhum cookie, nada gravado no aparelho e o pedido de horário só pelo WhatsApp.",
    descricaoCurta: "Nenhum cookie e nada gravado no aparelho.",
  },
  {
    id: "acessibilidade",
    caminho: `${raiz}/acessibilidade`,
    rotulo: "Acessibilidade",
    titulo: "Declaração de acessibilidade",
    tituloCurto: "Declaração de acessibilidade",
    descricao: `O padrão seguido, o que foi verificado e as limitações conhecidas do site da ${negocio.nome}, ${negocio.profissao} em ${negocio.bairro}.`,
    descricaoCurta: "O padrão seguido, o que foi verificado e as limitações conhecidas.",
  },
] as const satisfies readonly PaginaLegal[];

export type IdDaPaginaLegal = (typeof paginasLegais)[number]["id"];
export const paginaLegalDe = (id: IdDaPaginaLegal) => paginasLegais.find((p) => p.id === id)!;

/** O que as duas páginas legais pedem à moldura. */
export const legais = {
  /** O nome acessível do grupo dos dois vínculos no rodapé de toda página (o <nav>), ao lado de "Páginas, no rodapé". */
  navegacao: "Avisos do site",
  /**
   * O nome do símbolo de acessibilidade (Lei 13.146/2015, art. 63, § 1º: "símbolo de acessibilidade em destaque"), para
   * quando o desenho estiver sozinho, sem palavra ao lado. No vínculo do rodapé, ao lado de "Acessibilidade", o desenho
   * fica fora da árvore (aria-hidden) e o vínculo se chama pela palavra; com os dois, o leitor de tela diria "Símbolo de
   * acessibilidade Acessibilidade". A forma do símbolo é do advogado (17-conformidade-e-normas.md, seção 3.3).
   */
  simbolo: "Símbolo de acessibilidade",
  /** O pé de cada página legal. */
  data: (d: string) => `Atualizado em ${d}.`,
} as const;

/** O aviso de privacidade (producao/esteira/modelos/aviso-de-privacidade.md, os blocos [SEMPRE]; sem formulário nem
 *  Agenda: o Essencial, sem módulo). */
export const avisoDePrivacidade: TextoLegal = {
  titulo: ["Aviso de", "privacidade."],
  lide: "O que este site faz com os dados de quem o visita (Lei 13.709/2018, a LGPD).",
  blocos: [
    {
      titulo: "Quem responde",
      paragrafos: [
        // O modelo pede o controlador; no site real, a profissional pessoa física, com o registro e o endereço (§1, §3). O
        // canal: o WhatsApp, o único contato (§3: telefone fixo, e-mail e redes não há).
        "Num site real, quem responde pelos dados é a nutricionista, com o nome, o registro e o endereço do rodapé. Os pedidos sobre os seus dados vão pelo WhatsApp dela.",
        // A verdade da ficção: o endereço é o do site do Atlas, e o aviso dele diz quem responde (conteudo/privacidade.ts).
        "Neste site de exemplo, ela é fictícia, e quem responde é a Atlas Digital, que mantém o endereço. O aviso de privacidade dela fica em agenciaatlasdigital.com/privacidade.",
      ],
    },
    {
      titulo: "O que o site não faz",
      // Medido em 11.12.2026 nas quatro páginas de então: 0 cookie, 0 armazenamento, 0 pedido externo; a régua das duas
      // páginas novas mede de novo. Sem formulário: o Essencial, sem módulo (briefing, cabeçalho).
      itens: [
        "Não usa cookies nem grava nada no seu navegador.",
        "Não usa ferramenta de análise nem de publicidade.",
        "Não carrega nada de outro endereço: as letras, os desenhos e os scripts vêm do próprio site.",
        "Não tem formulário: não recebe nem guarda o que você escreve.",
      ],
    },
    {
      titulo: "O registro do servidor",
      // O modelo e o aviso do Atlas (conteudo/privacidade.ts, "O registro do servidor"); o prazo, o da hospedagem, sem número.
      paragrafos: [
        "Como em todo site, o servidor da hospedagem (Hostinger) registra cada acesso: o endereço IP, a data e a hora, a página pedida e o navegador.",
        "O registro serve para manter o site no ar e seguro (LGPD, art. 7º, IX: o legítimo interesse) e fica pelo prazo da hospedagem.",
      ],
    },
    {
      titulo: "O pedido de horário pelo WhatsApp",
      paragrafos: [
        `O botão “${acao.rotulo}” abre o aplicativo com a mensagem pronta: “${acao.mensagem}”`,
        "Nada passa por este site: a mensagem só sai quando você a envia, e no aplicativo valem as regras do WhatsApp.",
        // Como a conversa seria tratada num site real (o pedido do condutor, D20, item 7). O prazo de guarda não está no
        // briefing: fica dito que o aviso real o traz, sem número (pergunta ao condutor).
        "Num site real, a conversa chega à nutricionista e serve para responder ao pedido de horário. A base legal é o pedido de quem escreve, antes de um contrato (LGPD, art. 7º, V). O aviso de um site real diz também por quanto tempo a conversa fica guardada.",
        // O modelo, [AGENDA], "Saúde e psicologia": o motivo da consulta se trata no atendimento, não no site.
        `${frases.dadoDeSaude} O motivo da consulta fica para o atendimento.`,
        frases.soNaDemo,
      ],
    },
    {
      titulo: "O vínculo do mapa",
      // consultorio.mapa: só o vínculo, em nova aba, sem incorporação (17-conformidade-e-normas.md, seção 3.6).
      paragrafos: [`Na página do consultório, “${consultorio.mapa.rotulo}” leva ao OpenStreetMap, numa nova aba, e lá valem as regras dele.`],
    },
    {
      titulo: "Com quem os dados ficam",
      itens: [
        "Com a hospedagem (Hostinger), que guarda o registro do servidor.",
        "Com o WhatsApp, quando você envia a mensagem.",
        "Nenhum dado é vendido nem cedido para publicidade.",
      ],
    },
    {
      titulo: "Os seus direitos",
      paragrafos: [
        "A LGPD (art. 18) garante a confirmação de que há dados seus, o acesso, a correção, a eliminação e a informação sobre com quem foram compartilhados.",
        "O pedido vai a quem responde pelos dados, no alto deste aviso.",
        // Lei 13.709/2018, art. 18, § 1º; o aviso do Atlas diz o mesmo.
        "Cabe ainda reclamação à Autoridade Nacional de Proteção de Dados (ANPD).",
      ],
    },
    {
      titulo: "Segurança e mudanças",
      paragrafos: ["O site usa conexão cifrada (HTTPS).", "Se passar a tratar dados de outra forma, este aviso muda antes, com a data nova no pé."],
    },
  ],
  /** A data do texto. */
  data: "11.12.2026",
};

/**
 * A declaração de acessibilidade (producao/esteira/modelos/declaracao-de-acessibilidade.md): só o que se mede na demo.
 * As medidas são as da porta do rascunho (relatorio-de-qa--rascunho--2026-12-11.md, seção 7: o build
 * L1R4OCekoVgfXOBCKE2ZP, no Chrome, nas seis páginas, a 390 e a 1440 px, e de 320 a 1920 onde se diz); os marcadores
 * "[a medir na porta]" saíram por elas (D22, item 1). Se uma medida mudar, a frase muda com ela, e a data também. As
 * limitações são as que se sabem hoje (relatorio-de-qa--celular--2026-12-11.md; pedidos.md, P3).
 */
export const declaracaoDeAcessibilidade: TextoLegal = {
  titulo: ["Declaração de", "acessibilidade."],
  lide: `A ${negocio.nome} quer que qualquer pessoa consiga usar este site. Também com leitor de tela, só pelo teclado, com o texto ampliado ou com menos movimento.`,
  blocos: [
    {
      titulo: "O padrão seguido",
      paragrafos: [
        "O padrão é o das Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.2, no nível AA.",
        // O caput do art. 63: "conforme as melhores práticas e diretrizes de acessibilidade adotadas internacionalmente".
        "A Lei Brasileira de Inclusão pede as diretrizes adotadas internacionalmente (Lei 13.146/2015, art. 63).",
      ],
    },
    {
      titulo: "O que foi verificado",
      // As larguras da régua: 390 px (o celular) e 1440 px (o computador). Cada item, com a medida da seção 7 do relatório
      // do rascunho (11.12.2026): 1 e 14, a data; 2 a 10, abaixo.
      paragrafos: ["Em 11.12.2026, em todas as páginas, na largura de um celular e na de um computador:"],
      itens: [
        // 2: a régua, bloco 4, nos pixels: 0 texto abaixo de 4,5:1 (3:1 no grande) nas 6 páginas, de 28 a 80 textos cada.
        "o contraste de todo texto com o fundo;",
        // 3: 0 armadilha; de 11 a 21 paradas, iguais no Tab e no Shift+Tab, todas com :focus-visible, 0 coberta.
        "a navegação completa pelo teclado, com o foco sempre visível;",
        // 4: nas 6 páginas, nas duas larguras; o Enter leva ao main#conteudo.
        `o primeiro Tab em “${cabecalho.pular}”;`,
        // 5: 0 controle sem nome na árvore de acessibilidade.
        "os nomes dos botões e dos vínculos, que dizem o que cada um faz;",
        // 6: cada desenho com a legenda em texto, à vista e na árvore.
        "a legenda em texto dos desenhos;",
        // 7: a régua, bloco 1: 44 px de área de acerto nas larguras de toque; o vínculo no meio do texto fica de fora (WCAG
        // 2.5.8). A sonda, de 320 a 1023 px e deitado: nenhum alvo abaixo de 44 px, fora o "Pular" (até o foco) e os três
        // vínculos no meio do texto da 404.
        "a área de toque de 44 px ou mais no celular (fora os vínculos no meio do texto);",
        // 8: WCAG 1.4.10 (320 px). 204 medidas, de 320 a 1920, deitado incluído: 0 rolagem lateral, 0 linha cortada.
        "o texto sem rolagem para o lado, de 320 px de largura para cima;",
        // 9: as 5 páginas, 0 falha; a 404, as 6 falhas de toda página de erro (o status 404, o 404 no orçamento e no
        // console, sem og:title, og:description e og:image). D22, item 1: dito aqui, e não nas limitações.
        "a verificação automática do Atlas Digital (a régua), página por página, sem falha, fora o que toda página de erro tem, como o código 404;",
        // 10: sem script, nas 6 páginas e nas duas larguras: o h1, de 9 a 13 vínculos, o WhatsApp com a mensagem pronta.
        "o site sem JavaScript: o texto, os vínculos e o pedido pelo WhatsApp funcionam.",
      ],
    },
    {
      titulo: "O movimento",
      paragrafos: [
        // O que se move sozinho: o momento da capa (D8, 1.400 ms), as emendas 2 → 3 e 5 → 6 (D12, E1, 600 ms) e a volta do
        // tambor (D20, item 1, ida e volta, até 1.700 ms). A pausa: esta demo não tem o botão, porque nada passa de 5 s
        // (components/ilhas/demos/nutricao/ambiente.ts; WCAG 2.2.2).
        "O que se move sozinho: a abertura da capa, dois cortes na página inicial e a volta das trocas do plano.",
        // 11: o mais longo, a volta do tambor na mesa, 1.680 ms; a capa, 1.400; as emendas, 600; a troca, 200. A pausa: 0 px
        // em 1 s, 0 animação infinita. Dois períodos no mesmo parágrafo (D22, item 1: a mediana), sem fato a menos.
        "Cada movimento dura menos de 5 segundos e para. Por isso, não há botão de pausa.",
        // A deriva da capa, ligada à rolagem, só na mesa (nutricao.css, `.deriva-1` e `.deriva-2`); medida a 1440, e não a 390.
        "No computador, as metades da beterraba da capa se afastam um pouco com a rolagem.",
        // 12: 0 animação, 0 px em 1 s, 0 texto escondido, nas 6 páginas e nas duas larguras.
        "Com a preferência por menos movimento, nada disso se move, e nenhum conteúdo some.",
      ],
    },
    {
      titulo: "Limitações conhecidas",
      itens: [
        // pedidos.md, P3: o teste com pessoas, pendente.
        "o site ainda não foi lido por uma pessoa com leitor de tela;",
        // 13: relatorio-de-qa--celular--2026-12-11.md ("Ficam de fora: o teste da vitrine, o aparelho real e o Firefox") e
        // a porta do rascunho: no Chrome; o Firefox e o aparelho real não se fizeram.
        "a verificação foi feita no Chrome; faltam o Firefox e um celular de verdade;",
        "o mapa do consultório é desenho; o endereço e o caminho estão também em texto.",
      ],
    },
    {
      titulo: "Encontrou uma barreira?",
      paragrafos: [
        // Dois períodos no mesmo parágrafo (D22, item 1: a mediana), sem fato a menos.
        "Num site real, chame no WhatsApp do rodapé. Diga a página e o que aconteceu.",
        // (§3, composto: o prazo de resposta a uma mensagem.)
        `A resposta sai em até ${prazos.resposta}.`,
        "Neste site de exemplo, o número é fictício.",
        "Conte à Atlas Digital, pelos contatos de agenciaatlasdigital.com.",
      ],
    },
  ],
  /** A data da verificação (14: a porta do rascunho, D22, item 1). */
  data: "11.12.2026",
};
