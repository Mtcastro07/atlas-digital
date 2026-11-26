---
tipo: regra
estado: vigente
atualizado: 2026-11-15
descricao: "O que se levanta no estabelecimento do cliente, campo por campo, com o motivo de cada um; o que varia por plano, por módulo e por nicho; e o que interrompe a produção."
---

# 02 · O briefing

> **Para que serve.** O que se levanta no estabelecimento do cliente, campo por campo, com o motivo de cada um; o que varia por plano, por módulo e por nicho; e o que interrompe a produção. O modelo para preencher está em `modelos/briefing.md`.
>
> **Origem.** O formulário de briefing v1.0 (`comercial/atlas--formulario-briefing.html`, no repositório do Atlas), corrigido e ampliado em 08.10.2026:
> - **Acréscimos:** os campos que a produção exige e o formulário não tinha — razão social e CNPJ, registro profissional, o que o negócio não faz, prazo de resposta (setembro de 2026) — e os campos da direção de arte (adjetivos, referências do mundo físico, concorrentes para o teste de unicidade).
> - **Retiradas:** o depoimento (vedado em vários conselhos e, nos outros, prova que o Atlas não confere) e o módulo "Conteúdo" e o e-mail profissional, de vigência indefinida.
> - **Valores que mudaram:** a duração de 20 a 30 minutos do formulário v1.0 passa a 30 minutos no Essencial, 45 no Profissional e 1 hora no Completo (`03-planos.md`, seção 10; RATIFICADO); e o "mínimo de seis fotos" do v1.0 passa a "no mínimo três por categoria do nicho" (Bloco 7; padrão de design de 08.10.2026), que com duas ou mais categorias já passa de seis.
>
> **A folha impressa.** Desde 03.11.2026, o formulário 2.0 (`modelos/formulario-de-briefing.html`) leva estes campos para a visita, com a numeração do modelo; ele substitui o v1.0, que ainda pedia depoimento, e-mail profissional, o módulo "Conteúdo" e o mínimo de seis fotos, e não tinha o CNPJ, o registro do conselho, a direção de arte, os campos de plano, de módulo e de nicho (`99-rastreabilidade.md`, seção 13).
>
> **Estado.** RATIFICADO em 08.10.2026; os campos bloqueantes vêm da ESTEIRA v2.1 (II.1) e do formulário v1.0. **Revisto em 08.11.2026, pelo condutor** (a reforma da esteira: `00-principios.md`, seção 7.1): o Bloco 6 ganhou o ponto de vista do dono, o objetivo da marca, o público e a dor, a sensação, a marca de referência e o que pode ser mostrado, que alimentam a direção de arte; os sites que o dono acha bonitos entram no quadro de referências; as fotos e o logotipo chegam em arquivo original; e os prazos contam da direção de arte (seção 1).

---

## 1. Como se faz

- **Quem preenche é o vendedor**, conversando com o dono, no estabelecimento. Nunca se entrega o formulário para o cliente responder depois: ele não responde, e o prazo morre esperando.
- **Duração:** 30 minutos no Essencial, 45 no Profissional, 1 hora no Completo, mais as fotos. É conversa, não interrogatório: as perguntas são o roteiro.
- **Campos com ● são bloqueantes:** sem eles o site não sai, e a visita não termina sem eles.
- **"Não sei" é resposta útil:** significa que o Atlas decide. O que não pode é ficar em branco.
- **Fotos e logotipo chegam no mesmo dia, em arquivo original.** No Essencial, o cliente envia as fotos, orientado pelo protocolo na visita; no Profissional e no Completo, o sócio do briefing as faz no local (`03-planos.md`, seção 2; decisão do usuário de 08.10.2026). As fotos e o logotipo chegam como arquivo original, por link ou pelo WhatsApp como Documento, nunca pela galeria do aplicativo de mensagem, que reduz a imagem, e passam pela conferência do recebimento no mesmo dia (`ferramentas/conferir-fotos.mjs`; `08-imagem-e-fotografia.md`, seção 6). "Depois eu mando" é a causa número um de atraso. **Objetivo:** a direção de arte parte das fotos (`04-direcao-de-arte.md`, passo 1); a foto que chega reduzida limita o tamanho em que ela pode aparecer, e o site de 08.11.2026 saiu com originais de 1.280 px (`../estudos/2026-11-08-imagem-e-qualidade.md`, seção 2.6).
- **O relógio começa** quando o briefing completo, as fotos e o logotipo em arquivo original e o contrato chegam ao grupo: é o D0 do calendário do cliente (DECIDIDO pelos três sócios em 11.11.2026; fixado em 15.11.2026: `01-processo.md`, seção 3). Dele saem, em dias corridos, o MVP no D+1, a primeira checagem no D+5, a segunda no D+10 e a entrega final no D+15. Faltando material, ou chegando reduzido, anota-se a hora em que chegou o original, e o calendário conta dela.

