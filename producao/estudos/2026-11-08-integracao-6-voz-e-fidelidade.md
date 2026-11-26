---
tipo: estudo
estado: historico
atualizado: 2026-11-09
descricao: "Em 08.11.2026, o condutor do projeto, Matheus Castro Oliveira de Luna Garcia, mandou reformar a esteira para que ela seja criativa, e não limitante: a direção de arte visual, feita a partir do negócio, do ponto de vista e do objetivo da…"
---

# A integração 6: a voz e a fidelidade (registro de 08.11.2026)

**O pedido.** Em 08.11.2026, o condutor do projeto, Matheus Castro Oliveira de Luna Garcia, mandou reformar a esteira para que ela seja criativa, e não limitante: a direção de arte visual, feita a partir do negócio, do ponto de vista e do objetivo da marca do cliente, é a etapa primordial; o que limitar a criação sai ou muda, substituído por algo melhor; ficam a lei, a norma do conselho do cliente, as licenças, o direito de imagem, a acessibilidade e a privacidade. Cinco integradores aplicaram a reforma (`2026-11-08-integracao-1-processo.md` a `-5-codigo.md`). Dois avaliadores independentes pontuaram o kit novo e acharam duas fraquezas que não dependem dos sócios, mais uma porta branda. Esta integração trata as três:
1. **A voz:** o registro impessoal da casa era imposto a todo cliente, e nenhuma regra tirava a voz do site da voz do dono.
2. **A fidelidade:** a conferência das âncoras (o site contra as telas-chave aprovadas) era um esboço não testado, marcado [NV] no `03`.
3. **A porta branda:** o teste com cinco pessoas do público "pode não se fazer", sem dizer o que fica no lugar.

**O escopo.** Só o kit, em `producao/`. Nada no site da raiz do projeto (`app/`, `components/`, `conteudo/`, o `CLAUDE.md` da raiz), nada no servidor da porta 3100, nenhuma leitura de `material/painel-do-prototipo.txt` nem de `.env.local`, nenhum commit. Não se mexeu no limiar da nota do júri, que fica com o condutor, nem na régua de cor em aviso (a calibração). Cada mudança de regra leva a marca "REVISTO em 08.11.2026, pelo condutor".

**O método dos testes.** A ferramenta nova se testou fora do projeto, na pasta de rascunho da sessão (`/private/tmp/claude-501/-Users-Matheus-Projetos-andreia-meireles-nutricao/d6a86fbc-44d5-428b-a5bf-672e24172461/scratchpad/fidelidade`), com uma cópia do script e um vínculo para o `node_modules` do projeto (o Playwright 1.64.0, com o Chrome instalado). Os servidores do teste ficaram só em 127.0.0.1, em portas livres, e foram parados no fim.

---

## 1. A voz

### 1.1 A regra: `esteira/10-texto-e-conteudo.md`

