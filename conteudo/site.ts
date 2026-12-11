// Textos do site institucional, seção por seção.
// Fonte: index.html de 08/09 (nichos/atlas--site--2026-09-30.zip),
// revisado em 30/09 (sociedade atual; página redesenhada).
// Registro: impessoal, moderadamente formal; a agência nunca é sujeito
// (contextos/atlas--contexto-01-produto.md, seção 2).
// Títulos são listas de linhas: cada entrada vira uma linha no desenho.

import { faixaDeMensalidade, faixaDePreco, modulos, planos, valoresDoMes } from "@/conteudo/planos";
import { prazos } from "@/conteudo/prazos";
import { reais } from "@/lib/moeda";

export { contato, mensagens } from "@/conteudo/contato";

export const metadados = {
  titulo: "Atlas Digital — sites para o comércio local de Niterói",
  descricao:
    `Sites profissionais para pequenos negócios de Niterói. Primeiro rascunho navegável em até ${prazos.horas} horas ${prazos.aPartirDe.frase}. Preço publicado em cada plano.`,
  // Desde 24.11.2026 (a parte D; o condutor aceitou a proposta dos críticos de fora): o título diz o que as horas
  // entregam, o rascunho, e não o site publicado. Até então, "Sua empresa online em 24h" (ata, IV.4). Desde 30.11.2026
  // (decisão 64), o prazo do contrato B (conteudo/prazos.ts): "72h".
  slogan: `O rascunho do seu site em ${prazos.horas}h`,
};

/** Os ids das seções (o id de cada <Secao>, destino das âncoras dentro de uma página). */
export type IdDaSecao = "inicio" | "destaques" | "quem" | "planos" | "escada" | "vitrine" | "orcamento" | "trabalho" | "atlas" | "fundacao" | "duvidas";

/**
 * As páginas do site, na ordem do menu (desde 01/10, a pedido do usuário,
 * cada assunto tem a sua página: app/(atlas)/<caminho>/page.tsx). `menu` é
 * o rótulo no cabeçalho; `abertura`, o topo de cada página (rótulo,
 * título em linhas, a palavra do título que recebe a tarja de bronze e
 * lide); `porta`, a entrada dela no índice do início
 * (o número grande e o resumo). `titulo` diz o que se vende e onde, com
 * "· Atlas Digital" no fim (16/10, SEO e GEO: até então, "Planos e preços ·
 * Atlas Digital" e afins, sem "sites" nem "Niterói"); só fatos que a página
 * já mostra.
 */
