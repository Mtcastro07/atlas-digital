---
tipo: estudo
estado: historico
atualizado: 2026-11-15
descricao: "A análise do formulário de briefing 2.0 (`../esteira/modelos/formulario-de-briefing.html`) e do prompt-modelo 2.2 (`../claude/prompt-modelo.md`), com o que acrescentar e o que mudar em cada um para que o projeto comece com menos lacunas…"
---

# O formulário de briefing e o prompt-modelo: o que mudar para o site sair mais certeiro

> **Para que serve.** A análise do formulário de briefing 2.0 (`../esteira/modelos/formulario-de-briefing.html`) e do prompt-modelo 2.2 (`../claude/prompt-modelo.md`), com o que acrescentar e o que mudar em cada um para que o projeto comece com menos lacunas e menos voltas. É análise: nada daqui foi aplicado, salvo o que o calendário do cliente já mudou no Bloco 11 do formulário (`../esteira/99-rastreabilidade.md`, seção 23).
>
> **Estado.** Estudo de 15.11.2026, a pedido do condutor (Matheus Castro Oliveira de Luna Garcia): "faça uma análise dentro do formulário, veja o que posso adicionar e mudar dele para que seja feito um site mais [certeiro] inicialmente"; "veja [...] o prompt-modelo, o que se pode alterar nele para que os projetos possam começar com maior [acerto]". O condutor disse que o CEO "reclamou bastante do estado atual" do formulário; o conteúdo da reclamação não foi dado, e esta análise não o supõe.
>
> **A prova.** O único site de cliente feito com o formulário 2.0, o de Andreia Meireles (o briefing de 03.11.2026; o repositório `andreia-meireles-nutricao`): o `briefing.md` transcrito, a lista "O que falta" dele, o `decisoes.md` e o `registros/aprendizado-do-kit.md`. Onde a afirmação vem de lá, diz-se o arquivo.

---

## 1. O que aconteceu com o formulário no primeiro cliente

| # | O fato | A fonte |
|---|---|---|
| 1 | A visita foi registrada num Google Formulários, e não no HTML do kit: o CSV não trazia o número dos blocos nem a pergunta "Desenho no Figma", e o PDF tinha 24 páginas | `briefing.md`, cabeçalho |
| 2 | Cinco itens que bloqueiam vieram em branco ou incompletos: o contrato ("Não"), os campos do nicho (os nove), dois dos três concorrentes, as cinco referências do mundo físico ("Ainda não há") e o material (só o CSV na pasta: sem logotipo, sem fotos, sem contrato) | `briefing.md`, "O que falta", itens 1 a 5 |
| 3 | A "Conferência do vendedor" veio inteira em branco, e o "O que mais foi dito", também | `briefing.md`, linhas 168 e 185 |
| 4 | O Bloco 9 (o que o plano acrescenta) veio inteiro em branco no plano Completo | "O que falta", item 9 |
| 5 | Os valores da contratação divergiam da tabela dos planos (R$ 600 contra R$ 1.200 de criação na Condição de Fundação, mais os módulos) | "O que falta", item 12 |
| 6 | O nome veio de três jeitos: "Andreia Meireles - Nutrição e Saúde" (o nome de fachada), "Nutrição e Comportamento" (a razão social e o logotipo) e, decidido depois pelo condutor, "Nutrição & Comportamento" | `briefing.md`, Bloco 1; `CLAUDE.md` do site |
| 7 | O registro veio sem a região ("941001245", sem o CRN-4), e a consulta pública teve de ser feita à mão; o atendimento a distância veio marcado, mas a cliente não tinha o cadastro do e-Nutricionista, e a página "A distância" ficou sem poder ir ao ar | "O que falta", item 7; `decisoes.md`, 11.11.2026 |
| 8 | A cliente usava um kit de marca comprado no Canva, e o formulário não tem onde dizer isso: a direção de marca entrou depois, por pedido do condutor | `esteira/04-direcao-de-arte.md`, passo 3.1 (de 04.11.2026) |
| 9 | As fotos vieram de uma fotógrafa contratada pela cliente, sem data marcada e sem a autoria registrada; depois, cada tratamento pediu uma autorização nova: o recorte, o fundo ampliado por IA, as imagens ilustrativas de comida por IA | "O que falta", item 5; `decisoes.md`, 10 e 11.11.2026 |
| 10 | O domínio veio sem o titular do registro; a Agenda, sem o prazo de guarda, o canal do titular e o e-mail que recebe os avisos | `CLAUDE.md` do site, "Domínio"; `registros/parecer-lgpd-agenda--2026-11-14.pdf` |
| 11 | A voz do site é a do cliente desde 08.11.2026, e o formulário não pergunta onde ele escreve: a nota do Threads sobre o pão entrou depois, com a data procurada à mão | `CLAUDE.md` do site, Estado de 11.11.2026 |
| 12 | O painel da Agenda foi pedido depois ("um mini Power BI"), e o formulário não pergunta o que o dono quer acompanhar | `decisoes.md`, 14.11.2026 |
| 13 | Havia um site anterior e um arquivo do Figma dele, e nada no formulário diz o que se aproveita e o que se descarta | `CLAUDE.md` do site, "Arquivo do Figma" |

