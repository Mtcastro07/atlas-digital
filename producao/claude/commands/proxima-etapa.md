---
description: Descobre a etapa em que o site está (o "Estado" do CLAUDE.md) e executa a seguinte, com a porta dela
argument-hint: "[etapa, se quiser forçar uma: normas | direcao-de-arte | conteudo | construir | verificar | conformidade | publicar | rodada | manutencao | aprendizado]"
---

Você está no repositório de um site do Atlas Digital, criado por `producao/ferramentas/novo-site.mjs`.

1. Leia, nesta ordem: `CLAUDE.md`, `ordem.json`, a seção "Estado" do `CLAUDE.md` e `producao/01-roteiro-da-sessao.md`.
2. Determine a etapa seguinte pelo "Estado" (ou use `$ARGUMENTS`, se vier). A ordem é a do roteiro, seção 2:
   - normas (etapa 3);
   - direção de arte (4), a etapa principal, nas sub-etapas N1 (a imersão), N2 (a estratégia e a narrativa), N3 (a direção de arte: as referências, o conceito, as rotas e os style tiles), N4 (as telas-chave da mesa) e N5 (o protótipo de movimento e o de risco), até a aprovação do caderno;
   - conteúdo (5);
   - construção (6), nas sub-etapas N6 (a mesa, pelas telas aprovadas), N7 (o celular: as telas desenhadas e aprovadas antes do código, depois a construção) e N8 (o polimento);
   - verificação (7), a N9 (a avaliação, com a nota do júri);
   - rascunho (8);
   - rodadas (9);
   - conformidade (10);
   - publicação (11);
   - manutenção (13);
   - aprendizado do kit (14, desde 10.11.2026): o fecho logo depois da porta da 11, e a medida aos 30 dias no ar (`.claude/commands/aprendizado.md`).

   Dentro da etapa 4 e da 6, a sub-etapa seguinte é a do "Estado": retome dela, sem refazer o que o condutor já aprovou.

   **A ordem no tempo é a do calendário do cliente** (desde 15.11.2026; roteiro, seção 3; as datas no `CLAUDE.md`): no D+1, o dia inteiro do MVP: a direção curta (N1 a N4 curtas, com o caderno curto aprovado), o conteúdo e o MVP (8), publicado no fim da tarde e apresentado ao cliente no fim do dia; até D+5, a direção completa (N4 e N5) e a mesa (N6), para a primeira checagem (9); até D+10, a primeira rodada, o celular (N7), o polimento (N8) e a verificação (7), para a segunda checagem (9); até D+15, a segunda rodada, a conformidade (10) e a publicação (11). Diga no relatório qual marco vem a seguir, a data dele e se ele está em risco.
3. **Antes de começar a etapa, confira a porta da anterior** (roteiro, seção 2, "Porta"). Se ela não passou, pare e diga o que falta.
   - **Logo depois do `novo-site`:** a porta da etapa 2 é `npm ci`, `npm test`, `npm run build` e a régua rodando, com o site servido em segundo plano. No cliente, a régua reprova a conformidade até o rodapé ser preenchido, na etapa 5: é o esperado.
   - **Antes da etapa 5 e da 6:** o caderno da direção aprovado (o curto, para o MVP; o completo, para a mesa da primeira checagem), com a data e o nome no `identidade.md` (`producao/esteira/04-direcao-de-arte.md`, passo 6.4). Sem ele, nenhuma linha de código do site (`producao/esteira/00-principios.md`, seção 7.1).
4. Execute a etapa seguindo o roteiro e o comando dela (`.claude/commands/<etapa>.md`).
5. Ao terminar a etapa, ou ao parar numa parada do condutor:
   - acrescente uma linha ao "Estado" do `CLAUDE.md` (data, etapa e sub-etapa, resultado, medida; na parada, a pergunta ao condutor, enviada no PDF de decisões (`producao/esteira/12-inspiracao-e-referencias.md`, seção 6.4), nunca como pergunta no chat);
   - registre em `decisoes.md` toda decisão não óbvia;
   - entregue o relatório da etapa no formato do roteiro, seção 5.

**Pare e pergunte ao usuário** quando a etapa exigir (a decisão do condutor vai no PDF de decisões (`producao/esteira/12-inspiracao-e-referencias.md`, seção 6.4), nunca como pergunta no chat):
- um dado que o `briefing.md` não tem (campo ●);
- uma parada do condutor (Matheus Castro Oliveira de Luna Garcia, ou outro sócio de desenvolvimento): na N1, se o material basta; na N2, a história e a estrutura; na N3, a escolha da rota; no fim da etapa 4, a aprovação do caderno; na N7, as telas do celular; e as portas da mesa e do celular. O condutor pode juntar paradas, por escrito;
- uma dependência fora da lista aprovada (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0), ou um programa fora da lista de instalação, ou que peça conta, compra ou senha (`producao/claude/ferramental.md`, seção 1.1);
- um commit, um push ou uma publicação fora da regra de `producao/esteira/18-publicacao-e-manutencao.md`, seção 6.4 (a virada do domínio, o espelho privado, o `--force-with-lease` e serviços de terceiros pedem pedido explícito).