export const paginas = [
  {
    id: "inicio",
    caminho: "/",
    menu: "Início",
    titulo: metadados.titulo,
    descricao: metadados.descricao,
  },
  {
    id: "para-quem",
    caminho: "/para-quem",
    menu: "Para quem",
    titulo: "Para quem: sites para negócios de Niterói · Atlas Digital",
    descricao: "Comércio de bairro, serviço com agenda e profissão regulamentada em Niterói: os públicos atendidos e o que cada nicho exige.",
    abertura: {
      rotulo: "Para quem",
      titulo: ["Niterói,", "bairro a bairro"],
      destaque: "Niterói",
      lide: "Atendimento presencial em qualquer bairro da cidade. O briefing ocorre no próprio estabelecimento.",
    },
    porta: { resumo: "Comércio de bairro, serviço com agenda e profissão regulamentada." },
  },
  {
    id: "planos",
    caminho: "/planos",
    menu: "Planos",
    titulo: "Planos e preços de sites em Niterói · Atlas Digital",
    descricao: "Três planos com preço publicado — Essencial, Profissional e Completo —, o site de cada um e a condição dos cinco primeiros contratos.",
    abertura: {
      rotulo: "Planos",
      titulo: ["Três", "degraus"],
      destaque: "degraus",
      lide: "Cada degrau define o número de páginas, as funcionalidades sob medida e os efeitos de movimento. A mensalidade acompanha o degrau.",
    },
    // A porta em número e palavra, como as outras; o preço vai no resumo, declarado (ata v3.0, IV.1: preço por último, nunca alardeado).
    porta: { resumo: `De ${reais(faixaDePreco.minimo)} a ${reais(faixaDePreco.maximo)}, com o site de cada plano para abrir e usar.` },
  },
  {
    id: "orcamento",
    caminho: "/orcamento",
    menu: "Orçamento",
    titulo: "Orçamento de site com valor na hora · Atlas Digital",
    descricao: "Plano e módulos, com o valor exato na hora, em criação e mensalidade. A mensagem segue pronta para o WhatsApp; nada é registrado.",
    abertura: {
      rotulo: "Orçamento",
      titulo: ["Dois toques,", "valor exato"],
      destaque: "exato",
      lide: "O plano e os módulos definem o total, em criação e mensalidade. A mensagem segue pronta para o WhatsApp.",
    },
    porta: { resumo: "O valor exato na hora e a mensagem pronta para o WhatsApp." },
  },
  {
    id: "trabalho",
    caminho: "/o-trabalho",
    menu: "O trabalho",
    titulo: "Como o site é feito, do briefing à publicação · Atlas Digital",
    descricao: `Visita e briefing, rascunho navegável em ${prazos.horas} horas, ${prazos.rodadas.frase} e publicação ${prazos.publicacao.frase}.`,
    abertura: {
      rotulo: "O trabalho",
      titulo: ["Do balcão", "ao endereço próprio"],
      destaque: "próprio",
      lide: `O prazo corre a partir ${prazos.aPartirDe.corre}, e a publicação depende da aprovação do cliente.`,
    },
    porta: { resumo: "Da visita ao rascunho navegável, da aprovação à publicação." },
  },
  {
    id: "atlas",
    caminho: "/o-atlas",
    menu: "O Atlas",
    titulo: "O Atlas: dois sócios, origem na UFF · Atlas Digital",
    descricao: "Formado por dois estudantes de Ciência da Computação da Universidade Federal Fluminense, em Niterói: o método acadêmico aplicado a sites para o comércio local.",
    abertura: {
      rotulo: "O Atlas",
      titulo: ["Origem", "na UFF"],
      destaque: "UFF",
      lide: "Formado por dois estudantes de Ciência da Computação da Universidade Federal Fluminense, em Niterói. O método acadêmico aplicado ao comércio local.",
    },
    porta: { resumo: "Formado por estudantes de Ciência da Computação, em Niterói." },
  },
  {
    id: "duvidas",
    caminho: "/duvidas",
    menu: "Dúvidas",
    titulo: "Perguntas frequentes sobre sites · Atlas Digital",
    descricao: "Prazo, preço, contrato, conteúdo, verificação de qualidade e privacidade: as perguntas anteriores ao orçamento.",
    abertura: {
      rotulo: "Dúvidas",
      titulo: ["Antes de pedir", "o orçamento"],
      destaque: "frequentes",
      // Sem o "costumam" (hedge vedado, 10-texto-e-conteudo.md, seção 4; 14.11.2026).
      lide: "As respostas anteriores ao orçamento. Outras questões seguem pelo WhatsApp.",
    },
    porta: { resumo: "Prazo, preço, contrato, verificação e privacidade." },
  },
  // A declaração de acessibilidade, para onde leva o símbolo do rodapé (Lei 13.146/2015, art. 63, § 1º; 14.11.2026). Sem
  // `abertura`: fica fora do menu e do percurso das páginas internas; entra no mapa do site e no llms.txt.
  {
    id: "acessibilidade",
    caminho: "/acessibilidade",
    menu: "Acessibilidade",
    titulo: "Acessibilidade do site · Atlas Digital",
    descricao: "O padrão seguido (WCAG 2.2, nível AA), a pausa das animações, o botão Reduzir movimento e o canal para relatar uma barreira.",
  },
  // A página de privacidade (01.12.2026; decisão 63, item 4), no rodapé, ao lado da acessibilidade. Como ela, sem
  // `abertura`: fora do menu e do percurso; entra no mapa do site e no llms.txt.
  {
    id: "privacidade",
    caminho: "/privacidade",
    menu: "Privacidade",
    titulo: "Privacidade · Atlas Digital",
    descricao: "Os dados pessoais que o site trata, por quê e por quanto tempo, e como pedir acesso a eles ou a exclusão deles.",
  },
] as const;

export type IdDaPagina = (typeof paginas)[number]["id"];
export type PaginaInterna = Extract<(typeof paginas)[number], { abertura: unknown }>;

/** As páginas internas (todas menos o início), na ordem do menu. */
export const paginasInternas = paginas.filter((p): p is PaginaInterna => "abertura" in p);

/** Itens do menu: as páginas internas. */
export const navegacao = paginasInternas.map((p) => ({ id: p.id, rotulo: p.menu, caminho: p.caminho }));

export const paginaDe = (id: IdDaPagina) => paginas.find((p) => p.id === id)!;

export const acaoOrcamento = { rotulo: "Montar orçamento", destino: "/orcamento" };

/** O índice do início: cada página interna como uma porta. */
export const portas = {
  rotulo: "O site",
  titulo: ["O site do Atlas,", "página a página"],
  lide: "Uma página por assunto, com o dado principal à frente.",
  /**
   * A ordem das portas no início (a T17 do contrato da construção; a tela 10 e a rodada 2, item 5): Para quem e O Atlas,
   * as portas grandes, à frente. A ordem de `paginas` não muda: ela dá o menu e os números 01/06 a 06/06 das aberturas.
   */
  ordem: ["para-quem", "atlas", "planos", "orcamento", "trabalho", "duvidas"] as const,
};

/**
 * O pé de cada página interna (components/paginas/proxima-pagina.tsx): a
 * página seguinte, com o mesmo número que a porta dela tem no início; da
 * última, a volta ao início.
 */
export const proximaPagina = {
  rotulo: "Próxima página",
  aSeguir: "A seguir",
  fim: "Fim do percurso",
  /** A ação nomeia o destino (16/10, Impeccable; até então, "Continuar"). */
  acoes: {
    "para-quem": "Ver para quem é",
    planos: "Ver os planos",
    orcamento: "Montar orçamento",
    trabalho: "Ver o trabalho",
    atlas: "Conhecer o Atlas",
    duvidas: "Ler as dúvidas",
  },
  inicio: "Voltar ao início",
  /** A porta do início, para o pé da última página. */
  portaDoInicio: { dado: "6", unidade: "páginas", resumo: "As seis páginas numa só vista." },
};

/**
 * As figuras das aberturas: a identidade de cada página interna
 * (components/paginas/figuras.tsx).
 */