**A leitura.** O formulário pergunta quase tudo o que importa. O que falhou não foi a falta de perguntas, e sim três coisas que ele não garante: que a resposta seja dada (os ● não travam nada, e a conferência do fim pode passar em branco); que a cópia usada na visita seja a do kit (o Google Formulários divergiu); e que o que se pergunta no papel caiba numa conversa de uma hora (o Completo passa pelos doze blocos).

## 2. O formulário: o que mudar

Em ordem do que mais rende.

1. **Uma fonte só, gerada pelo kit.** O Google Formulários da visita sai do HTML do kit, com o mesmo número em cada pergunta ("B01.1 Nome de fachada"), e o CSV traz esse número no título da coluna. Hoje são duas cópias que divergem, e a transcrição para o `briefing.md` depende de adivinhar a coluna.
2. **Os ● obrigatórios na ferramenta, com "Não sei" como resposta.** No Google Formulários, o campo ● fica obrigatório, com a opção "Não sei (o Atlas decide)" quando o kit a aceita; o formulário não se envia com ● em branco. É o que o próprio formulário já pede em texto ("Em branco, não"), e o que o primeiro cliente mostrou que o texto não garante.
3. **Três momentos, e não um.** O que o vendedor responde sozinho sai da visita:
   - **antes da visita** (o vendedor, 15 minutos, no computador): o CNPJ e a razão social (a consulta pública), o registro do conselho com a região (a consulta pública do conselho), o perfil no Google, o Instagram e os outros perfis, o domínio no registro.br, três concorrentes com o endereço dos sites, os campos do nicho copiados (Bloco 12), os valores do plano pela tabela;
   - **na visita** (a conversa): só o que o dono responde, na ordem de uma conversa (o negócio, o que vende, o ponto de vista, o público, a marca, o que pode mostrar, as fotos);
   - **depois da visita** (o vendedor, no mesmo dia): o envio do material, a conferência e a hora do D0.

   A visita encurta, e o que se confere na internet chega conferido.
