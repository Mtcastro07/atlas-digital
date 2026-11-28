// A declaração de acessibilidade do site do Atlas (14.11.2026), do modelo do kit
// (producao/esteira/modelos/declaracao-de-acessibilidade.md; 17-conformidade-e-normas.md, seção 3.3). Registro
// impessoal: a agência nunca é sujeito. Só o que o código do site faz e o que a régua mediu (ferramentas/regua/,
// 14.11.2026: 0 falha nas oito páginas; revista na decisão 49, 27.11.2026); o que não foi percorrido vai em "Limitações conhecidas".

import { contato } from "@/conteudo/contato";

export const acessibilidade = {
  titulo: ["Acessibilidade"],
  lide: "Este site se destina a qualquer pessoa, inclusive a quem usa leitor de tela, navega só pelo teclado, amplia o texto ou prefere menos movimento.",
  blocos: [
    {
      titulo: "O padrão seguido",
      paragrafos: [
        "A meta são as Diretrizes de Acessibilidade para Conteúdo Web (WCAG) 2.2, no nível AA, como pede a Lei Brasileira de Inclusão (Lei 13.146/2015, art. 63).",
      ],
    },
    {
      titulo: "O movimento",
      itens: [
        "O botão de pausa, no cabeçalho, para tudo o que se move sozinho. Na página inicial, são o giro do globo da capa, a viagem do globo ao balcão, a carta e o ponto que a seguem e o relevo do fim. Em O Atlas, é o globo. Com a pausa ou com menos movimento, a viagem dá lugar ao balcão parado, numa imagem, e a capa sobe sobre ele.",
        "Com a pausa, a rolagem volta a ser a nativa do navegador.",
        "Fora da tela, o que se move sozinho fica parado.",
        "O botão Reduzir movimento, no rodapé, leva toda animação e transição ao estado final e desliga a rolagem suave. Vale só para a visita: nada é gravado no aparelho.",
        "Com a preferência por menos movimento ligada no sistema, o site já abre assim, com a rolagem nativa do navegador, e os dois botões não aparecem.",
        "Sem JavaScript, o conteúdo aparece inteiro, e o movimento contínuo fica parado.",
      ],
    },
    {
      titulo: "O que foi verificado",
      paragrafos: ["Em 27.11.2026, uma régua automática percorreu as oito páginas, de 320 a 1440 px de largura, sem nenhuma falha."],
      itens: [
        "Contraste do texto: 4,5:1, ou 3:1 no texto grande, medido nos pixels desenhados.",
        "Alvos de toque com 44 × 44 px, no mínimo.",
        "Percurso pelo teclado, com o foco sempre à vista.",
        "Nenhuma rolagem lateral, e o conteúdo estável durante a carga.",
        "Nenhum cookie, nenhum armazenamento no aparelho e nenhum pedido a terceiros.",
      ],
    },
    {
      titulo: "Limitações conhecidas",
      itens: [
        "O modo de cores forçadas do Windows ainda não foi percorrido página a página.",
        "Os leitores de tela foram conferidos pela estrutura da página, ainda sem um teste com pessoas que os usam.",
        "Os sites de demonstração, abertos pelo simulador, têm a verificação deles.",
      ],
    },
    {
      titulo: "Encontrou uma barreira?",
      paragrafos: [`Pelo WhatsApp ${contato.telefone} ou pelo e-mail ${contato.email}, com a página e o que aconteceu.`],
    },
  ],
  revisao: "Texto revisto em 27.11.2026.",
} as const;