---

## 2. Os campos

Cada campo traz **por que** existe. As marcas [E], [P] e [C] indicam os campos que só valem num plano.

**Os campos do nicho.** Além destes, cada ramo tem os seus: a linha "**No briefing, bloqueante neste nicho**" de `nichos/<nicho>.md`, seção 4 (no modelo, a seção 12). **Objetivo:** sem eles, o briefing sai completo e a produção para na etapa de conteúdo — a calculadora sem o consumo por m², a grade sem as vagas, a página do imóvel sem a autorização do proprietário.

### Bloco 1 · O negócio

| Campo | Pergunta | Por quê |
|---|---|---|
| ● **Nome de fachada** | Como o senhor quer que apareça escrito no site? | É o nome que o visitante procura; pode diferir do nome no CNPJ, e vale o de fachada |
| ● **Razão social e CNPJ** (ou CPF do profissional) | — (do contrato) | O rodapé e o aviso de privacidade os exigem em todo site de cliente, na leitura cautelosa do Decreto 7.962/2013, art. 2º (`17-conformidade-e-normas.md`, seção 3.1) [V]; nos regulados, o registro do conselho os acompanha |
| ● **Atividade, nas palavras do dono** | Se alguém pergunta na rua o que o senhor faz, o que responde? | É daqui que sai a frase de abertura do site: com as palavras dele, não com as de um gerador |
| ● **Três diferenciais específicos** | Por que um cliente compra aqui e não na concorrência? | Insistir até três respostas **específicas**: "atendimento" não serve, mas "o mesmo barbeiro há 30 anos" serve. A especificidade é o calor do texto |
| **História** | Há quanto tempo está aberto? Como começou? | Vira a página "A casa" ou "Sobre"; negócio de família ou com mais de dez anos é argumento forte no comércio local. **O ano é fato e aparece uma vez** |
| **Cliente típico** | Quem é a maior parte dos seus clientes? | Define o tom e o que o site responde antes do contato |
| ● **Modelo de negócio** | De bairro ou de alto padrão? Carteira curada ou volume? | **A convenção segue o modelo de negócio, não o ramo:** uma imobiliária de bairro não se desenha como uma de luxo (setembro de 2026) |

### Bloco 2 · O que vende

| Campo | Pergunta | Por quê |
|---|---|---|
| ● **Três a seis serviços ou produtos, com o que cada um compreende** | Quais são os principais? E o carro-chefe? O que entra em cada um? | Serviços **nomeados** ("O Clássico", "A Navalha"), nunca "Corte 1, Corte 2"; o que cada um compreende responde a dúvida antes do contato. Se vende centenas de itens, agrupar por categoria |
| ● **O que o negócio NÃO faz** | Tem alguma coisa que pedem e o senhor não faz? | **Ausências declaradas** poupam o contato inútil e dão confiança (setembro de 2026) |
| **Duração de cada serviço** (● quando o arquivo do nicho a exige na página de valores: `nichos/<nicho>.md`, seção 4) | Quanto tempo leva? | No agendamento e no nicho de saúde, a duração substitui o preço quando o preço é vedado |
| **Preços** (● quando o arquivo do nicho os exige: no pet shop, a tabela por porte e pelagem) | O senhor quer que apareçam preços? | Preço atrai quem já quer comprar, mas obriga a atualizar. **Vedado** na odontologia e na advocacia; na medicina, só da consulta; na psicologia, só sem moldura promocional (`nichos/`) |
| **Entrega e pagamento** | Entrega? Até onde? Quais formas de pagamento? | O que mais falta em site de comércio local, junto com o horário |