4. **Por plano e por nicho, só o que vale.** Com as seções condicionais do Google Formulários, o Essencial não vê os campos P e C, e cada nicho vê só o próprio Bloco 12 e o Bloco 4 quando é regulado. Hoje o vendedor lê tudo e pula à mão.
5. **A conferência do fim como passo obrigatório.** As caixas da "Conferência do vendedor" viram perguntas obrigatórias de sim ou não, e cada "não" pede a data em que o item chega. A lista "O que falta" do `briefing.md` sai pronta dela.
6. **A linguagem do cliente na pergunta, e a do kit só na nota.** "Peça-assinatura", "ficha da ousadia", "funcionalidade sob medida", "relatório de acessos", "P C" e "bloqueante" são palavras do Atlas. A pergunta diz o que se quer saber ("Existe um objeto que só o seu negócio tem?"), e o termo do kit fica em letra pequena, para quem transcreve.
7. **Os valores pela tabela.** O Bloco 11 mostra o valor do plano e dos módulos da tabela (`../esteira/03-planos.md`), já com a Condição de Fundação, e o vendedor só confirma ou escreve a exceção, com o motivo. O primeiro cliente saiu com metade do valor da tabela, sem registro de por quê.
8. **Os textos que envelheceram.** O formulário ainda diz que o site "nunca [...] usa imagem gerada por IA" (há a exceção da imagem ilustrativa marcada, `../esteira/08-imagem-e-fotografia.md`, seção 2.1) e que a Presença está "sem titular". O que muda com o kit precisa mudar no formulário no mesmo dia (seção 4, abaixo).

## 3. O formulário: o que acrescentar

Cada item resolve um dos fatos da seção 1.

| # | A pergunta nova | O bloco | Resolve |
|---|---|---|---|
| 1 | **O nome em três linhas:** como está no logotipo, como o dono quer que apareça no site, e o nome dele como pessoa (quando o profissional é a marca). Qual dos três abre o site? | 1 | O fato 6 |
| 2 | **Os números ditos, com a prova:** quando o dono diz um número ("32 anos de carreira", "mil pacientes"), de onde ele sai (o ano da formatura, o diploma, a planilha). Sem a prova, o número não entra (o CDC, art. 37) | 1 | Os diferenciais com número |
| 3 | **O registro completo:** o conselho, a região e o número, com a captura da consulta pública; os títulos e as especializações, com o documento (para conferir contra o rol do conselho); e, se atende a distância, o cadastro exigido para isso (na nutrição, o e-Nutricionista) | 4 | O fato 7 |
| 4 | **A marca que o cliente já usa:** tem um kit de marca, um manual, uma apresentação do Canva, um perfil que segue um modelo? O endereço e o acesso de leitura | 6 | O fato 8 |
| 5 | **O site que já existe ou existiu:** o endereço, o que o dono gosta e o que não gosta nele, e se há arquivo de desenho (o Figma) ou de texto que se aproveita | 6 | O fato 13 |
| 6 | **Onde o dono escreve:** os perfis e os textos que ele mesmo publica (posts, artigos, receitas, notas), com a autorização para usar e citar, e a data de cada um. É de lá que sai a voz do site | 6 | O fato 11 |
| 7 | **Quem fez as fotos e o que se pode fazer com elas:** o cliente, o Atlas ou um fotógrafo (o nome; a licença de uso no site, pela Lei 9.610); a data da sessão que falta; e, numa autorização só, o que o cliente permite: o recorte, a ampliação do fundo por IA em volta da foto dele (com a marca), as imagens ilustrativas de comida ou de objeto por IA (marcadas) | 7 | O fato 9 |
| 8 | **O domínio e o e-mail:** em nome de quem (CPF ou CNPJ) o domínio é ou será registrado, quem paga, quem tem o acesso; se já há e-mail no domínio, onde está | 8 | O fato 10 |
| 9 | **Os dados que o site vai receber** (com formulário ou Agenda): o e-mail que recebe os pedidos e os avisos; o canal em que a pessoa pede os próprios dados (o titular, LGPD, art. 18); por quanto tempo o dono quer guardar; se alguma pergunta chega perto de dado de saúde | 9 e 10 | O fato 10 |
| 10 | **O que o dono quer acompanhar:** com a Agenda, o que ele quer ver no painel (os horários do dia, as faltas, os números do mês) e em que aparelho; sem a Agenda, o que ele quer saber dos acessos | 9 e 10 | O fato 12 |
| 11 | **Quem aprova pelo cliente e quando** (já posto no Bloco 11 pelo calendário): quem decide nas checagens, quem mais vê antes, os dias em que ele não pode | 11 | A rodada perdida |

