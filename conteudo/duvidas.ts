// Perguntas frequentes. Em terceira pessoa, nunca na voz do cliente.
// Alimentam a seção Dúvidas e os dados estruturados FAQPage.

import { prazos } from "@/conteudo/prazos";

export type Duvida = { pergunta: string; resposta: string };

export const duvidas: Duvida[] = [
  {
    pergunta: `O que significa “em ${prazos.horas}h”?`,
    resposta:
      prazos.explicacao,
  },
  {
    pergunta: "O que a mensalidade compreende?",
    resposta:
      "Hospedagem, domínio, certificado de segurança, cópias de segurança e alterações de texto, preço ou horário. Páginas novas e funcionalidades novas são orçadas em separado.",
  },
  {
    pergunta: "O que acontece com o site se o contrato terminar?",
    resposta:
      "As condições do encerramento — a titularidade do domínio, a entrega dos arquivos e o prazo para a retirada do ar — constam do contrato, por escrito, antes do início do trabalho, e não no encerramento.",
  },
  {
    pergunta: "O perfil no Instagram substitui o site?",
    resposta:
      "O perfil depende de uma plataforma que altera regra e alcance sem aviso. O site aparece na busca por bairro, carrega em segundos e não concorre com anúncio de terceiros.",
  },
  {
    pergunta: "Quem redige os textos?",
    resposta:
      "A redação está incluída e parte do briefing, sem depoimento, número ou promessa inventados: o que falta é pedido ao cliente, nunca suposto. O cliente revisa e aprova antes da publicação.",
  },
  {
    pergunta: "O site funciona bem no celular?",
    resposta:
      // A resposta de 03.11 (2029e99), depois da correção do kit de 02.11 (decisoes.md: "em dois passes: primeiro a mesa")
      "Sim. Cada página é montada também para a tela do celular, sem ser a tela grande encolhida, e passa pelos mesmos testes.",
  },
  {
    pergunta: "Como o pagamento é feito?",
    resposta:
      "O valor de criação é dividido em duas parcelas: metade no briefing, metade na publicação. No cartão, o parcelamento vai até 12 vezes, com os encargos da operadora por conta de quem contrata. A mensalidade começa no mês seguinte à publicação, sem permanência mínima. Nos cinco primeiros contratos, fica isenta por até seis meses; depois disso, é ela que mantém o site no ar.",
  },
  {
    pergunta: "Vale trocar um site que já existe?",
    // Até 01.12.2026, "A avaliação é gratuita e leva cerca de um dia útil": sem fonte nos documentos da sociedade, saiu
    // (decisão 65; CDC, art. 37). Fica a análise, sem compromisso.
    resposta:
      "Depende do estado atual: o endereço é analisado em velocidade de carregamento, apresentação no celular e posição na busca local. O resultado é apresentado sem compromisso, mesmo quando a conclusão é que não vale trocar.",
  },
  {
    pergunta: "Como a qualidade do site é verificada?",
    resposta:
      "Antes da entrega, cada site passa por uma régua de dez blocos: catorze larguras de tela, de 320 a 1920 px, sem rolagem lateral; alvos de toque de no mínimo 44 px; contraste medido no que o navegador exibe; navegação completa pelo teclado; funcionamento sem JavaScript e com o movimento reduzido. A acessibilidade é exigência da Lei 13.146/2015, art. 63.",
  },
  {
    pergunta: "O site coleta dados de quem o visita?",
    resposta:
      "O site é construído sem cookie e sem rastreador de terceiros, com as fontes servidas do próprio endereço: nada é gravado no aparelho de quem visita, e não há banner de consentimento a aceitar. Quando um módulo trata dados pessoais, como a agenda, o tratamento é descrito na política de privacidade, publicada antes de o site ir ao ar.",
  },
  // As duas de 19.11.2026 (a D2 do contrato da construção; N2, l. 106–107; identidade.md, ressalva 7): o que fica fora
  // do serviço e o horário do atendimento, na redação da T6.
  {
    pergunta: "O que o Atlas não faz?",
    resposta: "Loja virtual, aplicativo, tráfego pago e gestão de redes sociais. O Atlas faz o site do negócio local.",
  },
  {
    pergunta: "Quando atendem?",
    resposta: "Segunda a sexta, das 9h às 18h. Resposta no mesmo dia útil.",
  },
];