| Seção | Antes | Depois |
|---|---|---|
| "Para que serve" | "no registro do Atlas, dentro do que a ata e os conselhos permitem" | "na voz do site (no do Atlas, o registro impessoal da casa; no de cliente, a voz do cliente, fixada na folha de voz da direção de arte), dentro do que a lei, a ata e os conselhos permitem" |
| "Atualizado em" | A reforma de 08.11.2026 (o texto nasce na estratégia; a Apple fora) | Acrescida a integração 6, à frente |
| 1, o título | "1. O registro" | "1. O registro e a voz", com a nota REVISTO e três subseções |
| 1, a regra para o cliente | "**nos sites de cliente e de exemplo,** o registro impessoal vale do mesmo modo: sem coloquialismo e sem superlativo sem prova" | **1.2 · No site de cliente: a voz do cliente, na folha de voz.** A voz sai do briefing (Bloco 6), das publicações do cliente (o perfil, as legendas, as respostas; o texto de um modelo comprado não é a voz dele) e das frases dele. Fixa-se na folha de voz, uma página do caderno feita na estratégia e aprovada com ele: o tom numa frase; de três a quatro eixos entre dois polos (formal ou próximo, sóbrio ou caloroso, técnico ou leigo, contido ou entusiasmado), com a frase dele que mostra cada ponto; de três a cinco frases de exemplo do próprio cliente, com a origem; a pessoa e o tratamento; o que nunca se diz. Fica, em qualquer voz: a norma do conselho, nenhum superlativo sem prova, a linguagem clara e simples para o público dele, a LGPD (Lei 13.709/2018) e o CDC (Lei 8.078/1990, arts. 6º, III, 30, 31 e 37). Sem material, a voz se compõe com o condutor, e o registro impessoal entra só como escolha escrita, com o motivo. No site de exemplo, a folha se compõe do briefing fictício e diz que foi composta |
| 1, o WhatsApp e as dúvidas | "**a mensagem de WhatsApp que o site compõe** também é impessoal, e as dúvidas frequentes ficam em terceira pessoa, nunca na voz do cliente" | No site do Atlas (1.1), o histórico, com a revisão de 03.11.2026. No de cliente (1.2, item 4): a mensagem na voz de quem a envia, curta e cortês (`14-funcionalidades/01-base-de-todo-site.md`, seção 1); as dúvidas, na voz da folha (o "eu" do dono, ou a terceira pessoa, se é assim que ele fala) |
| 1, o site do Atlas | As regras da casa misturadas às do cliente | **1.1 · No site do Atlas: o registro impessoal da casa**, com as mesmas regras de antes (a agência nunca é sujeito; "o senhor" no atendimento; o público presumido [NV]; as dúvidas em "você" desde 03.11.2026; o objetivo do posicionamento, com a Q Psychology; a divergência do manual v1). A frase "nos sites de cliente, o registro acima continua" saiu |
| 1, o que vale para todos | "Para o cliente, o que ele ganha" e o "Como conferir", soltos | **1.3 · Em qualquer site:** o que ele ganha, o termo técnico pelo que faz, o número que se mede (iguais). O "Como conferir" ganhou a leitura do texto ao lado da folha, no site de cliente, e o crítico de direção de arte que confere a voz contra ela (`../qualidade/11-design-e-anti-ia.md`, seção 11.6.3); a régua não lê a voz |
| 4, "Segunda pessoa no site do Atlas" | Só o Atlas | Acrescido: "No site de cliente, a pessoa e o tratamento são os da folha de voz (seção 1.2)" |
| 4, "Urgência falsa" | "vedada pelo registro da casa" | Em qualquer site, a escassez que não existe é publicidade enganosa (CDC, art. 37, § 1º); no site do Atlas, também o registro da casa; a escassez real do cliente se diz como fato, com a data |
| 4, "Emoji como ícone ou ênfase" | "Vedado pelo registro da casa" | No Atlas, o registro da casa; em qualquer site, o emoji não faz o papel de ícone (o sistema de ícones e o leitor de tela, que lê o nome do emoji); no de cliente, o emoji de ênfase só se a folha o tiver, tirado das publicações dele, e nunca no lugar da palavra |
| 7, o comentário do exemplo de código | "// Registro: impessoal, moderadamente formal." | "// A voz: a da folha de voz (identidade.md, seção 1.2); neste exemplo, a barbearia de exemplo." |
| 13, item 1 da lista | "Registro impessoal e moderadamente formal; nenhuma intimidade; o calor está nos fatos específicos." | No Atlas, o impessoal; no cliente, a voz da folha, dentro da norma, sem superlativo sem prova, em linguagem clara, com a LGPD e o CDC; em qualquer site, o calor nos fatos específicos, o que o cliente ganha, o termo pelo que faz, o número pela palavra do que se mede |

### 1.2 A folha de voz na direção de arte e no modelo

