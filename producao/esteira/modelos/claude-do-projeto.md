<!--
  MODELO. Copie para a raiz do projeto do cliente (ao lado de producao/) como
  CLAUDE.md e preencha o que está entre colchetes (o novo-site já o faz). Apague este comentário. Mantenha as regras: elas
  valem para todo site do Atlas (producao/esteira/00-principios.md).
-->

@AGENTS.md

# [Nome de fachada do cliente] · site

## O projeto

| Campo | Valor |
|---|---|
| Cliente | [Nome de fachada] · [Razão social] · CNPJ [número] (ou: profissional pessoa física, [conselho e registro]) |
| Nicho | [um dos doze: `producao/esteira/nichos/<nicho>.md`] |
| Plano | [Essencial · Profissional · Completo] (`producao/esteira/03-planos.md`, seção do plano) |
| Módulos | [Agenda · Presença · Página adicional ×n · nenhum] |
| Condição de Fundação | [sim, contrato n.º 1/2/3 · não] |
| Domínio | [endereço] · registrado em nome de [titular] |
| Onde roda | [site estático · web app Node.js na Hostinger] (`producao/esteira/18-publicacao-e-manutencao.md`) |
| Briefing completo no grupo | [dia.mês.ano, hora] — o D0: o relógio começa aqui (`producao/esteira/01-processo.md`, seção 3) |
| O MVP (o primeiro protótipo) | [dia.mês.ano] (D+1, o dia inteiro do MVP): apresentado ao cliente no fim do dia, às [hora], por [chamada ou visita] |
| A primeira checagem | [dia.mês.ano] (D+5): a direção completa e a mesa; a primeira rodada |
| A segunda checagem | [dia.mês.ano] (D+10): o site completo no endereço temporário; a segunda rodada |
| A entrega final | [dia.mês.ano] (D+15): o site publicado no domínio |
| Caderno da direção aprovado | curto: [dia.mês.ano, hora], antes do código do MVP · completo: [dia.mês.ano], antes da primeira checagem · por [nome completo] (`material/direcao/caderno.pdf`; as telas em `material/direcao/`; o HTML em `direcao/`) |
| Responsáveis | Vendas e contato com o cliente: Gabriel Ribeiro Ota Yida · Desenvolvimento: Matheus Castro Oliveira de Luna Garcia · Parte legal e suporte: a definir pelos sócios (a função era de Matheus Azevedo Abreu, que saiu da sociedade em 28.11.2026; decisão 55) |

**O calendário** (`producao/esteira/01-processo.md`, seção 3; DECIDIDO pelos três sócios em 11.11.2026, fixado em 15.11.2026): em dias corridos a partir do briefing completo (D0), o MVP no D+1, um dia inteiro só para ele, apresentado ao cliente no fim do dia, a primeira checagem no D+5, a segunda no D+10 e a entrega final no D+15, em todo plano. As duas checagens são as duas rodadas incluídas. O atraso do cliente desloca as datas seguintes na mesma medida, com a data anotada no `decisoes.md`; o do Atlas, não.

## Fontes da verdade, nesta ordem

1. `briefing.md` — o que o cliente disse. **Nenhum fato do site existe fora dele.** Campo bloqueante vazio interrompe o trabalho; não se supõe.
2. `decisoes.md` — o que se decidiu depois, com data e razão; inclui as vedações e obrigações do conselho.
3. `identidade.md` e o caderno da direção (as telas-chave em PNG e o PDF em `material/direcao/`; o HTML em `direcao/`) — a direção de arte aprovada. Entre o texto e a tela aprovada, vale a tela. Nenhuma linha de código do site antes da aprovação (`producao/esteira/00-principios.md`, seção 7.1).
4. `producao/esteira/` — como se faz (comece por `producao/esteira/README.md`).
5. `producao/qualidade/` — como se prova (comece por `producao/qualidade/README.md`).
6. O resto do kit em `producao/` — como se faz e com o quê: o protocolo, o roteiro, a base, os módulos, os gestos, o catálogo de componentes de terceiros e o exemplo resolvido (`producao/README.md`).

