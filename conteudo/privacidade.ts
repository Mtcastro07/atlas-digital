// A página de privacidade do site do Atlas (01.12.2026; decisão 63, item 4, aprovada pelos dois sócios; os prazos de
// guarda pela recomendação, decisão 65). Escrita para o que o site faz, conferido em 30.11.2026: nenhum cookie,
// localStorage ou sessionStorage, nenhum pedido a outro domínio, as fontes no próprio endereço (a régua). Registro
// impessoal: a agência nunca é sujeito. Sem dado pessoal dos sócios (decisão 62, item 16). O texto passa por Gabriel
// Ribeiro Ota Yida, responsável pela proteção de dados, antes da publicação.

import { contato } from "@/conteudo/contato";

export const privacidade = {
  titulo: ["Privacidade"],
  lide: "Os dados pessoais que este site trata, por quê e por quanto tempo, e como pedir acesso a eles ou a exclusão deles (Lei 13.709/2018, a LGPD).",
  blocos: [
    {
      titulo: "Quem responde",
      paragrafos: [`Atlas Digital, de Niterói (RJ). Para qualquer assunto de dados pessoais: ${contato.email}.`],
    },
    {
      titulo: "O que o site não faz",
      itens: [
        "Nenhum cookie e nada gravado no aparelho de quem visita; por isso não há banner de consentimento.",
        "Nenhum rastreador, pixel de anúncio ou ferramenta de análise de terceiros.",
        "Nada carregado de outro endereço: as fontes, as imagens e os scripts vêm do próprio site.",
        "Nenhum formulário que envie dados a um servidor.",
      ],
    },
    {
      titulo: "O registro do servidor",
      paragrafos: [
        "Como em todo site, o servidor da hospedagem (Hostinger) registra cada acesso: o endereço IP, a data e a hora, a página pedida e o navegador. O registro serve para manter o site no ar e seguro e para contar as visitas no total, sem identificar ninguém. Base legal: o legítimo interesse (art. 7º, IX).",
        "Guarda: o prazo da hospedagem. Esses registros não são copiados nem cruzados com outros dados.",
      ],
    },
    {
      titulo: "O orçamento pelo WhatsApp",
      paragrafos: [
        "O montador da página Orçamento compõe a mensagem no próprio aparelho, com o plano e os módulos escolhidos. Nada sai do aparelho até a mensagem ser enviada pelo WhatsApp. Enviada, ela chega ao Atlas Digital com o nome e o número de quem escreveu, usados só para responder ao pedido e, se houver contrato, para cumpri-lo. Base legal: os procedimentos preliminares a um contrato, a pedido de quem escreve (art. 7º, V).",
        "Guarda: sem contrato, a conversa é apagada em até seis meses. Com contrato, fica pelo tempo dele e por mais cinco anos: o prazo para reclamações (Código de Defesa do Consumidor, art. 27) e para a guarda de documentos fiscais.",
        "O contato por telefone ou por e-mail segue as mesmas regras.",
      ],
    },
    {
      titulo: "Com quem os dados ficam",
      itens: [
        "Hostinger, a hospedagem do site, que guarda o registro do servidor.",
        "WhatsApp (Meta), quando a mensagem é enviada: o aplicativo segue a política própria dele.",
        "Nenhum dado é vendido nem cedido para publicidade.",
      ],
    },
    {
      titulo: "Os direitos de quem é titular",
      paragrafos: [
        `Pelo e-mail ${contato.email}, qualquer pessoa pode pedir a confirmação de que há dados dela, o acesso a eles, a correção e a exclusão. Também pode saber com quem foram compartilhados (art. 18). A resposta vem em até 15 dias. Cabe ainda reclamação à Autoridade Nacional de Proteção de Dados (ANPD).`,
      ],
    },
    {
      titulo: "Mudanças",
      paragrafos: ["Se o site passar a tratar outro dado, esta página muda antes, com a data nova no pé."],
    },
    // A frase de isenção que a licença do Copernicus DEM pede numa nota legal (art. 6, c), traduzida, como ela permite;
    // a nota da fonte fica no rodapé (conteudo/site.ts, rodape.atribuicao). A opção B da decisão 112 (08.12.2026).
    {
      titulo: "Créditos",
      paragrafos: [
        "O relevo do início e da página de erro é produzido com o Copernicus WorldDEM-30, com a nota no rodapé. As organizações responsáveis pelo programa Copernicus, por lei ou por delegação, não respondem por nenhum uso do Copernicus WorldDEM-30.",
      ],
    },
  ],
  revisao: "Texto de 08.12.2026.",
} as const;