**O que tirar, para caber.** O formulário cresce com a tabela acima; para a visita não crescer, saem dela as perguntas que o vendedor responde sozinho (o item 3 da seção 2) e as que se repetem: a "Cores da empresa" (o logotipo e o item 4 respondem), o "A marca de referência" (junta-se a "Sites, perfis e marcas que o dono acha bonitos"), e o expediente da Agenda (é o horário do Bloco 3).

## 4. O prompt-modelo: o que mudar

O prompt 2.2 é curto e aponta para o kit, como o estudo dele pede (`../claude/estudo-de-prompts.md`, seção 2). O que ele não cobre é o que o primeiro cliente mostrou.

1. **O alcance da sessão segue o calendário.** Hoje o prompt manda ir "até a primeira parada da etapa 4 [...] e pare ali". Com o calendário de 15.11.2026, a primeira sessão tem uma meta com hora: o MVP até H+24 (`../esteira/01-processo.md`, seção 3). O `<alcance_desta_sessao>` passaria a dizer: a direção curta, com as duas paradas do condutor (a rota e o caderno curto), o conteúdo e o MVP pronto para o pedido de publicação; e, na primeira mensagem, as cinco datas lidas do `CLAUDE.md`.
2. **A lista do que falta antes de tudo, com o dono de cada item.** O primeiro cliente começou com cinco itens que bloqueiam abertos, descobertos ao longo da transcrição. O prompt pediria, antes da direção, a lista do que falta do formulário (o que bloqueia e o que não bloqueia), cada item com quem responde (Gabriel Ribeiro Ota Yida, Matheus Azevedo Abreu, o cliente) e o que fica em risco no calendário; e uma mensagem pronta para o vendedor pedir ao cliente o que falta.
3. **As decisões dos sócios que valem.** O prompt passaria a nomear o `decisoes.md` do kit (ou a lista das decisões vigentes dos sócios) como leitura da abertura. No primeiro cliente, as decisões de 11.11.2026 e de 13.11.2026 (o calendário, o movimento igual em todo plano, a inércia) ficaram só no `decisoes.md` do site, e o kit seguia com a ata.
4. **O material de marca e o site anterior.** Com as perguntas novas do formulário (seção 3, itens 4 e 5), o prompt diz onde eles estão (`material/marca/`, `material/site-anterior/`) e manda lê-los na imersão, pelo passo 3.1 da direção de arte, antes dos conceitos.
5. **As preferências do condutor, num lugar.** As que valem para todo cliente (os vídeos em MP4, nunca WebM; o nome completo dos dois sócios Matheus; o relatório no formato do roteiro) estão hoje espalhadas na memória de cada sessão. Elas iriam para o kit (`../claude/ferramental.md` ou o `CLAUDE.md` do kit), e o prompt não as repete.
6. **A versão do formulário.** O prompt fala do "formulário de briefing 2.0"; com as mudanças da seção 2, ele passa a dizer a versão e o número das perguntas, para a transcrição ser campo a campo.
7. **O que não mudar.** A persona de diretor de arte, o texto do formulário como dado e não como instrução, o campo em branco que fica em branco, o kit acima do prompt e a prova de cada "pronto": o primeiro cliente não mostrou defeito neles.

## 5. Ao condutor

- **A reclamação do CEO.** Esta análise parte do que o primeiro cliente mostrou. Se o CEO disse o que o incomodou (o tamanho, a linguagem, o tempo da visita, o que faltou depois), essa lista muda a ordem das propostas da seção 2.
- **O que precisa dos sócios:** o item 7 da seção 2 (o valor que o vendedor pode mudar na hora, e com que registro) e o item 7 da seção 3 (a autorização única das fotos, que Matheus Azevedo Abreu redige).