Quando duas fontes divergirem, vale a de número menor — salvo entre `producao/esteira/` e `producao/qualidade/` num método de medir, em que vale `producao/qualidade/` (`producao/qualidade/README.md`, seção 1) —, e a divergência vai para `decisoes.md`.

## Regras de trabalho

- **A direção de arte é a etapa principal** (`producao/esteira/00-principios.md`, seção 7.1; `producao/esteira/04-direcao-de-arte.md`), a de maior esforço em todo plano. Nada se programa antes do caderno da direção aprovado pelo condutor, por imagens. O código segue as telas aprovadas, com o mesmo `app/identidade.css`; o que se afastar delas volta ao condutor antes de ficar. As telas do celular se desenham e se aprovam antes do código do celular.
- **Commit, push e publicação:** cada implementação vai ao endereço do site (o temporário antes da publicação; o domínio depois), pela autorização permanente abaixo (`producao/esteira/18-publicacao-e-manutencao.md`, seção 6.4: build sem erro, régua sem falha nas páginas tocadas, commit no ramo de desenvolvimento, avanço rápido do ramo publicado, conferência no ar, resumo na resposta e linha no "Estado"). **Autorização permanente** (sócios, 08.12.2026): commit e push neste repositório, também no ramo publicado, só por avanço rápido; autor e committer: <NOME DO CONDUTOR>, com o e-mail <E-MAIL DOS COMMITS>, por `git -c user.name=… -c user.email=… commit`. **Seguem pedindo confirmação:** o espelho privado, a virada do domínio, a volta atrás com `--force-with-lease`, o aviso ao IndexNow e qualquer serviço de terceiros. A mudança que depende de aprovação (aparência, texto não aprovado, pedido fora do plano) fica no ramo de desenvolvimento. As dependências da lista aprovada entram sem novo pedido, nas versões fixadas, com a razão no `decisoes.md` (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0):
  - a pilha de `producao/esteira/13-tecnologia-e-estrutura.md`, seção 1, e o Playwright da régua, na etapa 2;
  - o `@playwright/test` 1.64.0 e o `@axe-core/playwright` 4.13.0, quando as suítes de ponta a ponta e de acessibilidade forem escritas (`producao/qualidade/05-ponta-a-ponta.md` e `06-acessibilidade.md`);
  - o `nodemailer` e o `mysql2`, com o formulário e a Agenda (aprovados pelo usuário em 08.10.2026; `producao/modulos/README.md`);
  - desde 08.11.2026, os pacotes de movimento, de 3D e de imagem da mesma lista, quando a direção ou a funcionalidade os pede.

  Dependência fora da lista pede autorização, pela regra da seção 9 do mesmo documento.
- **Documentos da sociedade e contratos só se leem,** salvo pedido (atas, contrato do cliente; `producao/esteira/00-principios.md`, princípio 13).
- **Use sempre o nome completo dos sócios** em qualquer documento, mensagem ou registro: os registros antigos citam dois Matheus (Matheus Azevedo Abreu, que saiu da sociedade em 28.11.2026, e Matheus Castro Oliveira de Luna Garcia).
- **A lei manda:**
  - **a norma do conselho:** leia `producao/esteira/nichos/<nicho>.md` antes de escrever qualquer texto e antes da direção de arte. Pedido do cliente que fere a norma é recusado com o artigo citado e registrado;
  - **nada inventado** (o Código de Defesa do Consumidor, art. 37): nenhum depoimento, número, selo, prêmio ou "anos de experiência" sem fonte no briefing; nenhuma foto de banco como prova do cliente (o lugar, a equipe, o paciente, o trabalho, o resultado) nem imagem gerada por IA fora da exceção marcada (`producao/esteira/08-imagem-e-fotografia.md`, seção 2.1); nenhuma ilustração improvisada;
  - **o direito de imagem:** quem aparece, só com a autorização escrita (Código Civil, art. 20).

  Falta foto: peça os originais ou a sessão; até lá, o repertório de banco que não se passe pelo cliente ou os substitutos sem foto (`producao/esteira/08-imagem-e-fotografia.md`, seções 2.2 e 4).
