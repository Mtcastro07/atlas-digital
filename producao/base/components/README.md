# components/

Componentes de servidor por padrão. O que tem estado mora em `ilhas/` (`"use client"`), recebe só o que usa e nunca importa o texto do site inteiro.

| Arquivo | O que faz |
|---|---|
| `cabecalho.tsx` | A marca (com o registro do conselho, quando há), as páginas e a ação na mesa; no layout, fora da caixa da entrada, fica parado na troca de página |
| `rodape.tsx` | O índice (`#indice`, a reserva do menu sem script), o contato, o horário e o bloco de conformidade |
| `acao-whatsapp.tsx` | A ação principal, com "abre em nova aba" para leitor de tela; variante `discreta` |
| `endereco.tsx`, `vinculo-do-mapa.tsx` | O endereço em linhas; "Ver no mapa", como navegação |
| `horario.tsx` | O horário dia a dia numa lista de definição, e os fechamentos |
| `texto-legal.tsx` | A página de texto legal, desenhada de `conteudo/legal.ts` |
| `simbolos.tsx` | Os ícones em SVG próprio: o glifo do WhatsApp (Simple Icons, CC0), o símbolo de acessibilidade (forma A CONFIRMAR com advogado), menu e fechar |
| `ilhas/navegacao.tsx` | As páginas no cabeçalho, com a aberta marcada (`aria-current`), e o menu do celular |
| `ilhas/menu-celular.tsx` | O menu de tela cheia em `<dialog>` nativo (foco preso, Esc, foco devolvido); sem script, o gatilho leva ao índice do rodapé |
| `ilhas/revelacao.tsx` | Marca `data-visivel` nos `[data-revela]` que entram na tela, uma vez |
| `ilhas/entrada-da-pagina.tsx` | A caixa da página nova: a entrada por CSS, só na ida (nunca na carga, no voltar ou com âncora). **Nada com `position: fixed` dentro dela:** o que fica preso à tela mora no layout ou num portal para o `<body>` |
| `ilhas/ao-topo.tsx` | A posição de chegada (desde 10.11.2026): a ida e a recarga abrem no topo; o voltar e o avançar voltam onde a pessoa estava (o y de cada caminho só na memória da página); com âncora, vale a âncora. `restaurar={false}` no site com as seções poupadas, que abre no topo também no voltar (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 3.7, regra 9) |
| `ilhas/controle-do-movimento.tsx` | A ilha de pausa do ambiente e, com `comReduzir`, o "Reduzir movimento" da visita, com `prefereMenosMovimento` e `aoMudarOMovimento` para o script das técnicas. Na base desde 10.11.2026 (vinha de `producao/gestos/`), porque toda peça de `producao/tecnicas/` a pede; não vai ao cabeçalho enquanto nada se move sozinho por mais de 5 s (`producao/esteira/09-movimento.md`, seção 14) |
| `ilhas/chave-do-som.tsx` | O botão "Ligar o som", desligado por padrão, com o volume à vista quando ligado; o contexto de áudio só nasce no clique (`lib/som.ts`; desde 10.11.2026). Não vai à página enquanto a direção não pede o som (`producao/esteira/09-movimento.md`, seção 15.8) |

**Regra de display.** Duas classes que mexem na mesma propriedade, na mesma variante, disputam: o Tailwind decide pela ordem do CSS, não pela do atributo. Em 08.10, o `hidden lg:inline-flex` passado à ação, que já tinha `inline-flex`, mostrou a ação no celular e a régua acusou a rolagem lateral a 320 px. O display fica num invólucro (`<div className="hidden lg:block">`).
