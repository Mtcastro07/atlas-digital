// Os dois demonstrativos da vitrine (página Para quem): o conteúdo de cada
// tela e as notas com as exigências do nicho.
// Estabelecimentos fictícios, produzidos pela agência.
//
// As telas (components/telas/) viram imagem em public/telas/ pela
// ferramenta ferramentas/capturar-telas.mjs, que também mede onde fica
// cada marcador numerado (telas-posicoes.json). Mudou um texto de `tela`?
// Recapture — senão a imagem fica desatualizada.

import { acao, cabecalho, consultorio, inicio, negocio, paginas, partesDaLinha } from "@/conteudo/demos/nutricao";
import posicoes from "@/conteudo/telas-posicoes.json";

export const deposito = {
  id: "deposito",
  /** Na vitrine, acima do nome da casa; na tela, sob a marca (mudou, recapture). */
  nicho: "Material de construção",
  /** Rótulo curto, para o seletor do celular. */
  rotuloCurto: "Construção",
  casa: "Depósito Engenhoca",
  tela: {
    bairro: "Engenhoca, Niterói",
    titulo: "Material para obra, com entrega no bairro.",
    /** A placa do horário: o aviso de aberto e a semana em três colunas (horários do demo). */
    horario: {
      estado: "Aberto agora",
      fecha: "Fecha às 18h",
      dias: [
        { dia: "Seg. a sex.", hora: "7h – 18h", fechado: false },
        { dia: "Sábado", hora: "8h – 13h", fechado: false },
        { dia: "Domingo", hora: "Fechado", fechado: true },
      ],
    },
    /**
     * A calculadora do demo, com os índices do balcão: alvenaria de bloco
     * cerâmico 9 × 19 × 39 (12,5 blocos, 0,35 saco de argamassa e 0,18 saco
     * de cimento por m²) e 10% de perda. 4,80 × 2,70 = 12,96 m²; com a
     * perda, 14,26 m² → 179 blocos, 5 sacos e 3 sacos (sacos e blocos
     * arredondados para cima).
     */
    calculo: {
      titulo: "Calculadora de materiais",
      servicos: ["Alvenaria", "Contrapiso", "Reboco"],
      medidas: [
        { rotulo: "Largura", valor: "4,80", unidade: "m" },
        { rotulo: "Altura", valor: "2,70", unidade: "m" },
      ],
      resultado: { quantidade: "179", item: "Blocos cerâmicos", medida: "9 × 19 × 39 cm, com 10% de perda" },
      itens: [
        { item: "Argamassa de assentamento, 20 kg", quantidade: "5 sacos" },
        { item: "Cimento CP-II, 50 kg", quantidade: "3 sacos" },
      ],
    },
    /** A lista da calculadora vira mensagem pronta (a lista de compra do demo). */
    acao: "Enviar lista pelo WhatsApp",
    entrega: {
      titulo: "Entrega própria",
      texto: "Engenhoca e bairros vizinhos. Pedido até as 15h chega no mesmo dia.",
    },
  },
  /** Texto alternativo da imagem da tela. */
  descricao:
    "Tela do site do Depósito Engenhoca no celular: horário de funcionamento com o aviso de aberto agora, calculadora de materiais com o resultado para uma parede de 4,80 por 2,70 metros, botão para enviar a lista pelo WhatsApp e mapa da área de entrega.",
  /** Notas da vitrine, na ordem em que aparecem na tela (marcadores 1 a 4). */
  notas: [
    "Horário de funcionamento visível na primeira tela.",
    "Cálculo de quantidade antes do pedido.",
    "Pedido direto pelo WhatsApp, com a lista pronta.",
    "Área de entrega informada no próprio site.",
  ],
};

export const nutricao = {
  id: "nutricao",
  nicho: "Nutrição",
  rotuloCurto: "Nutrição",
  casa: negocio.nome,
  /**
   * A tela da demo nova (app/demos/nutricao; D20, item 8, 11.12.2026): uma miniatura do site no celular, com o texto da
   * própria demo (conteudo/demos/nutricao.ts), sem texto novo. Sem preço: o valor só na página Valores (CFN 599/2018,
   * art. 57, leitura cautelosa; registros/demos/nutricao/decisoes.md, D2).
   */
  tela: {
    /** A placa do cabeçalho: o nome e, embaixo, quem atende, com o registro no conselho (fictício, 00000). */
    credencial: cabecalho.identificacao,
    /** As três páginas, na linha embaixo da placa (a primeira, a página aberta). */
    paginas: paginas.map((p) => p.rotulo),
    /** O h1 da capa, na quebra desenhada, e a legenda da beterraba cortada. */
    titulo: inicio.capa.titulo,
    legenda: inicio.capa.legenda.vista,
    acao: acao.rotulo,
    /** As três refeições do plano de exemplo em repouso: a primeira opção de cada uma na janela (laranja, abóbora, couve). */
    refeicoes: inicio.plano.tambor.refeicoes.map((r) => ({
      id: r.id,
      titulo: r.titulo,
      opcoes: r.opcoes.map((o) => o.nome),
      desenho: r.opcoes[0].id,
      legenda: r.opcoes[0].legenda.vista,
    })),
    partes: partesDaLinha,
    /** A ressalva de toda orientação de exemplo (CFN 599/2018, art. 55, parágrafo único). */
    ressalva: inicio.plano.ressalva,
    /** O consultório: o título da página, o endereço e o formato (a linha do cabeçalho da demo na mesa). */
    local: {
      titulo: consultorio.titulo,
      endereco: negocio.rua,
      lugar: cabecalho.lugar,
    },
  },
  descricao:
    "Tela do site da Nutrição Icaraí no celular: o nome da nutricionista e o registro no conselho no topo, o título ao lado da beterraba cortada, o botão para agendar pelo WhatsApp, as trocas do café, do almoço e do jantar e o consultório em Icaraí, presencial ou por vídeo.",
  notas: [
    "Registro no conselho visível no topo.",
    "Pedido pelo WhatsApp, com a mensagem pronta.",
    "As trocas de cada refeição no lugar do depoimento.",
    "Endereço e modalidade de atendimento.",
  ],
};

type Marcador = { numero: number; x: number; y: number };

/** Marcadores da tela, em % da largura e da altura, na ordem das notas. */
function marcadoresDe(id: keyof typeof posicoes): Marcador[] {
  return Object.entries(posicoes[id] as Record<string, { x: number; y: number }>)
    .map(([numero, p]) => ({ numero: Number(numero), ...p }))
    .sort((a, b) => a.numero - b.numero);
}

export type Demonstrativo = {
  id: "deposito" | "nutricao";
  nicho: string;
  rotuloCurto: string;
  casa: string;
  imagem: string;
  descricao: string;
  notas: string[];
  marcadores: Marcador[];
};

export const demonstrativos: Demonstrativo[] = [deposito, nutricao].map((d) => ({
  id: d.id as Demonstrativo["id"],
  nicho: d.nicho,
  rotuloCurto: d.rotuloCurto,
  casa: d.casa,
  imagem: `/telas/${d.id}.webp`,
  descricao: d.descricao,
  notas: d.notas,
  marcadores: marcadoresDe(d.id as keyof typeof posicoes),
}));