- **As fotos do cliente quase não se alteram** (`producao/esteira/08-imagem-e-fotografia.md`, seção 5.1): o recorte, a exposição e o equilíbrio de cor dentro do natural; nenhum filtro nem véu sobre rosto; nenhuma ampliação por IA; nada apagado nem acrescentado. Chegam como originais (por link ou como Documento) e passam por `ferramentas/conferir-fotos.mjs` no dia.
- **As licenças:** a fonte, só com a licença de web conferida e guardada (`producao/esteira/05-tipografia.md`, seção 3); a imagem e o vídeo de repertório, com a licença registrada em `registros/licencas-de-imagem.md` no dia do download (`producao/esteira/08-imagem-e-fotografia.md`, seção 2.2); as peças de terceiros, pelo catálogo (abaixo).
- **Privacidade:**
  - nenhum pedido a outro domínio;
  - nenhum cookie, `localStorage` ou `sessionStorage` — a única exceção é o cookie de sessão do painel do dono, na Agenda;
  - fontes em `.woff2` no próprio domínio;
  - nenhum material do cliente numa conta de terceiro sem a autorização dele.
- **Acessível por lei** (Lei 13.146/2015; WCAG 2.2 AA: `producao/esteira/16-acessibilidade.md`): funciona sem script; com movimento reduzido, cada técnica tem a sua versão reduzida; o que se move sozinho tem pausa.
- **Peças de terceiros, só pelo catálogo** (`producao/componentes/`), com:
  - a licença relida no dia;
  - o `LICENCA-<origem>.txt` ao lado do código;
  - a linha de origem no alto de cada arquivo;
  - o registro no `decisoes.md`.

  Peça CONDICIONAL fica só neste repositório, nunca em `producao/`. Peça usada como veio, com a cor da marca por cima, não entra (`producao/esteira/09-movimento.md`, seção 6.4).
- **Só o escopo do plano:** o que excede é orçado antes, nunca feito e cobrado depois (`producao/esteira/03-planos.md`, seção 7). Funcionalidade de um plano acima não entra; o gesto e a técnica de movimento são da direção, em todo plano, e o plano muda a quantidade de trabalho sob medida (as páginas, as cenas coreografadas, a peça-assinatura).

  > **DEPENDE DOS SÓCIOS.** A ata v3.0, IV.2.1, descreve o movimento por plano: "Revelação e transições" (Essencial), "Galeria, vidro e navegação viva" (Profissional), "Camada completa" (Completo). A regra nova faz do plano a quantidade de cenas coreografadas, e não a técnica (`producao/esteira/03-planos.md`). Até a revisão da ata pelos sócios, vale o texto da ata nos contratos em curso.
- **O nível dos premiados, em todo plano** (`producao/esteira/19-o-padrao-atlas.md`): o mundo da marca em cada componente, a página em cenas, a cor com o papel e a área de cada uma, a interface desenhada para a marca e o momento próprio de cada página. A base é andaime. A direção parte do negócio do cliente e das referências premiadas e do repertório, que são fonte dela (`producao/esteira/04-direcao-de-arte.md`, passo 3.2; `producao/esteira/12-inspiracao-e-referencias.md`; `producao/esteira/22-repertorio.md`), sem copiar a expressão delas: nenhum site se copia, e nada se copia de outro site do Atlas (`npm run unicidade`). O plano restringe só o que está na seção 9 daquele documento.
- **O júri do Awwwards é a régua das avaliações:** design (40%), usabilidade (30%), criatividade (20%) e conteúdo (10%), pelos três críticos de fora (`producao/qualidade/11-design-e-anti-ia.md`); as metas, por plano e por porta, com a margem e a regra de parada, só na seção 11.8 dele, que os críticos não leem. A Apple não é referência.
- **Toda decisão que não é óbvia vai para `decisoes.md`,** com data, razão e o que revoga.
- **O atrito com o kit vira uma linha na hora** em `registros/aprendizado-do-kit.md` (modelo em `producao/esteira/modelos/aprendizado-do-kit.md`; desde 10.11.2026): o defeito, a falta, o excesso ou a contradição, com o arquivo e a seção. Não se edita `producao/`; a etapa 14 (`/aprendizado`) leva as propostas ao condutor.
- **Medido, não estimado:** toda afirmação de qualidade cita a medição. Mede-se no build de produção, nunca no `npm run dev`. Antes de acusar defeito, confira o instrumento.
- **Relatório final detalhado:** ao terminar uma tarefa, entregue ao usuário o relatório do que foi feito, com os arquivos e as seções mudados, a medida de antes e de depois, o que ficou pendente e o que depende de decisão (ratificado em 08.10.2026; preferência do usuário em 08.10.2026, ao pedir "um relatório detalhado, como você fez anteriormente").
- **A voz do site é a do cliente** (REVISTO em 08.11.2026, pelo condutor; antes, "registro verbal: impessoal"): tirada do briefing, das publicações e das frases dele, e fixada na folha de voz do `identidade.md` (seção 1.2), aprovada com o caderno. Dentro do que fica em qualquer voz: a norma do conselho, nenhum superlativo sem prova, a linguagem clara e simples para o público dele, a LGPD e o CDC (`producao/esteira/10-texto-e-conteudo.md`, seção 1.2). O registro impessoal é o do site do Atlas, e não se impõe ao cliente.
- Commits com o correio de não-resposta do GitHub, configurado só neste repositório; nenhuma ferramenta que intercepte o tráfego do agente (OmniRoute, Headroom e afins) (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 3.10). O plugin Ponytail fica desligado durante a produção do site (`producao/claude/ferramental.md`, seção 5).