| Arquivo · seção | Antes | Depois |
|---|---|---|
| `esteira/04-direcao-de-arte.md`, cabeçalho | A reforma de 08.11.2026 | Acrescida a integração 6: a folha de voz (passos 1.1 e 6.4), o teste com o público sem acesso (6.3), o `data-pagina` (6.1) |
| idem, seção 2, a fase 2 (N2) | "o rascunho dos textos-chave" · parada: "A história e a estrutura" | "a folha de voz e o rascunho dos textos-chave, já nela" · parada: "A história, a estrutura e a voz" |
| idem, passo 1.1 | Itens 1 a 8; o 7, "o rascunho dos textos-chave" | Item 7 novo, **a folha de voz** (de onde sai, a forma, o que fica em qualquer voz); o rascunho passou a 8, "na voz da folha"; a norma, a 9. A conferência e a parada incluem a folha. Nenhuma remissão no kit citava os itens 7 e 8 do passo 1.1 pelo número (procurado: "passo 1.1, item") |
| idem, passo 6.4, o conteúdo do caderno | "2. o negócio e o ponto de vista;" | "2. o negócio e o ponto de vista, e a folha de voz" |
| idem, passo 6.4, critério 1 | "**O ponto de vista:** o caderno diz o negócio e o ponto de vista do cliente, e o conceito sai deles, numa frase." | "**O ponto de vista e a voz:** [...]; a folha de voz diz como o site fala, com as frases do próprio cliente, e o texto das telas-chave está nela." A folha entrou no critério 1, e não num 13.º: nove arquivos do kit citam "os doze critérios" (13 vezes) |
| idem, passo 10 | "a imersão, o briefing visual e a estratégia" | "[...] e a estratégia, com a folha de voz" |
| idem, seção 7 | — | A linha nova da folha de voz na lista de conferência |
| `esteira/modelos/identidade.md`, seção 1.2 (nova) | O modelo não tinha campo de voz | **A folha de voz:** o tom; de onde saiu; a tabela dos eixos (o ponto do cliente e a frase dele que o mostra); a tabela das frases de exemplo, com a origem e o que ensinam; a pessoa e o tratamento; o que nunca se diz; o que fica em qualquer voz; a voz composta; a aprovação. Numerada 1.2 para não mudar a numeração das outras seções. Os colchetes são campos do modelo: o `npm run pronto` reprova o `identidade.md` com campo sem preencher (`conferir-pronto.mjs`, seção 3), e a folha entra nessa conferência sem código novo |
| idem, a parada da seção 1.1 | "[a história e a estrutura · data]" | "[a história, a estrutura e a voz · data]" |
| idem, seção 8, critério 1 | "O ponto de vista do cliente, e o conceito numa frase, saído dele" | "[...]; a folha de voz, com as frases do próprio cliente, e o texto das telas nela (seção 1.2)" |
| `esteira/modelos/claude-do-projeto.md`, "Regras de trabalho" | "Registro verbal: impessoal, específico, sem superlativo sem prova" | "**A voz do site é a do cliente** [...] fixada na folha de voz do `identidade.md` (seção 1.2), aprovada com o caderno. Dentro do que fica em qualquer voz: a norma do conselho, nenhum superlativo sem prova, a linguagem clara e simples para o público dele, a LGPD e o CDC. O registro impessoal é o do site do Atlas, e não se impõe ao cliente." |
| `esteira/modelos/conteudo.md`, o cabeçalho | "**Registro verbal:** impessoal, específico, sem superlativo sem prova" | "**A voz:** a da folha de voz aprovada (`identidade.md`, seção 1.2) [...]" |
| `qualidade/11-design-e-anti-ia.md`, "Estado" | A revisão da integração 3 | Acrescida a da integração 6 |
| idem, seção 11.2, depois da conta | — | **A voz, no conteúdo:** no site de cliente, o painel confere o texto contra a folha de voz, e não contra o gosto dele nem contra o registro da casa; o texto nos eixos da folha conta para "a voz própria" (faixas 8 e 9 a 10); o genérico ou fora da folha fica em 6 ou abaixo; o texto falso ou que engana, e, no nicho de saúde, a infração ao conselho, ficam na faixa de 4 ou menos, como a rubrica já dizia, em qualquer voz |
| idem, seção 11.5, item 1 | O fixo: o caderno, o `identidade.md` (o mundo da marca, o mapa de valor, a escala, a grade, as composições), o "Decidido" | Acrescida a folha de voz (seção 1.2 do `identidade.md`) |
| idem, seção 11.6.3, o texto do crítico de direção de arte | Lia o caderno, o `identidade.md` e o "Decidido" | Lê também a folha de voz e o texto do site; "A voz do site é a do cliente, e não a da agência"; no item 2 da entrega, a voz contra a folha, como parte da nota de conteúdo, com as frases que soam como o cliente e as que soam como qualquer site |

### 1.3 Os outros lugares que impunham o registro da casa ao cliente

Procurados com `grep` por "impessoal", "registro verbal", "terceira pessoa", "registro da casa", "informalidade" e "segunda pessoa" em todo `producao/`, fora dos estudos e das referências.