### Bloco 3 · Contato e localização

| Campo | Pergunta | Por quê |
|---|---|---|
| ● **WhatsApp que atende de verdade** | Qual número responde? | É a ação principal na maior parte dos nichos; o vínculo leva a mensagem pronta (`14-funcionalidades/01-base-de-todo-site.md`) |
| **Telefone fixo** | Se houver | `tel:` na primeira tela, para quem prefere ligar |
| ● **Endereço completo, com CEP e ponto de referência** | Conferir no mapa ainda na visita | Nome, endereço e telefone, iguais em todo lugar, são o núcleo do negócio local na busca |
| ● **Horário**, dia a dia | Segunda a sexta, sábado, domingo, feriado. Fecha para almoço? | O "fecha para almoço" é a informação que mais falta; o horário também alimenta o "aberto agora" e os dados estruturados |
| ● **Prazo de resposta ao contato** | Em quanto tempo o senhor responde uma mensagem? | **O site publica o prazo**, e ele precisa ser cumprido: é barato, verificável, e nenhum concorrente o declara (setembro de 2026; NN/g [V]) |
| **E-mail** | Se houver | Para o formulário [P][C] e o aviso de privacidade |
| **Redes sociais** | Instagram, Facebook | Vínculo no rodapé; nunca incorporar o feed (pedido externo) |
| **Perfil no Google** | Já tem cadastro? Aparece na busca pelo nome? | Testar na hora, no celular. Se não aparece, é argumento para o módulo Presença, que só se oferece com o titular da função confirmado pelos sócios (`14-funcionalidades/06-presenca.md`) |

### Bloco 4 · Registro e norma (nichos regulados)

| Campo | Por quê |
|---|---|
| ● **Conselho e número de registro** do profissional (CRN, CRO, CRP, CRM com RQE para especialidade, CREF, CRECI, OAB, CRMV) | Obrigatório exibir em vários conselhos; a ESTEIRA de setembro mediu que a credencial sumia do cabeçalho no celular em onze de doze demos |
| ● **Responsável técnico** (clínica, pet shop com veterinário, estabelecimento de saúde) | O CFM e o CFMV exigem o nome e o registro do responsável nos anúncios (`nichos/`) |
| **Atendimento a distância** (saúde, psicologia) | Na psicologia, regulado pela CFP 09/2024 [FU]; muda a estrutura da página |

### Bloco 5 · O que o site precisa fazer

| Campo | Pergunta | Por quê |
|---|---|---|
| ● **Ação principal (uma só)** | Quando alguém entrar, o que o senhor quer que faça? | Chamar no WhatsApp, ligar, ir até a loja, pedir orçamento, marcar horário: **uma**, que vira a ação da primeira tela |
| **O problema de hoje** | O que o senhor perde por não ter site? | Com as palavras dele: serve ao texto e lembra o valor na renovação |
| ● [P][C] **Três concorrentes locais** | Quem são? Algum tem site? | O teste de unicidade do Profissional e do Completo compara o site com eles (`04-direcao-de-arte.md`, passo 9). No Essencial, útil para o texto e não bloqueante. Num exemplo fictício, não se aplica: o teste compara com os outros exemplos e com as referências do nicho (seção 8 do arquivo do nicho) |
| **Sites, perfis e marcas que o dono acha bonitos** | Existe algum site, perfil ou marca, de qualquer ramo, que o senhor ache bonito? Por quê? | Entram no quadro de referências da direção, com o que se tira de cada um (`04-direcao-de-arte.md`, passo 3.2); nunca como modelo a copiar. Se não souber, pular |

### Bloco 6 · Direção de arte