export const figuras = {
  /**
   * Para quem: os bairros dos três sites de exemplo — só eles, desde 03/10
   * (pedido do usuário) —, cada um com o nicho e o vínculo para o site, na
   * ordem dos planos (Essencial, Profissional, Completo).
   */
  bairros: {
    rotulo: "Bairros dos sites de exemplo",
    exemplos: [
      // Em caixa de frase desde 19.11.2026 (a T12; a p5 e a regra 2.4 da passada quieta: sai o versalete).
      { bairro: "Icaraí", nicho: "Nutrição", caminho: "/demos/nutricao" },
      { bairro: "Engenhoca", nicho: "Construção", caminho: "/demos/deposito" },
      { bairro: "Santa Rosa", nicho: "Barbearia", caminho: "/demos/barbearia" },
    ],
    nota: "Os bairros dos três sites de exemplo (estabelecimentos fictícios).",
  },
  /** Orçamento: a conta, em quatro termos. */
  equacao: [
    { termo: "Plano", valor: `${reais(faixaDePreco.minimo)} a ${reais(faixaDePreco.maximo)}` },
    { termo: "Módulos", valor: "opcionais" },
    { termo: "Criação", valor: "em duas parcelas" },
    { termo: "Mensalidade", valor: "valor declarado por plano" },
  ],
  /**
   * O trabalho: a régua do prazo, em escala — dias úteis contados do
   * briefing completo. Os números de cada etapa ficam na seção (marcas);
   * aqui, só a proporção: o rascunho é um traço no começo, e a maior
   * parte do caminho é revisão e aprovação.
   */
  // Desde 30.11.2026, a proporção dos prazos do contrato B (conteudo/prazos.ts; decisão 64): até então, 0 a 15 dias.
  regua: {
    descricao: "Do briefing à publicação, em dias úteis",
    ...prazos.regua,
    unidade: "dias úteis",
  },
  /** O Atlas: as coordenadas da cidade sob o globo. */
  coordenadas: { lugar: "Niterói, RJ", latitude: "22°53′ S", longitude: "43°06′ O" },
  /**
   * Dúvidas: as perguntas pelo momento em que costumam aparecer. Cada
   * palavra leva à resposta (o número é o da pergunta na lista).
   */
  // As dúvidas 11 e 12 (a T20, escolha do contrato da construção sob a D2): o que não se faz decide se vale contratar; o
  // horário importa no contato que leva ao contrato.
  momentos: [
    { momento: "Antes de contratar", itens: [{ rotulo: "Instagram", duvida: 4 }, { rotulo: "Celular", duvida: 6 }, { rotulo: "Site existente", duvida: 8 }, { rotulo: "O que não faz", duvida: 11 }] },
    { momento: "Na contratação", itens: [{ rotulo: "Pagamento", duvida: 7 }, { rotulo: "Fim do contrato", duvida: 3 }, { rotulo: "Horário", duvida: 12 }] },
    { momento: "Durante o trabalho", itens: [{ rotulo: `As ${prazos.horas} horas`, duvida: 1 }, { rotulo: "Textos", duvida: 5 }, { rotulo: "Verificação", duvida: 9 }] },
    { momento: "Com o site no ar", itens: [{ rotulo: "Mensalidade", duvida: 2 }, { rotulo: "Privacidade", duvida: 10 }] },
  ],
};

export const capa = {
  titulo: metadados.slogan,
  // A palavra do título que recebe a onda de cor na entrada (Spell UI, Gradient Wave Text; desde 03/10).
  destaque: `${prazos.horas}h`,
  // O que o Atlas faz, para quem, onde e a partir de quanto (a T1; decisões.md, item 25; a crítica A do Impeccable, P1-1:
  // a primeira tela só repetia o título). As 24 horas ficam no título e nos Passos; o prazo de publicação, nos Passos.
  lide: "Sites com acabamento de agência para o comércio de Niterói, feitos por quem visita o seu negócio. Criação a partir de R$\u00a0900.",
  // Desde 19.11.2026 (a T1 e a T2; a tela 01; N2, seção 4, C1): a ação leva aos sites de exemplo, na vitrine de Para
  // quem; o vínculo, ao montador da própria página.
  acaoPrincipal: { rotulo: "Ver os sites de exemplo", destino: "/para-quem#vitrine" },
  acaoSecundaria: { rotulo: "Montar orçamento", destino: "#orcamento" },
  // O vínculo no pé da capa, para quem quer o texto já (a decisão 55; o C1 da rodada 5): leva aos Destaques, depois da viagem.
  pular: { rotulo: "Pular a viagem", destino: "#destaques" },
  /**
   * Faixa de destaques sob a capa: valor curto e o que ele mede, na ordem
   * do argumento (ata v3.0, IV.1: padrão de execução, eficiência, preço
   * declarado — o preço fica nas portas e nos planos, declarado, nunca
   * alardeado). A régua de dez blocos é a da norma de produção (estágio 7);
   * o zero vale para este site, que prova a si mesmo. As 24 horas e os
   * 7 a 15 dias úteis ficam no lide, logo acima: cada fato aparece uma vez.
   */
  destaques: [
    // O que os dez blocos verificam, só o que a régua mede (producao/qualidade/02-regua.md, seção 5; 16/10, Impeccable).
    {
      valor: "10",
      rotulo: "blocos de verificação antes de cada entrega",
      detalhe: "Do celular ao computador: leitura em cada tela, contraste, uso pelo teclado, velocidade, privacidade e texto.",
    },
    // A T8 (decisões.md, item 25; a crítica A, P2-3): em palavras de quem tem comércio, a frase do rodapé (o selo).
    { valor: "0", rotulo: "rastreadores: nada fica gravado no aparelho de quem visita" },
    // Saíram "1 visita presencial" e "2 rodadas de revisão" (a parte AC, 25.11.2026; decisoes.md, item 27; a crítica A, P2-3):
    // repetiam os Passos, logo abaixo.
  ],
  /**
   * O demonstrativo ao lado dos destaques (16/10, decisão do aprovador: "Pôr o demonstrativo"): um site de
   * nicho no celular, na primeira tela, aberto em nova aba. `site` é o id em `simulador.sites`; a imagem é
   * public/simulador/<site>-inicio-{390,780}.webp. Mudou a capa do site? Refotografe, e reveja a descrição.
   */
  // A Barbearia Santa Rosa desde 19.11.2026 (a T4; a tela 02; N2, seção 9); até então, a Odontologia Boa Viagem.
  demonstrativo: {
    site: "barbearia",
    descricao:
      "Primeira tela do site da Barbearia Santa Rosa no celular: a moeda da casa, com as iniciais SR, acima do título, trinta anos na mesma esquina; o botão para agendar horário.",
    aviso: "Estabelecimento fictício, criado para demonstração.",
  },
};