| Arquivo · seção | Antes | Depois |
|---|---|---|
| `esteira/00-principios.md`, seção 8 | Título "Cada fato uma vez, em registro impessoal"; "**Registro.** Impessoal e moderadamente formal: o calor vem da especificidade, nunca da informalidade." | Título "Cada fato uma vez, na voz do site"; "**A voz** (REVISTO): no Atlas, o impessoal; no cliente, a voz do cliente, na folha de voz, dentro da norma, sem superlativo sem prova, em linguagem clara. Em qualquer voz, o calor vem da especificidade." O "Como conferir" ganhou a voz contra a folha |
| `esteira/01-processo.md`, etapa 4 (N2), a medida (item 6) e a etapa 5 | A N2 sem a voz; a medida sem o caso sem acesso; os textos "com as palavras do próprio dono onde servirem" | A folha de voz na N2 e a parada da voz; a medida com o motivo e o substituto; os textos "na voz da folha de voz aprovada e com as palavras do próprio dono" |
| `01-roteiro-da-sessao.md`, N2 | O item 3 juntava a história e o rascunho; "Pare e pergunte: a história e a estrutura" | Item 3, a história; item 4 novo, a folha de voz e, depois dela, o rascunho na voz da folha; a parada inclui a voz |
| `claude/commands/direcao-de-arte.md`, N2 | Sem a voz | A folha de voz, com "Nunca o registro impessoal da casa por omissão"; o rascunho na voz da folha; a parada inclui a voz |
| `claude/commands/conteudo.md`, passo 2 | "**Registro:** impessoal, específico, sem superlativo sem prova." | "**A voz:** a da folha de voz aprovada no caderno (`identidade.md`, seção 1.2), e não o registro impessoal da casa [...]" |
| `qualidade/10-conteudo-normas-e-texto.md`, "Para que serve" e seção 5 | "O texto é impessoal, de frases curtas [...]" | No Atlas, impessoal; no cliente, a voz da folha; em qualquer site, frases curtas, sem superlativo sem prova, sem marcas de texto gerado. A leitura humana ganhou a linha "No site de cliente, a voz fora da folha" |
| `qualidade/02-regua.md`, bloco 10, "Objetivo" | "Registro impessoal, frases curtas; [...]" | "Frases curtas, em qualquer voz; [...] A régua não lê a voz: no site do Atlas, ela é o registro impessoal; no de cliente, a da folha de voz, conferida na leitura humana e pelo crítico de direção de arte." As verificações do bloco não mudaram |
| `qualidade/regua/sondas.mjs`, o comentário do vocabulário | "[...] e pelo registro impessoal, sem superlativo sem prova." | "[...] e o superlativo sem prova, em qualquer voz (a voz do site de cliente é a da folha de voz, que a régua não lê; revisto em 08.11.2026)." Só o comentário; a expressão e o comportamento são os mesmos (`node --check` sem erro; o `portar-regua` não usa esse trecho como âncora de troca) |
| `qualidade/modelos/relatorio-de-qa.md`, seção 7 | "<afirmações com fonte, normas do nicho, registro verbal, metadados>" | Acrescida "a voz contra a folha de voz aprovada", no site de cliente |
| `esteira/14-funcionalidades/README.md`, o texto das funcionalidades | "rótulo impessoal" | "o rótulo claro, na voz do site (no de cliente, a da folha de voz)" |
| `esteira/14-funcionalidades/01-base-de-todo-site.md`, seção 1, a mensagem | "Cada site escolhe um registro e o mantém em todas as mensagens." | Acrescido "no de cliente, a folha de voz o fixa" |
| `esteira/14-funcionalidades/06-presenca.md`, seção 4.2 | "Responder às avaliações [...] no registro da casa" | "[...] na voz do cliente, pela folha de voz do `identidade.md`, dentro da norma do conselho": a resposta no perfil do Google sai em nome do negócio |
| `esteira/nichos/README.md`, seção 3.10 | Título "O calor vem da especificidade, nunca da informalidade"; "registro impessoal e moderadamente formal"; "a informalidade afetuosa [...] é o oposto do padrão da casa" | Título "O calor vem da especificidade"; a voz é a do cliente; em qualquer voz, os serviços nomeados e os números do ofício; a informalidade afetuosa é o oposto do registro do site do Atlas, e no site de cliente entra só se for a voz do dono, na folha, ao lado do fato |
| `esteira/nichos/<nicho>.md`, seção 7, "Registro", nos doze | "Impessoal, [...]" | "A voz é a do cliente (ou do médico, do dentista, da nutricionista, do psicólogo, do advogado), fixada na folha de voz [...]; antes, '[o texto antigo]'. Em qualquer voz, [o que vinha da norma ou do ofício]". Ficou, porque vem da norma: na medicina, o tom sóbrio e verídico (CFM, art. 12, II, citado antes); na advocacia, o informativo, com "discrição e sobriedade" e sem verbo de convite (Provimento 205/2021, art. 3º, caput, citado na seção 3 do nicho); na psicologia, sem tom de aconselhamento (a orientação e o diagnóstico vedados, na mesma seção). Ficou, porque é ofício: os nomes da casa, o vocabulário do balcão, o número no lugar do adjetivo, o tempo no lugar do preço. Na academia, a exortação entra só se for a do professor, e nunca junto de prazo ou de resultado no corpo |
| `esteira/nichos/barbearia.md`, "O que evitar" | "a informalidade ('corte de gente grande')" | "a informalidade no lugar do fato [...], que só entra se for a voz do dono, escrita na folha, e ao lado do fato" |
| `esteira/nichos/pet-shop.md`, "O que evitar" e seção 6.8 | "diminutivos"; "A voz do cachorro [...] Funciona lá; aqui é o oposto do registro da casa"; "Diminutivo e informalidade afetuosa" | "o diminutivo no lugar do fato (só se for a voz do dono, na folha, e ao lado do fato)"; a voz do cachorro e o diminutivo, só se forem a voz do dono, nas publicações dele e na folha, e nunca no lugar do preço, do tempo e do porte |
| `modulos/README.md`, item 19 | "Revisar com a voz do cliente" | "[...], pela folha de voz do `identidade.md`, seção 1.2" |
| `exemplo/ROTEIRO.md` e `exemplo/README.md` | "Registro verbal: impessoal [...]"; "o caderno do exemplo é pendência" | A regra de 08.10.2026, com a nota de que, desde 08.11.2026, a voz é a da folha e a folha do exemplo é pendência, como o caderno; "o caderno e a folha de voz do exemplo são pendência" |

### 1.4 O que ficou como estava, e por quê