| Campo | Como perguntar | Por quê |
|---|---|---|
| ● **Três adjetivos da marca**, por pares de opostos | "O senhor diria que aqui é mais tradicional ou mais moderno? Mais sóbrio ou mais caloroso? Mais popular ou mais exclusivo? Mais técnico ou mais acolhedor?" | Os adjetivos são a base dos style tiles (Warren, *Style Tiles*) [V] e do caráter da escala tipográfica (`05-tipografia.md`, seção 6.0); perguntados por opostos, saem respostas que se usam |
| ● **O que é do ofício e do lugar** | Fotografar: o letreiro, a fachada, os materiais, as ferramentas, o uniforme, a embalagem, o cardápio impresso | As **referências do mundo físico** (mínimo cinco) dão a matéria da identidade; a direção sai delas, do quadro de referências premiadas e do repertório de inspiração, montados no mesmo momento (`04-direcao-de-arte.md`, passos 3 e 3.2; `22-repertorio.md`) |
| **Cores da empresa** | Tem cores? Quais? | Se há logotipo, as cores saem dele; se não há, o Atlas propõe |
| **O que o dono não quer** | Tem alguma cor, estilo, palavra ou imagem que o senhor não quer de jeito nenhum? | Evita uma rodada inteira |
| ● **O ponto de vista do dono** | "O que o senhor pensa sobre o seu ofício que gostaria que todo cliente soubesse? O que faz diferente dos outros? De que mais se orgulha?" | É a origem do conceito da direção (`04-direcao-de-arte.md`, passo 1) |
| ● **O objetivo da marca** | "Daqui a dois anos, como o senhor quer que falem do seu negócio? Que cliente o site precisa trazer, e qual o senhor prefere não atrair?" | Dele sai a tarefa de cada tela-chave (`04-direcao-de-arte.md`, passo 1.1) |
| ● **O público e a dor** | "Quem procura o senhor: o que já tentou antes? Que dúvida ou medo traz na primeira conversa? O que procura na internet e não acha? Por onde chega, e o que o faz desistir?" | É o critério da atratividade, medido antes do código (`04-direcao-de-arte.md`, passo 6.3) |
| **A sensação** | "Que três palavras o senhor quer que a pessoa sinta ao abrir o site?" (depois dos pares de opostos) | Entram na lista de palavras do teste com o público (`04-direcao-de-arte.md`, passo 6.3) |
| **A marca de referência** | "Que marca, de qualquer ramo, tem o jeito que o senhor gostaria de ter?" | Vai para o quadro de referências (`04-direcao-de-arte.md`, passo 3.2) |
| ● **As perguntas práticas que mais ouve** (desde 10.11.2026) | "O que o cliente pergunta antes de marcar ou de comprar? Quanto tempo leva, o que precisa levar, como funciona a primeira vez, onde estaciona, o que acontece depois?" | Viram texto, como respostas com fato e origem no briefing (`10-texto-e-conteudo.md`, seção 8.1). Na saúde, o design decide a rejeição do site, e as respostas às dúvidas práticas e a identidade de quem atende decidem a escolha (Sillence et al., CHI 2004 [V]); o júri da direção da Andreia Meireles pediu exatamente isso |
| ● **O que pode e o que não pode ser mostrado** | "O que o senhor pode mostrar no site, e o que não pode?" | Põe a norma do conselho na conversa: a dor do público orienta a direção, mas não autoriza promessa de resultado, depoimento nem imagem de paciente (`nichos/<nicho>.md`, normas; `00-principios.md`, seção 2) |
| ● [P][C] **Os artefatos do ofício, no original** (desde 10.11.2026, P10) | "O senhor tem algum papel, carimbo ou objeto que use no atendimento? Posso escanear ou fotografar agora?" O receituário, o carimbo (num papel em branco), a folha timbrada, a embalagem, o cardápio, a ficha de atendimento **sem dados de pessoa**. Fotografados de frente, planos, sob luz difusa, com o celular a 1×, ou escaneados a 600 ppp (o digitalizador de documentos do celular serve), e enviados como Documento. No Essencial, útil e não bloqueante | A peça-assinatura e a matéria da marca saem do objeto real, e não da reconstrução (`04-direcao-de-arte.md`, passo 3; `14-funcionalidades/08-peca-assinatura.md`). **Nunca uma folha preenchida:** o receituário com nome ou conduta de paciente é dado de saúde (LGPD, art. 11) e sigilo profissional |
| ● **A ousadia aceita**, de 1 a 5 (desde 10.11.2026, P10) | O vendedor mostra a ficha da ousadia (`modelos/ficha-da-ousadia.md`, que o condutor prepara por nicho antes da visita; desde 10.11.2026, G9): os pontos 1 a 3 com os sites de exemplo do Atlas e o site do Atlas, impressos (são do Atlas); os pontos 4 e 5 abertos no celular, nos sites premiados do quadro do nicho, ao vivo, no endereço deles, sem imprimir. "Até onde o senhor iria?" Anotar o número e o porquê. "Não sei" vale 3 | Diz à direção até onde a rota-desafiante pode ir (`04-direcao-de-arte.md`, passo 4) e quem a sustentará diante do cliente. **A resposta informa a estratégia (passo 1.1) e não poda as rotas.** A captura de um premiado não se imprime nem se entrega: é obra de terceiro, de uso interno (`12-inspiracao-e-referencias.md`, seção 6) |

