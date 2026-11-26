---
description: Etapa 6 — constrói o site pelas telas-chave aprovadas: a mesa (N6), o celular desenhado e aprovado antes do código (N7) e o polimento (N8)
---

Etapa 6 (`producao/04-construcao.md`; `producao/01-roteiro-da-sessao.md`, etapa 6, sub-etapas N6 a N8). **Só com o caderno da direção aprovado** (`producao/esteira/04-direcao-de-arte.md`, passo 6.4): o contrato é a tela aprovada, e não o texto do `identidade.md` (`producao/03-da-identidade-ao-codigo.md`, seção 1, item 8). O que se afastar dela segue uma de duas vias (desde 10.11.2026, P7): o desvio, que muda um invariante da direção (o conceito, a cor, o tom, a foto, o texto, a escala, o mapa de valor, a peça-assinatura, a lista "Decidido") ou não alcança a tela, vai ao condutor antes de ficar; a melhoria emergente (a interação, a composição a 1920 px, o ritmo da rolagem, o detalhe de um estado) entra pela comparação às cegas, dois de três nas duas ordens, e o condutor a confirma ou desfaz em lote na porta da mesa (`producao/01-roteiro-da-sessao.md`, etapa 6, N6, itens 6 e 8). O que a tela aprovada não desenha (uma página, uma cena, uma funcionalidade) não se assume sozinho: as referências e as opções vão ao condutor antes do código (desde 21.11.2026; `producao/esteira/12-inspiracao-e-referencias.md`, seção 6.3).

1. As páginas:
   - as do `conteudo/ROTEIRO.md`, a partir das telas-chave aprovadas (`material/direcao/`), com os mesmos `data-ancora` e o mesmo `app/identidade.css` das telas; as cenas que não têm tela própria seguem o sistema do caderno (a grade, a escala, a cor, a imagem, o movimento);
   - das páginas de fábrica (`app/page.tsx`, `app/servicos/`, `app/onde/`), só as funções: o andaime não dá composição (`producao/04-construcao.md`);
   - as novas, pela receita "página nova" de `producao/04-construcao.md`;
   - o `h1` sem classe de tamanho: o tamanho vem da folha global e é o mesmo em todas as páginas (`producao/esteira/05-tipografia.md`, seção 6.0);
   - apague a marca `[EXEMPLO]` das páginas reescritas.
2. As funcionalidades do plano (`producao/esteira/14-funcionalidades/`).
   - **Com formulário ou Agenda:**
     - a receita de `producao/modulos/README.md`;
     - as dependências dos módulos (`nodemailer` 10.3.1 e `mysql2` 3.24.5) entram no passo 1 da instalação, sem novo pedido: foram aprovadas pelo usuário em 08.10.2026 (`producao/modulos/README.md`, seção 3);
     - até o contrato de operador, que depende do CNPJ do Atlas, a coleta fica desligada (`producao/00-do-pedido-ao-site.md`, seção 4).
   - **Os gestos da direção:** os do roteiro de movimento do `identidade.md`, em todo plano, de `producao/gestos/` ou do catálogo; os de utilidade (copiar, espera), com a funcionalidade que os pede; a pausa, em todo plano, com as passivas; o `LICENCA-spell-ui.txt` junto.
   - **As peças de terceiros** escolhidas na direção vêm de `producao/componentes/`, pelos passos da seção 2 do README:
     - a licença relida no dia, no commit copiado;
     - a origem conferida;
     - a adaptação ao mundo da marca e aos freios;
     - o `LICENCA-<origem>.txt` ao lado do código e a linha de origem no alto de cada arquivo;
     - o registro no `decisoes.md`.

     Os pacotes da lista aprovada entram sem novo pedido, com a razão no `decisoes.md`; pacote fora dela pede autorização antes de instalar (`producao/esteira/13-tecnologia-e-estrutura.md`, seções 9 e 10.0).
   - **A funcionalidade do ofício e a peça-assinatura:** a especificação em `producao/esteira/14-funcionalidades/` e, para estudo, o código dos sites de `producao/referencias/README.md` (o 3D, a cena de rolagem, o estado da loja, a calculadora, o talão).
3. As fotos, já escolhidas e recortadas na direção (etapa 4):
   - `node ferramentas/preparar-fotos.mjs`, nas medidas em que as telas-chave as mostram (nunca a foto crua), com o `alt` em `conteudo/`;
   - a ampliação efetiva conferida: `node producao/qualidade/regua/conferir-imagem.mjs`, com o site servido;
   - **a foto do cliente quase não se altera** (`producao/esteira/08-imagem-e-fotografia.md`, seção 5.1): o recorte, a exposição e o equilíbrio de cor dentro do natural; nenhum filtro nem véu sobre rosto; nenhuma ampliação por IA; nada apagado nem acrescentado.

   Falta foto: peça os originais ou a sessão; até lá, o repertório de banco que não se passe pelo cliente, com a licença registrada em `registros/licencas-de-imagem.md`, ou os substitutos sem foto (`producao/esteira/08-imagem-e-fotografia.md`, seções 2.2 e 4). Nunca o banco como prova do cliente (o lugar, a equipe, o paciente, o trabalho, o resultado), nem imagem de IA fora da exceção marcada (seção 2.1).