- **O que vale só para o site do Atlas:** a seção 1.1 do `10` (as regras de antes, sem mudar o conteúdo); a linha "Segunda pessoa no site do Atlas" (no `10`, seção 4, e no `qualidade/10`, seção 5); "O site do próprio Atlas usa o impessoal" (`14-funcionalidades/01`, seção 1).
- **O que é escrita do Atlas, e não do site do cliente:** o relatório de acessos, que o Atlas manda ao cliente "no registro impessoal do Atlas" (`14-funcionalidades/04-relatorio-de-acessos.md`, seção 5); o idioma da própria esteira (`esteira/README.md`, "Idioma e registro"); os relatórios de QA (`qualidade/modelos/README.md`).
- **O vocabulário da seção 4 do `10` que não é registro** (o preço baixo, o hedge, o intensificador, o conector, as palavras-moldura, o aforismo, o travessão): fica. É clareza, prova ou marca de texto gerado, e vale em qualquer voz.
- **As referências** (`referencias/atlas`, `referencias/sites-de-exemplo`, `referencias/odontologia-completo`): são código de estudo, datado; os comentários "Em terceira pessoa, nunca na voz do cliente" ficam como o registro do que eram.
- **O `CLAUDE.md` da raiz deste projeto** (o site de Andreia Meireles) ainda diz "Registro verbal: impessoal, específico, sem superlativo sem prova". Não se tocou: o site da raiz está fora do escopo desta integração. Fica para o condutor decidir se o site dela ganha a folha de voz.

### 1.5 O que se decidiu aqui e pede o olhar do condutor

1. **O site de exemplo segue a regra do cliente** (`10`, seção 1.2, item 7): ele mostra ao visitante um site de cliente, e uma folha composta do briefing fictício demonstra o método. O pedido falava só do site do Atlas e do site de cliente; se o condutor preferir o impessoal da casa nos exemplos, basta trocar o item 7 por essa regra.
2. **A folha entrou no critério 1 da aprovação,** e não num critério 13: o kit cita "os doze critérios" 13 vezes, em nove arquivos.
3. **A urgência falsa e o emoji:** a razão "pelo registro da casa" foi trocada, no site de cliente, pela lei (o CDC, art. 37, § 1º, na urgência) e pela função (o emoji não é ícone; o de ênfase, só pela folha). O art. 37 do CDC (e o 30) já aparece no kit, conferido nos nichos ([V], por exemplo `nichos/barbearia.md`, seção 3); os arts. 6º, III, e 31 do CDC e a LGPD entraram citados sem releitura na fonte nesta sessão, e ficam sem a marca [V].

---

## 2. A fidelidade

### 2.1 A ferramenta: `base/ferramentas/conferir-fidelidade.mjs` (nova, 402 linhas)

- **O que mede:** para cada `<section class="tela" data-tela>` do caderno com `data-pagina="<caminho>"` (ou ligada por `--par=<tela>=<caminho>`), cada `data-ancora` da tela e da página do site, na janela da tela. Sem `data-origem`, a janela é o alto da página; com `data-origem="<âncora>"`, o site rola até essa âncora ficar na altura em que está na tela, para a tela-chave que mostra uma cena mais abaixo ("uma cena do Início", no Essencial). Os dois lados abrem com o movimento reduzido.
- **As falhas:** `falta`, `caixa` (x, y, largura ou altura acima de max(8 px, 2% da tela), por eixo: 28,8 e 18 px a 1440 × 900; 8 e 16,9 px a 390 × 844), `familia`, `tamanho` (mais de 0,5 px), `texto` (num lado só), `repetida`, `origem`, `pagina`, `tela` (o tamanho) e `nada` (nenhuma tela ligada a página, ou nenhuma âncora: não aprova o que não conferiu, a lição do caso (g) da conferência da escala). O aviso: `a-mais`, a âncora do site, dentro da janela, que a tela não tem.
- **A família desenhada, e não a declarada:** o esboço comparava o `font-family` computado, que nunca bate entre o caderno (o `@font-face` "Titulo do site", `03`, seção 0) e o site (o nome que o `next/font` gera). A ferramenta pergunta ao Chrome, pelo CDP (`CSS.getPlatformFontsForNode`), a fonte usada no primeiro texto visível de cada âncora. A sonda antes da ferramenta mostrou que o CDP devolve só o texto em linha do nó (o `<section>` com o texto num `<div>` filho deu `[]`); por isso a ferramenta mede o elemento do primeiro texto, e não a âncora.
- **Os dois lados por http:** o caderno por um servidor local, só em 127.0.0.1, com a raiz do site (como o `exportar-direcao.mjs`), compilado antes pelo mesmo `@tailwindcss/postcss` quando o `direcao/caderno.css` existe; o site pelo build servido. O `--base=file://...` é recusado (saída 2).
- **A saída:** o resumo no terminal, `.regua/fidelidade.json` e o código 1 se houver falha. O script `npm run fidelidade` entrou no `base/package.json` (o JSON conferido).
- **Sem dependência nova:** o `playwright`, o `postcss` e o `@tailwindcss/postcss` já estão na base; os dois últimos se importam só quando há o que compilar, para o autoteste rodar com o Playwright apenas.