**O limite legal destas perguntas** (fica): as perguntas do público e da dor servem à direção, e não ao texto. **As perguntas práticas são a exceção** (desde 10.11.2026): elas servem ao texto, como respostas de fato (a duração, o preparo, o lugar, o caminho), sem promessa de resultado e sem depoimento, conferidas contra a norma do nicho. Elas orientam a composição e a hierarquia, mas não autorizam promessa de resultado, depoimento nem imagem de paciente; a norma do conselho continua a mandar no que o site diz e mostra (`00-principios.md`, seção 2). **Objetivo** das perguntas novas (pedido do condutor, 08.11.2026): a direção de arte se forma "de acordo com o comércio e pontos de vista do cliente, o objetivo da marca", e o site atrai quem tem a dor; sem essas respostas, ela sai do andaime (`../estudos/2026-11-08-direcao-de-arte-e-tipografia.md`, seção 3.3).

### Bloco 7 · Material visual

| Campo | Como | Por quê |
|---|---|---|
| ● **Logotipo** | Arquivo digital (SVG, PDF ou PNG) pedido na hora: pelo WhatsApp como Documento (não como foto), por e-mail ou por link; se só impresso, fotografar de frente, sem sombra, sobre superfície clara; se não há, anotar | Sem logotipo, o Atlas usa o nome em letreiro tipográfico, o que abre a venda de identidade depois. Nunca redesenhar a marca do cliente sem contrato |
| ● **Fotos pelo protocolo** | No mínimo três por categoria do nicho (fachada de cada lado e em horas diferentes, interior, produtos ou serviço, equipe com autorização, trabalho em andamento); luz do dia, 1×, sem zoom, nas duas orientações; enviadas como arquivo original (por link ou como Documento); o protocolo inteiro em `08-imagem-e-fotografia.md`, seção 6 | A distância entre os sites do Atlas e as referências é **fotográfica**: zero imagens nos demos de setembro, de 8 a 397 nas referências, de 14 a 251 nos premiados medidos em outubro |
| **Autorização de imagem** de quem aparece | Escrita, uma por pessoa | Código Civil, art. 20; sem ela, a pessoa não aparece |
| **Vídeo curto** (restaurante, academia) | Até 15 s, sem som, na horizontal | Cinco de seis referências de restaurante tinham vídeo na capa (setembro de 2026) |
| [P][C] **O vídeo da luz do lugar** (desde 10.11.2026, P10) | De 10 a 15 s, sem som, na horizontal, o espaço vazio de gente, em duas horas do dia (a da manhã e a da tarde), com o celular parado; e uma foto da janela | Serve à direção (a luz, a cor das paredes, a hora; o sistema de fundo "a luz do lugar", `06-cor-forma-e-superficie.md`, seção 9.2), e não ao site. Sem paciente (CFN 599/2018, art. 58); quem aparecer por acaso assina a autorização ou sai do quadro (Código Civil, art. 20) |

**Material visual por nicho:**

