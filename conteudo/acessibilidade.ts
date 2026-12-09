// A declaração de acessibilidade do site do Atlas (14.11.2026), do modelo do kit
// (producao/esteira/modelos/declaracao-de-acessibilidade.md; 17-conformidade-e-normas.md, seção 3.3). Registro
// impessoal: a agência nunca é sujeito. Só o que o código do site faz e o que a régua mediu (ferramentas/regua/,
// 14.11.2026: 0 falha nas oito páginas; revista na decisão 49, 27.11.2026); o que não foi percorrido vai em "Limitações conhecidas".
// Revista em 08.12.2026 (decisão 114), pelo que se mediu nas nove páginas, na mesa e no celular: o que se move sozinho
// (o globo da capa parado desde a decisão 84; a tela do celular dos Destaques, que faltava), a pausa parando tudo, a viagem
// parada no balcão com a pausa e com menos movimento, nada se movendo sem script; a régua nas nove páginas. E na decisão
// 116: o globo da capa volta a se mover sozinho, numa volta só, de ~26 s, quando a página abre; a pausa o para.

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
        "O botão de pausa, no cabeçalho, para tudo o que se move sozinho. Na página inicial, o globo da capa dá uma volta quando a página abre, e a tela do celular dos Destaques desce pela página de exemplo. No relevo do fim, uma luz passa sobre a água. Em O Atlas, é o globo.",
        "A viagem do globo ao balcão, na página inicial, só anda com a rolagem. Com a pausa ou com menos movimento, ela para no balcão, e a capa sobe sobre ele.",
        "Com a pausa, a rolagem volta a ser a nativa do navegador.",
        "Fora da tela, o que se move sozinho fica parado.",
        "O botão Reduzir movimento, no rodapé, leva toda animação e transição ao estado final e desliga a rolagem suave. Vale só para a visita: nada é gravado no aparelho.",
        "Com a preferência por menos movimento ligada no sistema, o site já abre assim, com a rolagem nativa do navegador, e os dois botões não aparecem. No lugar da viagem, a capa e, logo abaixo, o balcão parado, numa imagem.",
        "Sem JavaScript, o conteúdo aparece inteiro, e o movimento contínuo fica parado.",
      ],
    },
    {
      titulo: "O que foi verificado",
      paragrafos: ["Em 08.12.2026, uma régua automática percorreu as nove páginas, de 320 a 1440 px de largura, sem nenhuma falha."],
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
  revisao: "Texto revisto em 08.12.2026.",
} as const;
