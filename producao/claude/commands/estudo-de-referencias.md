---
description: O estudo de referências sobre uma pergunta da direção ou do condutor — as fontes, o mesmo instrumento, os recortes com a fonte, as pranchas e as propostas, sem cópia
argument-hint: "<a pergunta ou o tema do estudo>"
---

O estudo de referências (`producao/esteira/12-inspiracao-e-referencias.md`, seções 6 e 7; `producao/esteira/22-repertorio.md`, seção 9). O tema: $ARGUMENTS

Vale em dois momentos, e é também o caminho de "mostrar antes de assumir" (`producao/esteira/12-inspiracao-e-referencias.md`, seção 6.3), antes de qualquer página, cena ou funcionalidade nova: na direção de arte (N3, o quadro de referências da seção 6.1 da `12`) e em qualquer etapa depois, quando o condutor pede o estudo de um assunto (um tipo de site, um componente, um momento, uma interação). O sandbox fica desligado para o Chrome e a rede.

1. **A pergunta.** Escreva numa frase o que o estudo responde e para que parte do site (a cena, a página, o componente), e o que já está decidido e não se reabre (`identidade.md`, `decisoes.md`). Sem pergunta clara, pergunte ao condutor antes de abrir qualquer site.
2. **As fontes** (`12`, seção 6.1, "De onde"; `22`, seção 9, a ordem de uso):
   - o Awwwards primeiro, com as notas do júri; depois as plataformas da ordem de uso, pelo que se estuda (o site inteiro, o componente, o fluxo);
   - de quatro a dez referências por estudo; ao menos uma de fora do ramo, quando a pergunta é de linguagem;
   - só páginas públicas: sem conta, sem login, sem formulário enviado. O que pede conta ou plano pago fica de fora, com o motivo;
   - nenhum pedido leva o nome, o lugar ou a foto do cliente; as fotos do cliente nunca vão a ferramenta de terceiro (a busca por imagem incluída).
3. **O instrumento** (`12`, seção 6, item 2):
   - cada site, pela ferramenta do kit: `node producao/ferramentas/estudar-referencia.mjs <endereço> --slug=<nome> [--premio=<página do prêmio>]`. Ela para no `robots.txt` e no desafio de robô: aceite a parada, sem disfarce, sem proxy e sem nova tentativa;
   - o momento que a ficha não pega (o rodapé, um estado, uma interação): a captura à mão, do mesmo jeito em todas as referências (1440 × 900 e 390 × 844, densidade 2); o vídeo em MP4 (H.264). O aviso de cookies e a barra fixa podem sair da captura; nada se aceita nem se envia.
4. **A pasta do estudo:** `material/referencias/estudo-<tema>-<aaaa-mm-dd>/`, fora do git (obra de terceiros):
   - `recortes/<fonte>--<o-que-mostra>.jpg`: um recorte por ideia;
   - `fontes.md`: a tabela das fontes (o nome, o endereço, a data, os recortes e, quando há, a nota do júri) e a lista das visitadas e não usadas, com o motivo;
   - `pranchas.json` e as pranchas, uma por tema, com a fonte embaixo de cada recorte, e o PDF de todas: `node producao/ferramentas/montar-pranchas.mjs material/referencias/estudo-<tema>-<aaaa-mm-dd>`. A ferramenta reprova o recorte sem linha no `fontes.md`.
5. **A leitura de cada referência** (`12`, seção 6, itens 3 a 6):
   - o invisível: o `h1`, o `lang`, o que a animação faz ao texto;
   - a norma: o país, e o que aqui seria infração (a do nicho, `producao/esteira/nichos/<nicho>.md`);
   - a forma que se aproveita e o conteúdo que nunca (o texto, a promessa, o depoimento, o preço);
   - a frase do que ela faz bem e por que serviria, ou não, a este cliente.
6. **As propostas** (`12`, seções 6.2 e 7), cada uma com:
   - a referência de onde vem;
   - a tradução para a marca: a decisão própria, sem a expressão da referência;
   - a parte do site, o que se mantém e o risco (a norma, o desempenho, a acessibilidade, a repetição dentro do site).

   Nenhum site se copia, nem outro site do Atlas (`npm run unicidade`). Diga também o que não se toma, e por quê.
7. **Pare e pergunte** (`12`, seções 6.3 e 6.4: o quadro vai no PDF de decisões, nunca como pergunta no chat): mostre o quadro (cada referência com o que inspira e o que se pode fazer igual), as propostas e a recomendação, e o condutor escolhe o que pode e o que não pode ser levado à criação. Nada se aplica no estudo. O que ele aceitar segue pelo comando da etapa em curso: na direção, as telas antes do código; na construção, o desvio ou a melhoria emergente do `/construir`.
8. **O registro:**
   - na direção, as referências escolhidas vão ao quadro do `identidade.md` (a ficha da seção 6.1 da `12`); depois dela, a decisão vai ao `decisoes.md`, com a pasta do estudo;
   - uma linha no "Estado";
   - o atrito com o kit, uma linha em `registros/aprendizado-do-kit.md`.

**Porta:** cada recorte com a fonte; cada referência com a norma e a frase; nenhuma proposta aplicada sem a resposta do condutor.