| Nicho | O que o briefing exige | Restrição |
|---|---|---|
| Construção | Depósito, pátio, material empilhado, caminhão | **Sem pessoas**: dispensa autorização de imagem |
| Nutrição | Consultório, a profissional, alimentos | **Sem paciente**, sem corpo (CFN 599/2018, art. 58 [V]), sem prato de "resultado" |
| Barbearia | **Retrato de cada profissional**, as ferramentas, o lugar | Cinco de cinco referências têm retrato; a equipe autoriza |
| Odontologia | Consultório, o dentista, os equipamentos com registro na Anvisa | **Sem antes e depois** (vedado na clínica pela leitura do CFO de 16.01.2026; política do Atlas no consultório) |
| Restaurante | Pratos, cozinha, salão; **vídeo curto de capa** | — |
| Pet shop | Loja, banho e tosa, animais (com o consentimento do dono do animal) | Sem desenho de "patinha"; com veterinário, as regras da CFMV 1.649/2025 |
| Oficina | Pátio, elevador, bancada, carro na rampa | **Nunca banco de imagens no lugar das fotos da oficina**: a pesquisa do ramo aponta que destrói confiança (o repertório de banco entra só pela regra de `08-imagem-e-fotografia.md`, seção 2.2) |
| Academia | Estúdio e aparelhos, professores | **Sem aluno identificável**: peso e medida são dado sensível pela LGPD |
| Psicologia | O consultório vazio, a profissional | **Sem paciente** |
| Medicina | Consultório, o médico | **Sem paciente** (política do Atlas; a CFM 2.336/2023 permite antes e depois com condições) |
| Imobiliária | Cada imóvel da carteira, **com a data da foto** | A data é publicada junto da foto |
| Advocacia | **Nenhuma foto** do escritório | Mostrar a estrutura física é vedado na publicidade (Provimento 205/2021) |

### Bloco 8 · Domínio

| Campo | Por quê |
|---|---|
| ● **Endereço desejado**, com duas alternativas, verificado no registro.br na visita | Sem domínio não há publicação; verificar na hora evita a volta |
| **Domínio existente:** onde foi registrado e quem tem o acesso | Login ou autorização de transferência, descobertos agora e não depois |

*O e-mail profissional não se oferece:* consta só de regras de agosto de 2026 com vigência indefinida (contexto comercial, §8). A titularidade do domínio e dos arquivos no fim do contrato está em consulta ao contador e fica fora do site até decisão.

### Bloco 9 · O que cada plano acrescenta

| Plano | Campos a mais | Por quê |
|---|---|---|
| **[P]** | A **funcionalidade sob medida** do ofício (escolher com o dono, na lista do nicho); para onde vai o **formulário** (e-mail de quem responde); as categorias da **galeria**; o que o **relatório de acessos** deve responder ao dono | O Profissional se define pela funcionalidade que faz o visitante escolher o cliente |
| **[C]** | A **segunda funcionalidade**; a **peça-assinatura** (o objeto do ofício que só esta marca tem); a lista de **páginas de busca** (uma por serviço, por profissional, por bairro atendido) | O Completo trabalha pelo negócio e ocupa a busca local |

### Bloco 10 · Módulos

| Módulo | Campos | Por quê |
|---|---|---|
| **Agenda** | Serviços com duração; profissionais; expediente de cada um; folgas e feriados; antecedência mínima e máxima; regra de cancelamento; e-mail do dono para os avisos; a agenda do Google do dono (se quiser o evento lá); dados mínimos pedidos ao cliente | A Agenda gera os horários livres no servidor a partir disso (`14-funcionalidades/05-agenda.md`); sem expediente, não há grade |
| **Presença** | Acesso ao perfil da empresa no Google (ou a criação), categorias, horário | O módulo administra o perfil e as avaliações (`14-funcionalidades/06-presenca.md`) |

### Bloco 11 · Contratação (só o vendedor)