export const paraQuem = {
  titulo: ["Reconhecidos no bairro,", "ausentes da internet"],
  /** Rótulo do exemplo pronto de cada público: um dos sites de demonstração (`plano`, em `simulador.sites`). */
  exemplo: "Exemplo pronto",
  // Os três textos com o mesmo fôlego (duas frases, ~100 caracteres): os blocos ficam simétricos.
  publicos: [
    {
      titulo: "Comércio de bairro",
      plano: "profissional",
      texto: "Balcão e vitrine. O site informa o estoque, o horário de funcionamento e o trajeto até a porta.",
    },
    {
      titulo: "Serviço com agenda",
      plano: "completo",
      texto: "Atendimento marcado. O pedido chega com serviço, data e horário definidos, antes da primeira conversa.",
    },
    {
      titulo: "Profissão regulamentada",
      plano: "essencial",
      texto: "Nutrição, direito, odontologia. A norma do conselho de cada profissão é conferida na fonte antes do rascunho.",
    },
  ],
};

export const planosSecao = {
  // Sem título à vista desde a decisão 110 (08.12.2026, o pedido dos sócios depois da leitura de Gabriel Ribeiro Ota
  // Yida): os planos logo depois da abertura da página. O lide volta na decisão 111 como uma descrição miúda, com o mês
  // de referência dos preços. Até então, "R$ 900, R$ 1.500 ou R$ 2.400: o preço antes da conversa" (T3; decisões 28 e 29)
  // e "Todos os planos compreendem domínio, hospedagem, certificado de segurança e manutenção mensal. Criação paga em
  // duas parcelas." (o que a mensalidade compreende e as parcelas seguem no Orçamento e nas Dúvidas).
  /** O título da seção só para o leitor de tela (a ordem dos títulos: o h1 da abertura, este h2, os h3 dos planos). */
  tituloLeitor: "Os três planos",
  /** A descrição miúda acima dos planos (a decisão 111): o antigo lide, com o mês de referência dos preços. */
  descricao: `Todos os planos compreendem domínio, hospedagem, certificado de segurança e manutenção mensal. Criação paga em duas parcelas. ${valoresDoMes}`,
  /** Rótulo da prévia do site feito em cada plano (simulador.sites). */
  siteDoPlano: "O site deste plano",
  acaoPlano: "Escolher",
  tituloModulos: "Módulos",
};

export const escada = {
  // T5 (decisões 28 e 29, 25.11.2026). Até então: "A diferença entre os planos aparece na tela."
  titulo: ["Um site pronto", "para cada plano"],
  lide: "Sites completos, um por nicho, agrupados por plano. Selecione um nível e um nicho para comparar; no simulador, o site funciona por inteiro.",
  /** Rótulo do seletor dos sites de um plano (os nichos), abaixo do seletor de nível. */
  nichos: "Nicho",
  niveis: [
    { id: "essencial", nome: "Essencial", nota: "Essencial: o conteúdo aparece todo de uma vez." },
    { id: "profissional", nome: "Profissional", nota: "Profissional: os blocos entram um a um, na ordem de leitura." },
    { id: "completo", nome: "Completo", nota: "Completo: o título se monta palavra a palavra, e os blocos entram em sequência." },
  ],
} as const;