### 2.2 O autoteste: 24 de 24

`node ferramentas/conferir-fidelidade.mjs --autoteste`, na pasta de rascunho: as páginas sintéticas servidas em memória por dois servidores locais (o caderno e o site), a 1440 × 900 e a 390 × 844. Os desvios se calculam pela tolerância de cada largura (a 60% dela, dentro; ao dobro, fora). Cada caso compara o conjunto exato de falhas e avisos, com o nome da âncora, e não só "reprovou". A saída, como saiu (saída 0, 10,8 s):

```
ok · 1440 × 900 · bate: esperava [], deu []
ok · 1440 × 900 · na-tolerancia: esperava [], deu []
ok · 1440 × 900 · deslocada: esperava [caixa:capa-titulo], deu [caixa:capa-titulo]
ok · 1440 × 900 · fonte-trocada: esperava [familia:capa-titulo], deu [familia:capa-titulo]
ok · 1440 × 900 · tamanho-trocado: esperava [tamanho:capa-titulo], deu [tamanho:capa-titulo]
ok · 1440 × 900 · faltando: esperava [falta:capa-lide], deu [falta:capa-lide]; avisos: esperava [a-mais:outro-nome], deu [a-mais:outro-nome]
ok · 1440 × 900 · repetida: esperava [repetida:capa-titulo], deu [repetida:capa-titulo]
ok · 1440 × 900 · cena-abaixo: esperava [], deu []
ok · 1440 × 900 · cena-sem-origem: esperava [caixa:cena-2, caixa:cena-2-titulo], deu [caixa:cena-2, caixa:cena-2-titulo]
ok · 1440 × 900 · pagina-inexistente: esperava [pagina:-], deu [pagina:-]
ok · 1440 × 900 · caderno sem data-pagina: esperava [nada:-], deu [nada:-]
ok · 1440 × 900 · --par=capa=/bate: esperava [], deu []
  (a letra do título, em "bate": declarada "serif" na tela e "__Titulo_9f3a" no site; desenhada "Times" e "Times")
ok · 390 × 844 · bate: esperava [], deu []
ok · 390 × 844 · na-tolerancia: esperava [], deu []
ok · 390 × 844 · deslocada: esperava [caixa:capa-titulo], deu [caixa:capa-titulo]
ok · 390 × 844 · fonte-trocada: esperava [familia:capa-titulo], deu [familia:capa-titulo]
ok · 390 × 844 · tamanho-trocado: esperava [tamanho:capa-titulo], deu [tamanho:capa-titulo]
ok · 390 × 844 · faltando: esperava [falta:capa-lide], deu [falta:capa-lide]; avisos: esperava [a-mais:outro-nome], deu [a-mais:outro-nome]
ok · 390 × 844 · repetida: esperava [repetida:capa-titulo], deu [repetida:capa-titulo]
ok · 390 × 844 · cena-abaixo: esperava [], deu []
ok · 390 × 844 · cena-sem-origem: esperava [caixa:cena-2, caixa:cena-2-titulo], deu [caixa:cena-2, caixa:cena-2-titulo]
ok · 390 × 844 · pagina-inexistente: esperava [pagina:-], deu [pagina:-]
ok · 390 × 844 · caderno sem data-pagina: esperava [nada:-], deu [nada:-]
ok · 390 × 844 · --par=capa=/bate: esperava [], deu []
autoteste: os 24 casos conferem
```

Os quatro casos pedidos, cada um pelo seu motivo: **a que bate** (`bate`, sem falha, com a família declarada com outro nome e a mesma letra desenhada); **a deslocada além da tolerância** (`deslocada`, só `caixa` no título); **a fonte trocada** (`fonte-trocada`, só `familia` no título, com a caixa fixa para a troca da letra não mover nada); **a âncora faltando** (`faltando`, só `falta` no lide). Os outros oito provam a tolerância por dentro, o tamanho, a repetição, a janela por `data-origem` (e o erro sem ela), a página que não abre, o caderno sem tela ligada e o `--par`.

**O defeito achado no próprio teste.** A primeira rodada deu 4 de 24 errados: o caso `bate` (nas duas larguras e no `--par`) reprovou por `tamanho`, 16 px no site contra 64 px na tela. O defeito era da página sintética, e não da ferramenta: a família `"__Titulo_9f3a", serif`, entre aspas duplas, fechava o atributo `style` do bloco, e o título perdia o tamanho. Corrigido com as aspas simples (e um comentário no caso), a segunda rodada deu 24 de 24. A ferramenta acusou o defeito real da página: antes de acusar o instrumento, conferiu-se a página.

### 2.3 O caminho real, de ponta a ponta

