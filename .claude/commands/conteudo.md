---
description: Etapa 5 — o roteiro de conteúdo e os textos em conteudo/, cada fato com origem no briefing
---

Etapa 5 (`producao/esteira/10-texto-e-conteudo.md`; `producao/01-roteiro-da-sessao.md`, etapa 5), depois do caderno da direção aprovado.

1. Preencha `conteudo/ROTEIRO.md` a partir do rascunho da N2 (a estratégia e a narrativa, `producao/esteira/04-direcao-de-arte.md`, passo 1.1) e do texto que as telas-chave aprovadas mostram (`material/direcao/`): as páginas do plano, com o limite de páginas do `CLAUDE.md`; o objetivo de cada uma; e cada fato com a sua origem no `briefing.md`. O texto das telas aprovadas é o ponto de partida: a mudança de texto que mude a composição (um título que dobra de linhas, um bloco que some) volta ao condutor antes de ficar.
2. Reescreva `conteudo/negocio.ts`, `conteudo/contato.ts`, `conteudo/site.ts` e `conteudo/legal.ts` a partir do roteiro:
   - **A voz:** a da folha de voz aprovada no caderno (`identidade.md`, seção 1.2), e não o registro impessoal da casa: o tom, os eixos, as frases do cliente e o que nunca se diz; específica, sem superlativo sem prova, em linguagem clara para o público dele, com a LGPD e o CDC (`producao/esteira/10-texto-e-conteudo.md`, seção 1.2; REVISTO em 08.11.2026, pelo condutor).
   - **Vocabulário:** as palavras do dono onde servirem.
   - **Vedações:** as da etapa 3, aplicadas.
   - **Preço:** numa fonte só.
   - **Metadados:** por página (título "Página · Marca"; no início, "Marca · o que faz, onde").
   - **Marca de fábrica:** apague a marca `[EXEMPLO]` de cada arquivo que reescrever.
3. No `conteudo/legal.ts`:
   - os blocos do aviso de privacidade que valem para o site, com os de formulário e Agenda se houver módulo (`producao/modulos/README.md`);
   - a declaração de acessibilidade só com o que foi medido.
4. Rode `npm run pronto` e mostre ao usuário as falhas que ainda dependem do briefing.

**Porta:** nenhum fato sem origem no briefing; nenhum depoimento, número ou selo inventado.