export const vitrine = {
  titulo: ["Cada nicho impõe", "uma exigência própria"],
  texto:
    "Na nutrição, depoimento e resultado são vedados pelo conselho da profissão. Num depósito de material de construção, o cálculo de quantidade e o horário visível são indispensáveis. O projeto parte dessas exigências, não do visual.",
  seletor: "Escolher demonstrativo",
  nota: "Estabelecimentos fictícios, criados para demonstração.",
  /**
   * O plano do exemplo, com os valores de conteudo/planos.ts, sem ponto final: o que vem antes do nome, o nome (em negrito
   * na tela 07) e o que vem depois. O espaço fixo (U+00A0) entre "R$" e o número: o WebKit partia "R$ / 1.500" (a etapa 8).
   */
  planoDoExemplo: (plano: { nome: string; criacao: number; mensal: number }) =>
    ["O plano deste exemplo: ", plano.nome, `, ${reais(plano.criacao).replace(" ", "\u00a0")} de criação e ${reais(plano.mensal).replace(" ", "\u00a0")} por mês`] as const,
};

export const orcamento = {
  rotulo: "Orçamento",
  titulo: ["Plano e módulos,", "com o valor na hora"],
  lide: "Selecione o plano e os módulos. O total aparece em dois números — criação e mensalidade — e a mensagem segue pronta para o WhatsApp.",
  // a decisão 50 (27.11.2026): o rótulo junto à descrição, só no início. Desde 30.11.2026, sem permanência mínima
  // (decisão 63, item 5; até então, "Mensalidade com permanência mínima de 6 meses.").
  permanencia: "Mensalidade sem permanência mínima.",
  // A página adicional com o preço dela (a decisão 55; o T1 da rodada 5: antes, "orçada em separado" ao lado de "R$ 250 por página").
  privacidade: `Nada é registrado nesta página: a mensagem parte do próprio aparelho. Página adicional: ${reais(modulos.find((m) => m.id === "pagina-adicional")!.criacao).replace(" ", "\u00a0")} cada, fora desta soma.`,
  semScript: "O montador requer JavaScript. A conversa pode começar direto pelo WhatsApp:",
  /** Só no início (a T15; a tela 05): a mensalidade em itens. Em /orcamento, fica a frase `completo.mensalidadeCompreende` (D21). */
  mensalidadeItens: {
    rotulo: "A mensalidade compreende",
    itens: ["Hospedagem", "Domínio", "Certificado de segurança", "Cópias de segurança", "Alterações de texto, preço ou horário"],
  },
  /** As duas parcelas da criação numa linha (a T16; as telas 05 e p4). */
  pagamentoLinha: "No briefing e na publicação",
  /**
   * A tabela completa da página Orçamento (components/ilhas/montador.tsx,
   * `completo`): o que o plano inclui, o que cada módulo faz, a conta item
   * a item, as duas parcelas e o que a mensalidade compreende. Pagamento e
   * mensalidade como nas perguntas 2 e 7 (conteudo/duvidas.ts).
   */
  completo: {
    inclui: "O plano inclui",
    siteDoPlano: "O site deste plano",
    resumo: "Conta",
    pagamento: "Pagamento da criação",
    noBriefing: "No briefing",
    naPublicacao: "Na publicação",
    inicioDaMensalidade: "A mensalidade começa no mês seguinte à publicação. Nos cinco primeiros contratos, fica isenta por até seis meses.",
    mensalidadeCompreende:
      // com o mês de referência dos preços desde a decisão 111 (08.12.2026)
      `A mensalidade compreende hospedagem, domínio, certificado de segurança, cópias de segurança e alterações de texto, preço ou horário. ${valoresDoMes}`,
    paginaAdicional: "Página adicional",
    /** Junto do nome do site do plano, que é de um estabelecimento fictício (16/10, SEO e GEO). */
    aviso: capa.demonstrativo.aviso,
    fundacao: {
      texto: "Nos cinco primeiros contratos: 50% de desconto na criação e mensalidade isenta por até seis meses.",
      rotulo: "Condição de fundação",
      destino: "/planos#fundacao",
    },
  },
};

/**
 * Os passos do trabalho no início, em caixas que se empilham ao rolar (as
 * do site de 28/08; components/secoes/passos.tsx). Os textos são os da
 * página O trabalho (`trabalho.passos`); aqui, o rótulo e o vínculo para ela.
 */
export const passosDoInicio = {
  rotulo: "O trabalho",
  vinculo: { rotulo: "Ver o trabalho em detalhe", destino: "/o-trabalho" },
};

export const trabalho = {
  // o "à" preso a "publicação" (a parte Z): a 390, a quebra fica "da visita / à publicação.", sem a crase solta no fim
  titulo: ["Quatro etapas,", "da visita à\u00a0publicação"],
  // Cada fato uma vez: o número fica na marca, e o título e o texto não o repetem.
  // Os quatro textos com o mesmo fôlego (~110 caracteres), para as colunas fecharem na mesma altura.
  passos: [
    {
      titulo: "Visita e briefing",
      marca: { valor: "1", rotulo: "visita presencial" },
      // Sem a foto de banco da visita desde a decisão 93 (03.12.2026, a pedido do condutor); de 25.11 a 03.12, a do Pexels
      // (AlphaTradeZone, 5833258), marcada como ilustrativa.
      // O briefing explicado uma vez (16/10, Impeccable, heurística 2): a conversa de levantamento.
      texto: "A conversa de levantamento, no próprio estabelecimento. O formulário é preenchido com o responsável, que fornece as fotografias do local.",
    },
    {
      titulo: "Rascunho",
      marca: { valor: `${prazos.horas} h`, rotulo: prazos.aPartirDe.curto },
      // A frase nova, desde a parte AC (25.11.2026; decisoes.md, itens 23 e 26): a antiga ("sem banco de imagens nem inteligência
      // artificial") não era verdadeira.
      texto: "Site navegável, entregue por link, com os textos e as fotografias do seu negócio.",
    },
    {
      titulo: "Revisões",
      marca: { valor: String(prazos.rodadas.numero), rotulo: "rodadas sem custo" },
      texto: "Ajustes sobre o rascunho. O que exceder o escopo é orçado antes de ser feito, nunca cobrado depois.",
    },
    {
      titulo: "Publicação",
      marca: { valor: prazos.publicacao.valor, rotulo: prazos.publicacao.rotulo },
      texto: "Após a verificação técnica e a conferência de privacidade. Domínio, hospedagem e manutenção seguem pela mensalidade.",
    },
  ],
};