O autoteste serve as páginas da memória; o comando de uso serve o caderno do disco. Para provar esse caminho, uma pasta de rascunho (`.../scratchpad/fidelidade/e2e`) com:
- `direcao/caderno.css` (`@import "tailwindcss"`, o `@font-face` "Titulo do site" com o `app/fontes/titulo.woff2` da base) e `direcao/caderno.html` com três telas: a capa do caderno, sem `data-pagina`; `inicio-capa` → `/`, com três âncoras; `consulta` → `/consulta`;
- um "site" servido pelo `python3 -m http.server`, em 127.0.0.1:3631: a página `/` com a mesma fonte sob o nome `"__Titulo_8c1e2a"` (como o `next/font`), o cabeçalho preso (`sticky`) e o título 2 px à direita e 4 px abaixo; a `/consulta` com o arquivo da fonte em 404.

| Rodada | O resultado | Saída |
|---|---|---|
| 1 | `inicio-capa` aprova (a letra desenhada "Fredoka Light" dos dois lados, sob os dois nomes); `consulta` reprova por `familia`: "a letra desenhada é 'Times' no site e 'Fredoka Light' na tela (declaradas: '__Titulo_8c1e2a' e 'Titulo do site')". O `caderno.compilado.css` gerado (5.316 bytes) e o `.regua/fidelidade.json` gravado | 1 |
| 2 | `--tela=inicio-capa`: "APROVA: 1 tela(s), cada âncora na caixa da tela (±28,8 px na horizontal, ±18 px na vertical)" | 0 |
| 3 | `--base=file:///tmp`: recusado, "o site se confere pelo build servido, por http" | 2 |
| 4 | O título da `/` a 50 px abaixo: "(caixa) a caixa se afasta da tela: y +50,0 px (a tolerância: 28,8 px na horizontal, 18,0 px na vertical)" | 1 |

### 2.4 A documentação

| Arquivo · seção | Antes | Depois |
|---|---|---|
| `03-da-identidade-ao-codigo.md`, "Atualizado em" | A integração 5 | Acrescida a integração 6: a ferramenta, com autoteste |
| idem, seção 0, "As telas-chave, no caderno" | "um `data-ancora` em cada bloco [...]" | Acrescido: cada nome uma vez por tela e por página; o `data-pagina` em cada tela-chave e o `data-origem` na tela de cena mais abaixo; as páginas do caderno que não são tela de página não o levam |
| idem, seção 1, item 8 | "**O esboço da conferência das âncoras** [NV: não testado num site completo; a criar como ferramenta, `ferramentas/conferir-fidelidade.mjs`, quando o primeiro site o usar]", com o esboço em JS | **A conferência das âncoras:** a ferramenta, com os comandos (`npm run fidelidade`, `--tela`, `--celular`, `--autoteste`), o que faz, o que reprova e avisa, a família desenhada, o teste de 08.11.2026. A marca [NV] saiu. O bullet "as âncoras" do item cita o `npm run fidelidade` |
| `base/ferramentas/README.md` | — | A linha do `conferir-fidelidade.mjs`, depois do `exportar-direcao.mjs` |
| `base/README.md`, "A escala, a grade e as ferramentas da direção" | — | O parágrafo da fidelidade, com a integração 6 |
| `base/package.json` | — | `"fidelidade": "node ferramentas/conferir-fidelidade.mjs"` |
| `01-roteiro-da-sessao.md`, N4, item 1 | "um `data-ancora` em cada bloco" | Acrescido o `data-pagina` em cada tela-chave (e o `data-origem`) |
| idem, N6, itens 6 e 8 | "a conferência de fidelidade das âncoras (`03-da-identidade-ao-codigo.md`, seção 1, item 8)"; "a fidelidade e a escala sem falha" | Com o comando: `node ferramentas/conferir-fidelidade.mjs --base=http://localhost:3100 --tela=<cada tela da página>`, e todas as telas na porta da mesa |
| `claude/commands/construir.md`, item 6 | A remissão ao `03` | Com o comando |
| `claude/commands/direcao-de-arte.md`, as telas | "um `data-ancora` em cada bloco" | Acrescido o `data-pagina` em cada tela-chave |
| `04-construcao.md`, seção 2 | "a fidelidade às âncoras e a escala (`conferir-escala` [...])" | A fidelidade com o comando próprio (`--tela=equipe`) e a escala com o dela |
| `esteira/04-direcao-de-arte.md`, passo 6.1 | "Cada bloco leva um `data-ancora`, que o site repete." | Acrescido o `data-pagina` de cada tela-chave, que a conferência de fidelidade mede na construção |

**O roteiro e o ciclo de QA.** Nenhum dos dois citava a conferência de fidelidade como pendente ou futura: o roteiro a mandava rodar remetendo ao `03` (agora com o comando), e o `qualidade/14-ciclo-de-qa.md` não a cita. Os registros datados que a davam como pendente (`2026-11-08-integracao-1-processo.md`, "Não testados"; `2026-11-08-integracao-5-codigo.md`, seções de pendências) ficam como estão: são registro, e esta integração os resolve.