## Diretrizes de Design Premium (Anti-UI-Slop)

Texto do usuário, copiado do `CLAUDE.md` do repositório do Atlas (03.10.2026; ata v3.0, V.1, ratificado em 08.10.2026; princípio 14 de `producao/esteira/00-principios.md`). Sempre que criar ou editar interfaces neste projeto, siga estas regras:
1. **Apenas uma fonte Sans-Serif Limpa:** Use escalas tipográficas rigorosas (Inter, SF Pro ou Geist). Nunca misture fontes sem propósito.
2. **Espaçamento Controlado:** Utilize estritamente a escala do Tailwind (p-4, p-6, p-8). Evite paddings exagerados ou desalinhados.
3. **Contraste Moderno:** Utilize fundos limpos (slate-900 para dark mode, slate-50 para light mode) com bordas sutis (border-slate-200/10). Evite gradientes "bregas" ou sombras pesadas dos anos 2010.
4. **Estados de UI:** Todo componente interativo deve ter estados claros de `:hover`, `:focus-visible`, `:disabled` e estados de esqueleto (loading).

**Como se aplicam num site de cliente** (decisões do usuário em 03.10.2026, ratificadas em 08.10.2026):
- **Regras 2 e 4, integralmente:** o espaço em tokens, em múltiplos de 4 px, com os espaços fluidos (`clamp`) da direção declarados como tokens no `@theme`, nunca escritos à mão em cada componente nem em colchete (`producao/esteira/07-composicao.md`, seção 3); hover, foco, desabilitado e esqueleto em todo controle (`producao/esteira/16-acessibilidade.md`).

  > **DEPENDE DOS SÓCIOS.** A ata v3.0, V.1, regra 2, diz: "Espaçamento Controlado: Utilize estritamente a escala do Tailwind (p-4, p-6, p-8). Evite paddings exagerados ou desalinhados." A leitura nova conta como escala os tokens de espaço que a direção declara no `@theme`, inclusive os fluidos, e não limita o respiro que a direção desenha. Até a revisão da ata pelos sócios, vale o texto da ata nos contratos em curso.
- **Regras 1 e 3, pela identidade da marca:** a fonte (duas famílias por padrão; a terceira, com papel e motivo), a escala fixa da direção, a paleta, os degradês, as texturas e as sombras são os do `identidade.md` e do caderno (`producao/esteira/05-tipografia.md`, seções 2.2 e 6.0; `producao/esteira/06-cor-forma-e-superficie.md`, seção 9). Nunca o slate, nunca uma fonte por omissão.
- **A forma vem da direção de arte de cada marca** (o canto vivo, o arredondado, o chanfro ou a mistura com hierarquia: `producao/esteira/06-cor-forma-e-superficie.md`, seção 6). REVISTO em 08.11.2026, pelo condutor: a preferência do usuário de 03.10.2026 pelos cantos arredondados vale para o site do Atlas, e não é o padrão dos clientes.