| Campo | Por quê |
|---|---|
| ● Plano e módulos contratados | Define o escopo (`03-planos.md`) |
| ● Condição de Fundação (sim ou não; número do contrato, de 1 a 3) | Metade da criação e mensalidade congelada por doze meses; obriga o estudo de caso |
| ● Criação: valor, forma, data da primeira parcela (metade, no briefing) | A segunda metade vem na publicação |
| ● Mensalidade: valor e dia de vencimento | Começa no mês seguinte à publicação (afirmação do site, A CONFIRMAR) |
| ● Contrato assinado (sim ou não, com foto) | Contrato de uma página, mesmo com parente (trava 2) |
| ● A forma da apresentação do MVP e das duas checagens (chamada ou visita; o melhor horário) e o canal das mensagens | As datas saem do D0 (seção 1): o vendedor as manda ao cliente no dia em que o material completo chega ao grupo |
| ● Quem aprova pelo cliente | O nome de quem decide nas checagens e quem mais precisa ver o site antes (o sócio, o cônjuge): evita uma rodada perdida |
| Os dias em que o cliente não pode | Viagem, feriado, evento nos 15 dias: as checagens se marcam fora deles |
| ● A entrega final prometida até | O D+15, salvo outra data combinada e escrita (`01-processo.md`, seção 3) |
| Autorização do estudo de caso (Condição de Fundação) | Trava 3: assinada no início |

---

## 3. A conferência antes de sair do estabelecimento

- [ ] Todos os campos ● preenchidos.
- [ ] Fotos pelo protocolo no celular, no mínimo três por categoria do nicho, e as autorizações de imagem assinadas (modelo em `modelos/autorizacao-de-imagem.md`; com animal, a do tutor).
- [ ] Logotipo recebido ou fotografado.
- [ ] Registro do conselho e responsável técnico anotados (nichos regulados).
- [ ] Três adjetivos por pares de opostos, o ponto de vista do dono, o objetivo da marca, o público e a dor anotados, e cinco referências do mundo físico fotografadas.
- [ ] Três concorrentes locais anotados (bloqueante no Profissional e no Completo).
- [ ] A ousadia aceita anotada, de 1 a 5, com o porquê ("Não sei" vale 3); os artefatos do ofício escaneados ou fotografados em branco, sem dado de pessoa (bloqueante no Profissional e no Completo); o vídeo da luz do lugar, sem gente ([P][C]) (desde 10.11.2026).
- [ ] Contrato assinado e fotografado; primeira parcela paga ou com data.
- [ ] Domínio verificado no registro.br, com duas alternativas.
- [ ] Endereço conferido no mapa.
- [ ] WhatsApp do cliente salvo com o nome do negócio.
- [ ] O cliente sabe as cinco datas (o D0, o MVP no D+1, as checagens no D+5 e no D+10, a entrega final no D+15), por qual canal, e que o **MVP** é um protótipo, **não o site publicado**.
- [ ] Com formulário [P][C] ou Agenda: o cliente sabe que a coleta de dados entra só depois do contrato de operador (`../00-do-pedido-ao-site.md`, seção 4).
- [ ] Briefing, fotos, logotipo e contrato enviados ao grupo no mesmo dia; as fotos e o logotipo como arquivo original (link ou Documento).

---

## 4. Quando falta alguma coisa

| Falta | O que a produção faz |
|---|---|
| Campo bloqueante | Para; pede ao vendedor; recalcula o prazo |
| Foto de uma categoria | Segue com os substitutos sem foto ou com o repertório de banco que não se passe pela categoria (`08-imagem-e-fotografia.md`, seção 2.2), e pede a foto; **nunca** preenche a categoria com banco nem com IA |
| Foto reduzida (a cópia do aplicativo de mensagem, o print) | Pede o original no dia, por link ou como Documento, e avisa o condutor; o prazo da direção conta da chegada do original (`08-imagem-e-fotografia.md`, seção 6) |
| Logotipo | Letreiro tipográfico com o nome de fachada, registrado em `decisoes.md` |
| Preço (quando permitido) | Duração e "o que compreende" no lugar; o preço entra quando o dono mandar |
| Adjetivos | O Atlas propõe a partir das fotos do lugar e registra; o dono confirma no rascunho |
| Registro do conselho | Para: nos nichos regulados, publicar sem o registro fere a norma |