### 2.5 O que não se testou

- **Um site do kit com um caderno aprovado de verdade:** nenhum existe ainda. O `next/font` se simulou com um `@font-face` de nome gerado; a hidratação do React, que pode mover blocos depois do `load`, tem a espera de 300 ms (`--espera`), não medida num site real.
- **O `--celular` contra um `caderno-celular.html` de verdade:** o autoteste roda a 390 × 844, com o toque ligado nos dois lados, mas o caderno do celular ainda não existe em nenhum site.
- **O cabeçalho fixo em janela de cena (`data-origem`)** num site real: o preso (`sticky`) se mediu na primeira janela do teste de ponta a ponta, e não numa cena rolada.

---

## 3. A porta branda: o teste com o público

| Arquivo · seção | Antes | Depois |
|---|---|---|
| `esteira/04-direcao-de-arte.md`, passo 6.3, "A privacidade e a lei" | "Quem convida as cinco pessoas o condutor decide; sem as cinco, o caderno diz que o teste não se fez, e a aprovação é do condutor." | "Quem convida as cinco pessoas o condutor decide." E o bloco novo **"Sem acesso ao público"** (REVISTO): o teste continua opcional quando não há como chegar ao público, mas o caderno registra (1) o motivo, com a data e o que se tentou, (2) o que o substituiu, com o resultado (os cinco segundos e as palavras com pessoas de fora do projeto que não são do público, ditas como tal; as perguntas que o cliente mais recebe, respondidas pelas telas; a leitura do sócio de vendas), (3) o que ficou sem medir e quando se mede. **"O júri simulado não substitui o teste por inteiro":** os críticos medem o nível contra o júri do Awwwards, e não a reação de quem tem a dor; os cinco segundos, as palavras e a pergunta da dor ficam sem medida própria. A aprovação é do condutor, com o registro à vista |
| idem, passo 6.4, critério 11 | "**O público** nos limites do passo 6.3 (ou o registro de que o teste não se fez)." | "[...]; ou, sem acesso ao público, o motivo e o que o substituiu, registrados no caderno pelo passo 6.3." |
| idem, seção 7 | "[...] ou o registro de que o teste com o público não se fez." | "[...]; ou, sem acesso ao público, o motivo, o que o substituiu e o que ficou sem medir, no caderno." |
| `esteira/modelos/identidade.md`, seção 7 (a linha da medida) e seção 8 (critério 11) | "[...] ou o registro de que o teste não se fez" | O motivo, o que o substituiu (com o resultado) e o que ficou sem medir; "O júri simulado não o substitui por inteiro" |
| `01-roteiro-da-sessao.md`, o fecho da etapa 4, item 1 | O teste e o júri, sem o caso sem acesso | Acrescido o registro e a frase do júri que não o substitui |
| `esteira/01-processo.md`, etapa 4, item 6 | Idem | Acrescido o motivo e o substituto |
| `claude/commands/direcao-de-arte.md`, item 7 | Idem | Acrescido o registro e o júri que não o substitui |

**O que não mudou:** os limites do teste (quatro de cinco nos cinco segundos, três de cinco palavras, a mediana 6 da dor) e o do júri simulado (7,5 de média, nenhum critério abaixo de 7), que ficam com o condutor; a régua de cor, que continua em aviso (a calibração).

---

## 4. Os arquivos mudados

- **A ferramenta:** `base/ferramentas/conferir-fidelidade.mjs` (nova), `base/ferramentas/README.md`, `base/README.md`, `base/package.json`.
- **A voz e a fidelidade na esteira:** `esteira/00-principios.md`, `esteira/01-processo.md`, `esteira/04-direcao-de-arte.md`, `esteira/10-texto-e-conteudo.md`, `esteira/14-funcionalidades/README.md`, `01-base-de-todo-site.md`, `06-presenca.md`, `esteira/nichos/README.md` e os doze nichos (`academia`, `advocacia`, `barbearia`, `construcao`, `imobiliaria`, `medicina`, `nutricao`, `odontologia`, `oficina`, `pet-shop`, `psicologia`, `restaurante`), `esteira/modelos/identidade.md`, `claude-do-projeto.md`, `conteudo.md`, `esteira/99-rastreabilidade.md` (a linha da integração 6 na seção 17).
- **A qualidade:** `qualidade/02-regua.md`, `qualidade/10-conteudo-normas-e-texto.md`, `qualidade/11-design-e-anti-ia.md`, `qualidade/modelos/relatorio-de-qa.md`, `qualidade/regua/sondas.mjs` (só o comentário).
- **O roteiro, a ponte e os comandos:** `01-roteiro-da-sessao.md`, `03-da-identidade-ao-codigo.md`, `04-construcao.md`, `claude/commands/conteudo.md`, `construir.md`, `direcao-de-arte.md`.
- **O resto:** `modulos/README.md`, `exemplo/ROTEIRO.md`, `exemplo/README.md`; este registro.