// Sociedade vigente desde 30/09/2026 (ata v3.0; CLAUDE.md, "Decisões tomadas").
// O pacote de 08/09 ainda listava quatro sócios, dois deles já fora da sociedade.
// A formação dos sócios (Ciência da Computação, UFF) veio de um pedido do
// usuário na sessão de desenvolvimento de 01/10; confirmada pelo condutor em
// 30.11.2026 (decisão 62, item 15). Matheus Azevedo Abreu saiu da sociedade em 28.11.2026 (decisoes.md, item 55).
export const quemFaz = {
  // Até 28.11.2026, "Três sócios, / um responsável por etapa."; com dois, o "um por etapa" deixou de valer (a decisão 55; a
  // redação final no PDF da decisão 55).
  titulo: ["Dois sócios"],
  lide: "Venda e briefing, desenvolvimento, suporte: nenhuma etapa é terceirizada.",
  /**
   * `foto`: o nome do arquivo da foto do sócio em public/socios/, sem a
   * extensão (o painel aceita .webp, .avif, .jpg, .jpeg e .png, nessa
   * ordem). Enquanto o arquivo não existe, o painel mostra as iniciais; em
   * desenvolvimento (npm run dev), a vaga aparece marcada, com o caminho
   * esperado. Foto quadrada, rosto centrado; para converter uma foto de
   * celular (de qualquer tamanho) em WebP de 480 px:
   * node ferramentas/preparar-fotos.mjs <foto> <nome do arquivo>.
   */
  socios: [
    // O nome completo desde 19.11.2026 (a T9; as telas 08 e 10).
    { iniciais: "GY", nome: "Gabriel Ribeiro Ota Yida", funcao: "Direção e vendas", foto: "gabriel-ribeiro-ota-yida" },
    { iniciais: "MC", nome: "Matheus Castro Oliveira de Luna Garcia", funcao: "Desenvolvimento dos sites", foto: "matheus-castro-oliveira-de-luna-garcia" },
  ],
  /**
   * A fala assinada (a T10; a tela 08; N2, seções 5.3 e 8a; D3): a assinatura sem ponto final. Só se publica com o aval
   * escrito dos dois sócios (identidade.md, ressalva 8).
   */
  fala: "“Queremos fazer bem feito o site de quem trabalha perto de nós, e construir com cada cliente uma relação de confiança, ao longo do tempo.”",
  assinatura: "Matheus Castro Oliveira de Luna Garcia e Gabriel Ribeiro Ota Yida",
  /** A história, em capítulos: da sala de aula ao balcão. */
  historia: {
    rotulo: "Origem",
    titulo: ["Da sala de aula", "ao balcão"],
    // Em terceira pessoa e no presente, sem narrador: o método, o problema, a aplicação e a condição do começo.
    capitulos: [
      {
        numero: "01",
        titulo: "O método",
        texto:
          "Medir antes de afirmar, testar antes de entregar, escrever código que outra pessoa consiga manter: exigências que não dependem do porte de quem contrata.",
      },
      {
        numero: "02",
        titulo: "O problema",
        texto:
          "Comércios com anos de casa e nenhum endereço próprio na internet, dependentes de uma rede social que muda as regras sem aviso.",
      },
      {
        numero: "03",
        titulo: "A aplicação",
        texto:
          "O rigor acadêmico aplicado desde já ao comércio local: preço declarado, prazo por escrito, código verificado antes da entrega.",
      },
      {
        numero: "04",
        titulo: "O começo, declarado",
        texto:
          "Sem histórico de clientes, os cinco primeiros contratos têm condição própria: o risco de contratar primeiro é reconhecido no preço.",
      },
    ],
  },
  nome: {
    // No tempo do mito (R10, D17), como o texto logo abaixo: a etapa 8 o devolveu
    titulo: "Atlas sustenta o céu",
    texto:
      "Na mitologia grega, Atlas sustenta o céu sobre os ombros. O nome traduz o propósito: sustentar o que o cliente já construiu, sem substituí-lo. No logotipo, o globo sobre o ombro da letra A reduz essa figura a uma letra.",
  },
};