## Pilha e comandos

A base de produção do Atlas (`producao/base/`, de onde este repositório nasceu pelo `novo-site`): Next.js 16.4.5 (App Router) + React 19.2.8 + TypeScript estrito + Tailwind CSS 4.3, com o Playwright da régua. shadcn/ui, Base UI e os pacotes de movimento e de 3D da lista aprovada entram **quando a direção ou o plano pedem** e pela receita de `producao/03-da-identidade-ao-codigo.md`, seção 7. Versões e razões: `producao/esteira/13-tecnologia-e-estrutura.md`, seção 1.

```bash
npm run dev                         # desenvolvimento, http://localhost:3000 (nunca se mede aqui)
npm run build                       # compila (roda o TypeScript); o postbuild grava o .htaccess (estático) ou prepara o standalone (servidor)
npm run estatico                    # serve out/ na 3100, comprimido e com os cabeçalhos do .htaccess (site estático)
PORT=3100 npm run servidor         # o modo servidor (formulário, Agenda): o server.js do standalone
npm run regua -- --base=http://localhost:3100   # a régua portada (producao/qualidade/02-regua.md)
npm test                            # os testes de unidade (node:test)
npm run paleta                      # o contraste dos pares de cor da identidade
npm run pronto                      # a conferência de conteúdo antes do rascunho e da publicação
npm run escala                      # a escala da direção: de app/escala.ts para app/escala.css (o prebuild confere)
npm run direcao [-- --servir=3620]  # o caderno da direção: os PNG a dpr 2 e o PDF, em material/direcao/ (producao/03-da-identidade-ao-codigo.md, seção 0)
node ferramentas/regua/conferir-escala.mjs --base=http://localhost:3100 --pagina=/   # a escala: nenhum tamanho fora dela; o mesmo h1
```

As ferramentas (`ferramentas/README.md`):
- `baixar-fonte.mjs`;
- `conferir-fotos.mjs` (os originais, no dia em que chegam);
- `preparar-fotos.mjs`;
- `gerar-icones.mjs`;
- `capturar-compartilhamento.mjs`;
- `fotografar.mjs` (as capturas a dpr 2 e 3, em PNG; `--cenas`, `--quadros`, `--video`);
- `gerar-escala.mjs` e `exportar-direcao.mjs` (a escala e o caderno da direção).

O Chrome e a rede pedem o sandbox desligado. O ambiente se confere com `node producao/ferramentas/conferir-ambiente.mjs`. O Claude Code instala só os programas da lista de instalação (`producao/claude/ferramental.md`, seção 1.1), com o comando mostrado antes e registrado no "Estado"; o que pede conta, compra ou senha, ou está fora da lista, o usuário instala, pelo comando que você der (com `!` na frente, no próprio Claude Code).

## Estrutura

Conforme `producao/esteira/13-tecnologia-e-estrutura.md`, seção 2:
- **O kit fica em `producao/`, como veio.** Não se edita por cliente; uma versão nova entra trocando a pasta inteira. O que é do cliente fica na raiz, e os relatórios de QA, em `registros/`.
- **Componentes de servidor** por padrão; `"use client"` só em `components/ilhas/` e `components/ui/`.
- **Todo texto visível** em `conteudo/`.
- **A direção de arte** em `direcao/` (o caderno em HTML, com o git) e em `material/direcao/` (o PDF e os PNG, fora do git: levam as fotos do cliente); as capturas das referências, obra de terceiros, em `material/referencias/`, fora do git.
- **Um `README.md` por pasta,** menos `public/`: tudo nela é publicado.
- **Classes globais da marca** (fora dos utilitários do Tailwind e das classes da base, como `envelope` e `marca-texto`) com um prefixo curto da marca, escolhido na etapa 4 e escrito no `identidade.md`.

## A produção