4. O logotipo e o mapa do bairro: `producao/04-construcao.md`, seção 5 (`node ferramentas/gerar-mapa.mjs`).
5. O movimento e o acabamento: o roteiro de movimento do `identidade.md`, com o protótipo aprovado na N5, nas técnicas da lista aprovada (`producao/esteira/09-movimento.md`); o plano muda quantas cenas são coreografadas, nunca a técnica. Os efeitos da identidade, da tabela "O acabamento" do `identidade.md` (seção 12 da `09`), cada um onde é o momento e nada em série (`producao/esteira/20-repeticao-dentro-do-site.md`). Com movimento reduzido, cada técnica tem a sua versão reduzida, e a matéria e a luz ficam na pose final. As passivas, onde um objeto do ofício as pede, sem cota (a cobertura é aviso) (`node ferramentas/regua/conferir-passivas.mjs`; `09`, seção 14). Dividida entre agentes, a construção segue a seção 8.8 de `producao/esteira/19-o-padrao-atlas.md`.
6. A cada página: `npm run build` sem erro; o site servido em segundo plano; a captura a 1440 px e dpr 2 ao lado da tela-chave aprovada e sobre ela, a 50% (`node ferramentas/fotografar.mjs`); a conferência de fidelidade às âncoras (`node ferramentas/conferir-fidelidade.mjs --base=http://localhost:3100 --tela=<tela>`; `producao/03-da-identidade-ao-codigo.md`, seção 1, item 8) e a da escala, sem falha (`node producao/qualidade/regua/conferir-escala.mjs --base=http://localhost:3100 --pagina=<página>`). O afastamento da tela, pelas duas vias da introdução: o desvio ao condutor; a melhoria emergente à comparação às cegas, num lote por página, e à lista da porta da mesa.

**Tudo isso em dois passes, nesta ordem, cada um com foco total, nunca os dois juntos** (`producao/esteira/00-principios.md`, seção 5; o roteiro, etapa 6):
1. **N6 · O passe da mesa** (1440 px): os itens 1 a 6 acabados no computador, cena por cena, pelas telas aprovadas; a página inicial da base é andaime, e nada da composição dela fica (`producao/esteira/19-o-padrao-atlas.md`, seção 8). O celular não se julga: o que é da mesa vai com o prefixo `lg:`. Pare para a porta da mesa: as capturas a 1440 px ao lado das telas aprovadas, a fidelidade e a escala sem falha, a lista das melhorias emergentes com o antes e o depois, que o condutor confirma ou desfaz, a régua sem falha na mesa e a avaliação anti-IA na mesa, com a contagem de cada efeito e de cada molde por página: nada em série (`producao/esteira/20-repeticao-dentro-do-site.md`, seção 3).
2. **N7 · O passe do celular** (390 px), só depois da porta da mesa:
   - **primeiro o desenho:** as telas do celular a 390 × 844 no caderno (cada cena recomposta, não encolhida), com a versão de toque de cada momento e a tabela "O premium no celular" do `identidade.md` (`producao/esteira/09-movimento.md`, seção 11), exportadas por `node ferramentas/exportar-direcao.mjs`. **Pare:** o condutor aprova as telas do celular antes do código do celular;
   - **depois a construção:** as mesmas páginas, inteiras, no celular e no celular deitado, com a assinatura na primeira tela, pelas telas aprovadas. Pare para a porta do celular: as capturas a 390 px ao lado das telas, a régua inteira, a avaliação anti-IA no celular e a contagem da série a 390 px.
3. **N8 · O polimento**, depois de cada passe construído (a mesa e, depois, o celular): as rodadas de polimento contra as telas aprovadas e as referências da direção (`producao/esteira/19-o-padrao-atlas.md`, seção 8.4), com as capturas a dpr 2, em PNG, com o movimento normal (`node ferramentas/fotografar.mjs --movimento`), e os vídeos dos momentos; os críticos de fora, às cegas (`producao/qualidade/11-design-e-anti-ia.md`), que dizem o que manter, o que acrescentar ou elevar e o que tirar, este só quando contradiz a direção aprovada ou a norma; o teste da vitrine, ao lado das referências-alvo (`producao/esteira/00-principios.md`, seção 9); o registro em `registros/lapidacao.md`.
4. **O fechamento, com o Impeccable a 100%** (desde 16.10.2026, pedido do usuário), depois das duas aprovações e antes do commit:
   - o detector, a 1440 e a 390 px;
   - o `critique`, com as avaliações A e B isoladas em subagentes;
   - o `audit`;
   - o mapa do que converge, do que só um dos lados vê e do que se contradiz com o kit anti-IA;
   - as mudanças devidas;
   - o relatório **no chat** do que foi feito e descoberto.

   O passo a passo está em `producao/qualidade/15-revisao-do-impeccable.md`.

Registre no "Estado" do `CLAUDE.md` a sub-etapa em curso (N6, N7 ou N8) e cada porta aberta.

**Porta:** `npm run build` sem erro de tipo; as páginas do plano completas, com texto e fotos reais, fiéis às telas aprovadas; a conferência da escala sem falha; as portas da mesa e do celular, nesta ordem.