export const fundacao = {
  rotulo: "Condição de fundação",
  /** O selo do quadro do início diz o fato, e não o nome (T9; decisões 28 e 29, 25.11.2026); /planos fica com o rótulo. */
  selo: "50% na criação",
  titulo: ["Os cinco primeiros contratos", "têm condição própria"],
  // A condição dos cinco primeiros contratos (decisão 63, item 5: metade do valor de criação, mensalidade isenta por até
  // seis meses, sem permanência mínima; até 30.11.2026, a da ata v3.0, IV.3: mensalidade congelada por doze meses, três
  // contratos) em percentual: "50%" se lê mais depressa que "½" e é a forma habitual de um desconto.
  // Em reais (R$ 450 a R$ 1.200), não aqui: os valores, confirmados pelo condutor em 25.11.2026 (decisão 26), aparecem na conta
  // do montador, calculados do preço do plano (conteudo/planos.ts, criacaoNaFundacao).
  lide: "O risco de contratar uma agência sem histórico é reconhecido no preço. São cinco contratos, e a condição se encerra com eles. Em troca, cada um vira estudo de caso, com autorização assinada no início.",
  termos: [
    { valor: "50%", rotulo: "de desconto na criação" },
    { valor: "até\u00a06\u00a0meses", rotulo: "de mensalidade isenta" },
    /** selos: o número desenhado ao lado, um globo da marca por contrato. */
    { valor: "5", rotulo: "contratos com esta condição", selos: 5 },
  ],
};

export const fim = {
  titulo: ["Comece pelo orçamento"],
  // T4 (decisões 28 e 29, 25.11.2026). Até então: "Dois toques para o valor exato. A conversa ocorre em seguida, sem compromisso."
  lide: "Plano e módulos em dois toques; a mensagem segue pronta para o WhatsApp.",
  /** O horário do atendimento, em duas partes (a T6; a tela 06; N2, seção 4, cena 7, C5). */
  horario: { dias: "Segunda a sexta, das 9h às 18h.", resposta: "Resposta no mesmo dia útil." },
};

export const rodape = {
  /**
   * A definição do Atlas, em aposto (a agência nunca é sujeito), só com fatos que o site já mostra: os preços de
   * conteudo/planos.ts, o prazo do lide da capa e o dos passos, a UFF de O Atlas. É também a `description` do
   * negócio nos dados estruturados (lib/dados-estruturados.ts). 16/10, SEO e GEO; até então, "Sites profissionais
   * para o comércio local de Niterói."
   */
  // Com a mensalidade desde 19.11.2026 (a T7; a tela 06, l. 148).
  descricao: `Atlas Digital: sites para pequenos negócios de Niterói (RJ), feitos por dois estudantes de Ciência da Computação da UFF. Criação de ${reais(faixaDePreco.minimo)} a ${reais(faixaDePreco.maximo)}, com mensalidade de ${reais(faixaDeMensalidade.minimo)} a ${reais(faixaDeMensalidade.maximo)}; primeiro rascunho em até ${prazos.horas} horas ${prazos.aPartirDe.frase}; publicação ${prazos.publicacao.frase}.`,
  /** No celular, a definição numa linha (a parte D, 24.11.2026; o condutor): o começo da de cima, sem o nome, que o
   *  logotipo logo acima já diz. */
  descricaoCurta: "Sites para pequenos negócios de Niterói (RJ).",
  /** A atribuição do relevo do Fim e da viagem (a T8; a tela 06, l. 158). Desde a decisão 112 (08.12.2026; a opção B), as
   *  notas (a) e (b) do art. 6 da licença do Copernicus DEM, relida no PDF do dia (material/licencas/): o dado adaptado
   *  ("produzido com") e a fonte com "todos os direitos reservados". A frase de isenção, (c), fica nos Créditos de
   *  /privacidade (conteudo/privacidade.ts). */
  atribuicao:
    "Relevo produzido com o Copernicus WorldDEM-30 © DLR e.V. 2010-2014 e © Airbus Defence and Space GmbH 2014-2018, fornecido no âmbito do COPERNICUS pela UE e pela ESA; todos os direitos reservados.",
  /** Os mapas de Niterói de /para-quem (a parte AF): o limite do IBGE e os bairros do OpenStreetMap, cuja licença (ODbL)
   *  pede o crédito visível (decisoes.md, item 30). */
  atribuicaoDosMapas: "Mapas de Niterói: limite do município, IBGE; bairros, © colaboradores do OpenStreetMap, sob a licença ODbL",
  /** O plano deste site, na faixa do miúdo (a decisão 94, 03.12.2026). Até ela, com "Nenhum cookie, nenhum rastreador:
   *  nada é gravado no aparelho de quem visita." no fim, que foi para a linha de baixo (semRastreio). */
  selo: "Este site corresponde ao plano Completo. Essencial e Profissional seguem o mesmo padrão, com menos páginas e menos movimento.",
  /** Na ponta direita da linha de três pontos (a decisão 94); o detalhe fica em /privacidade. */
  semRastreio: "Nenhum cookie, nenhum rastreador",
  /** O rótulo da coluna da Acessibilidade, da Privacidade e de "Reduzir movimento" (a decisão 94). */
  rotuloDoSite: "Este site",
  direitos: "© 2026 Atlas Digital",
};

export const falarNoWhatsApp = "Falar no WhatsApp";