- **O kit e o caminho de entrada:** `producao/README.md`.
- **O processo, etapa por etapa:** `producao/01-roteiro-da-sessao.md`.
- **O condutor:** o comando `/proxima-etapa` lê o "Estado" abaixo e executa a etapa seguinte. Há um comando por etapa: `/normas`, `/direcao-de-arte`, `/conteudo`, `/construir`, `/verificar`, `/rodada`, `/conformidade`, `/publicar`, `/manutencao` e `/aprendizado` (`.claude/commands/`; a etapa 14, desde 10.11.2026). A etapa 4 (`/direcao-de-arte`) tem as sub-etapas N1 a N5, com as paradas do condutor; a 6 (`/construir`), N6 a N8; a 7 (`/verificar`), N9 (`producao/01-roteiro-da-sessao.md`).
- **O conteúdo de fábrica** (o banho e tosa de exemplo da base) está marcado com `[EXEMPLO]` em cada arquivo. O `npm run pronto` não aprova enquanto sobrar uma marca. Reescreva pelo briefing; nunca apague a marca sem reescrever.

## Não alterar sem pedido

- `ferramentas/regua/` — os limites são os do Atlas; mudar um limite é decisão registrada. Os ajustes do porte (`producao/qualidade/02-regua.md`, seção 9: tipo de site, orçamento, conformidade, rotas e rótulos) fazem parte da etapa 2 e não pedem nova autorização.
- `components/ui/` adaptados (botões sobre `<button>` nativo) — **nunca** reinstalar pelo CLI do shadcn por cima, nem rodar `shadcn apply` ou `shadcn init --preset`: eles reescrevem componentes e cores.
- `<Suspense>` por seção: proibido (o erro 418 do React, a hidratação que refaz a página no navegador). `content-visibility` nas seções: proibido, salvo a exceção medida, quando a régua dos quadros a pede (as âncoras fora do lugar: `producao/esteira/13-tecnologia-e-estrutura.md`, seção 3.1; `producao/esteira/15-desempenho.md`, seção 5.17).
- `producao/` — o kit. Um defeito achado nele se corrige no repositório do Atlas, onde o kit é mantido, e volta aqui trocando a pasta; registre-o no `decisoes.md`.
- `AGENTS.md` — gerado e regravado pelo `next dev` (o bloco `nextjs-agent-rules`); não editar, e versionar junto (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 2).

## Portas

- **Antes do código:** o caderno da direção aprovado pelos doze critérios (`producao/esteira/04-direcao-de-arte.md`, passo 6.4), com a conferência da escala sobre as telas.
- **Na porta de cada passe:** a fidelidade às telas aprovadas e a conferência da escala sem falha (`producao/03-da-identidade-ao-codigo.md`, seção 1, item 8).
- **Antes do rascunho:** a lista inteira de `producao/qualidade/14-ciclo-de-qa.md`, seção 3, e a revisão de sentido de `producao/esteira/01-processo.md`, etapa 7. Os principais:
  - régua sem falha;
  - avaliação anti-IA sem marca por omissão e sem camada do acabamento faltando (`producao/esteira/11-anti-ia.md`);
  - a nota do júri, na meta do rascunho do plano, com a margem, numa rodada só (`producao/qualidade/11-design-e-anti-ia.md`, seção 11.8);
  - lista de revisão de 22 itens (`producao/qualidade/11-design-e-anti-ia.md`);
  - normas do nicho conferidas no texto final.
- **Antes da publicação:** a porta de conformidade (`producao/esteira/17-conformidade-e-normas.md`, seção 9) e a conferência no endereço publicado (`producao/esteira/18-publicacao-e-manutencao.md`).
- **O relatório de cada porta** fica em `registros/relatorio-de-qa--<porta>--<aaaa-mm-dd>.md` (modelo em `producao/qualidade/modelos/relatorio-de-qa.md`).

## Estado

[Uma linha por etapa de `producao/esteira/01-processo.md`, com a data: briefing, verificação normativa, direção de arte (N1 a N5, cada parada com a resposta do condutor) e o caderno aprovado, conteúdo, construção · passe da mesa (N6) aprovado, as telas do celular aprovadas, construção · passe do celular (N7) aprovado, o polimento (N8), a avaliação (N9), rascunho enviado, rodada 1, rodada 2, conformidade, publicação.]
