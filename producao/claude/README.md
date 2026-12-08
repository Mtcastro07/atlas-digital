# claude/

Os comandos do Claude Code da produção (`/nome`, com o argumento depois).

| Arquivo | Onde vale | O que faz |
|---|---|---|
| `novo-site.md` | No projeto vazio, onde se lê e segue (os comandos só se instalam com o site), e no repositório do Atlas (cópia em `.claude/commands/novo-site.md`: mude as duas) | Do pedido ao site: o protocolo de entrada (`../00-do-pedido-ao-site.md`), a ordem, o `novo-site.mjs` e a passagem para o roteiro |
| `commands/proxima-etapa.md` | Em cada site (o `novo-site` copia `commands/` para `.claude/commands/`) | O condutor: lê o "Estado" do `CLAUDE.md`, confere a porta da etapa anterior e executa a seguinte, com as sub-etapas N1 a N9 e as paradas do condutor |
| `commands/normas.md` | Idem | Etapa 3: a verificação normativa na fonte primária |
| `commands/direcao-de-arte.md` | Idem | Etapa 4, a principal (N1 a N5): a imersão, a estratégia, as referências premiadas, o conceito e as rotas, os style tiles, as telas-chave da mesa, o protótipo de movimento, a medida da atratividade e o caderno em PDF, aprovados pelo condutor antes de qualquer código |
| `commands/conteudo.md` | Idem | Etapa 5: o roteiro e os textos em `conteudo/`, a partir do rascunho da direção e das telas aprovadas, cada fato com origem |
| `commands/construir.md` | Idem | Etapa 6: a mesa pelas telas aprovadas (N6), o celular desenhado e aprovado antes do código (N7) e o polimento (N8); as funcionalidades, os módulos (com o `nodemailer` e o `mysql2`, aprovados), as fotos e o movimento |
| `commands/verificar.md` | Idem | Etapa 7 (N9): os testes, o `pronto`, a régua, a escala, a cor e a imagem, a anti-IA, a nota do júri, a revisão de sentido e o relatório de QA |
| `commands/rodada.md` | Idem | Etapa 9: o pedido do cliente, classificado, registrado, orçado ou feito |
| `commands/conformidade.md` | Idem | Etapa 10: a porta de publicação, item por item, com a prova |
| `commands/publicar.md` | Idem | Etapas 8 e 11: o rascunho ou o site, cada implementação pela regra permanente (`esteira/18`, seção 6.4), **a virada do domínio só com pedido explícito**, e a conferência no ar |
| `commands/manutencao.md` | Idem | Etapa 13: a mudança de texto, preço, horário ou foto, com a régua antes de ir ao ar |
| `commands/estudo-de-referencias.md` | Idem | O estudo de referências sobre uma pergunta (desde 15.11.2026): as fontes, o mesmo instrumento (`estudar-referencia.mjs`), os recortes com a fonte, as pranchas (`montar-pranchas.mjs`) e as propostas ao condutor, sem cópia; na N3 e em qualquer etapa depois |
| `commands/aprendizado.md` | Idem | Etapa 14 (desde 10.11.2026): o aprendizado do kit, com o fecho depois da publicação e a medida aos 30 dias; cada proposta ao condutor |
| `.claude/commands/levar-ao-kit.md`, no repositório do Atlas | **Só no repositório do Atlas** (não está em `commands/`: não vai aos sites) | Leva ao kit a mudança aceita pelo condutor (desde 15.11.2026): o patch do que está sem commit, a mudança na fonte e a propagação, os caminhos (`conferir-caminhos.mjs`), a seção da rastreabilidade, o "Atualizado em" e a prova pelo `novo-site` |
| `skills/` | Em cada site (o `novo-site` copia para `.claude/skills/`) | As quatro habilidades de Emil Kowalski da produção (animation-performance, break-ui, review-animations, prototype), cópia fixa com a licença e a nota de precedência do kit (`ferramental.md`, seção 2.1) |
| `prompt-modelo.md` | Em cada projeto novo de cliente | O prompt de abertura, para colar no Claude Code com o formulário de briefing preenchido; o estudo que o fundamenta está em `estudo-de-prompts.md` |
| `ferramental.md` | Em cada máquina e em cada projeto | Os plugins, o servidor MCP, os conectores e as habilidades da produção, com os comandos de instalação; a lista de instalação, que o Claude Code instala; o que fica de fora, e por quê (o Ponytail, desligado na produção); o que avaliar depois (08.10.2026; revisto em 08.11.2026) |

**Regra dos comandos.** Cada comando aponta para o roteiro (`../01-roteiro-da-sessao.md`) e para a esteira; não repete regra que mora lá. Se uma regra mudar, ela muda no documento, e o comando continua certo.