// Simulador de planos: os sites de app/demos/, um por plano, no palco da
// escada (components/secoes/escada.tsx), e os rótulos do diálogo.
export const simulador = {
  abrir: "Abrir no simulador",
  novaAba: "Abrir em nova aba",
  fechar: "Fechar o simulador",
  aparelhos: { computador: "Computador", celular: "Celular" },
  planos: "Planos",
  nichos: "Nichos do plano",
  inclui: "O plano inclui",
  experimente: "Experimente",
  escolher: "Escolher o",
  criacao: "de criação",
  mensal: "por mês",
  carregando: "Abrindo o site",
  aviso: "Estabelecimentos fictícios, criados para demonstração.",
  navegacao: {
    voltar: "Voltar uma página",
    avancar: "Avançar uma página",
    inicio: "Início do site",
    paginas: "páginas",
    dica: "navegue pelo menu do próprio site",
  },
  /**
   * Os sites de demonstração, até quatro por plano, cada um num nicho
   * (desde 08/10, a pedido do usuário: o simulador mostra quatro sites por
   * plano, um nicho em cada). `id` é o nicho e nomeia as prévias
   * (public/simulador/<id>-*.webp, ferramentas/capturar-simulador.mjs);
   * `rotulo` é o nome curto no seletor de nichos. O primeiro de cada plano é
   * o exemplo dele nas outras seções (planos, para quem, orçamento).
   */
  sites: [
    {
      id: "nutricao",
      rotulo: "Nutrição",
      plano: "essencial",
      /** O tom do site (app/nichos.css), para o fundo da prévia e a marca nos cartões. */
      tom: "nutricao",
      caminho: "/demos/nutricao",
      endereco: "agenciaatlasdigital.com/demos/nutricao",
      nome: "Nutrição Icaraí",
      nicho: "Consultório de nutrição",
      paginas: 3,
      resumo: "Três páginas, o limite do plano, desenhadas como prancha: o alimento cortado e anotado, os valores publicados, o WhatsApp com a mensagem pronta e o mapa do bairro.",
      experimente: "No início, troque a fruta, o legume e a folha do plano de exemplo; depois, peça o horário pelo botão do WhatsApp, com a mensagem pronta.",
    },
    {
      id: "petshop",
      rotulo: "Pet shop",
      plano: "essencial",
      tom: "petshop",
      caminho: "/demos/petshop",
      endereco: "agenciaatlasdigital.com/demos/petshop",
      nome: "Banho e Tosa São Francisco",
      nicho: "Banho e tosa",
      paginas: 3,
      resumo: "Três páginas impressas numa cartolina amarela, numa tinta só: o valor e a duração por porte e pelagem, o leva e traz com dia fixo por bairro e o carimbo que abre o WhatsApp.",
      experimente: "Em Serviços e valores, passe o ponteiro pela tabela do banho; depois, peça o horário pelo carimbo, com a mensagem pronta.",
    },
    {
      id: "deposito",
      rotulo: "Depósito",
      plano: "profissional",
      tom: "deposito",
      caminho: "/demos/deposito",
      endereco: "agenciaatlasdigital.com/demos/deposito",
      nome: "Depósito Engenhoca",
      nicho: "Material de construção",
      paginas: 6,
      resumo: "Seis páginas em ficha técnica de obra. A calculadora de materiais, funcionalidade sob medida, imprime a lista num cupom; o estado da loja aparece ao vivo.",
      experimente: "Abra a aba 02, mude as medidas e envie a lista pronta pelo cupom.",
    },
    {
      id: "restaurante",
      rotulo: "Restaurante",
      plano: "profissional",
      tom: "restaurante",
      caminho: "/demos/restaurante",
      endereco: "agenciaatlasdigital.com/demos/restaurante",
      nome: "Cozinha do Ingá",
      nicho: "Restaurante de almoço",
      paginas: 6,
      resumo: "Seis páginas no papel do cardápio, com a lousa do prato do dia de hoje. O montador de pedido soma os pratos e o frete do bairro e envia o total pelo WhatsApp.",
      experimente: "Na aba Pedido, escolha dois pratos e o bairro: o frete entra à parte, e o total aparece antes de enviar.",
    },
    {
      id: "barbearia",
      rotulo: "Barbearia",
      plano: "completo",
      tom: "barbearia",
      caminho: "/demos/barbearia",
      endereco: "agenciaatlasdigital.com/demos/barbearia",
      nome: "Barbearia Santa Rosa",
      nicho: "Barbearia",
      paginas: 7,
      resumo: "Sete páginas sobre um palco 3D em WebGL: fichas de metal em relevo viram com a rolagem e na troca de página. Duas funcionalidades sob medida: agendador e agenda de retorno.",
      experimente: "Role o início devagar: a moeda da casa vira nas fichas d’A Navalha e d’O Clássico e na placa de 1996. Depois, calcule a janela de retorno e leve o pedido ao agendador.",
    },
    {
      id: "odontologia",
      rotulo: "Odontologia",
      plano: "completo",
      tom: "odontologia",
      caminho: "/demos/odontologia",
      endereco: "agenciaatlasdigital.com/demos/odontologia",
      nome: "Odontologia Boa Viagem",
      nicho: "Clínica odontológica",
      paginas: 12,
      resumo: "Doze páginas no traço da ficha clínica, sem nenhum valor, que o conselho veda. O mapa dos dentes, peça-assinatura, abre o plano de sessões por região e leva a região ao pedido de avaliação.",
      experimente: "Na capa, toque numa região do mapa dos dentes: o lápis a circula e os tratamentos dela aparecem. Depois, leve a região ao pedido de avaliação e veja a mensagem montada.",
    },
  ],
} as const;
