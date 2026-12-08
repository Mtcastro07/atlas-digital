---
tipo: regra
estado: vigente
atualizado: 2026-12-08
descricao: "As etapas de produção de um site do Atlas, na ordem: quem faz cada uma, o que entra, o que sai, a porta que impede a passagem e o prazo."
---

# 01 · O processo, da venda à manutenção

> **Para que serve.** As etapas de produção de um site do Atlas, na ordem: quem faz cada uma, o que entra, o que sai, a porta que impede a passagem e o prazo. É o roteiro que o Claude Code segue num repositório novo, e que os sócios seguem fora dele.
>
> **Estado.**
> - **DECIDIDO pelos três sócios em 11.11.2026** (revê a ata v3.0, IV.4), **fixado em 15.11.2026 pelo condutor:** o calendário do cliente, em dias corridos a partir do briefing completo: o MVP no D+1, um dia inteiro só para ele, apresentado ao cliente no fim do dia, a primeira checagem no D+5, a segunda no D+10 e a entrega final no D+15 (seção 3). Revoga o rascunho em 24 horas da aprovação do caderno e a publicação em sete a quinze dias úteis.
> - **DECIDIDO** (contexto comercial, §4): as duas rodadas incluídas, que são as duas checagens do calendário (seção 3).
> - **DECIDIDO** (ata v3.0, I.1 e I.3): os papéis.
> - **RATIFICADO em 08.10.2026:** o resto.
> - **REVISTO em 08.11.2026, pelo condutor** (Matheus Castro Oliveira de Luna Garcia): a direção de arte visual é a etapa principal, desenhada e aprovada por imagens antes de qualquer código, com o maior esforço do projeto (`00-principios.md`, seção 7.1; o prazo próprio, revisto em 15.11.2026 pelo calendário da seção 3); as fotos entram antes da direção; a mesa se desenha e se constrói inteira antes do celular, que também se desenha antes do código. As horas de sócio vão aos sócios; o calendário do cliente, decidido por eles em 11.11.2026, está na seção 3.

---

## 1. Os papéis

| Quem | Faz | Nunca faz |
|---|---|---|
| **Gabriel Ribeiro Ota Yida** (vendas, direção) | Prospecção, venda, a assinatura do contrato (redigido pela parte legal, a definir pelos sócios; decisão 55), cobrança, o briefing no estabelecimento, as fotos do protocolo no Profissional e no Completo (no Essencial, o cliente as envia, orientado na visita: decisão do usuário de 08.10.2026), o contato com o cliente durante a produção | Decidir a direção de arte sozinho, prometer o que o plano não inclui |
| **Matheus Castro Oliveira de Luna Garcia** (desenvolvimento) | A direção de arte (o condutor: decide a rota e aprova o caderno e as telas), a revisão do que o Claude Code constrói, a régua, a avaliação anti-IA, a publicação, a manutenção técnica | Mudar o escopo sem orçamento |
| **A definir pelos sócios** (parte legal, suporte; a função era de Matheus Azevedo Abreu, que saiu da sociedade em 28.11.2026; decisão 55) | A redação do contrato, o aviso de privacidade, o contrato de operador (quando houver coleta), a conferência das normas com o advogado, o suporte ao cliente depois da publicação | Aprovar texto de site sem a norma do conselho conferida |
| **Claude Code** | Ler a esteira e o briefing, propor e desenhar a direção de arte (o caderno e as telas-chave), construir pelas telas aprovadas, verificar com a régua, registrar decisões | Commit, push ou publicação fora da regra de `18-publicacao-e-manutencao.md`, seção 6.4 (a virada do domínio, o espelho privado e serviços de terceiros pedem pedido); inventar dado; decidir preço, escopo, prazo, nicho ou conselho; programar o site antes da aprovação do caderno |

**Todos os sócios podem atuar no desenvolvimento** (ata v3.0, I.3, cláusula a ratificar). A titularidade é de Matheus Castro Oliveira de Luna Garcia.

**Os títulos** (A RATIFICAR). Gabriel Ribeiro Ota Yida é o diretor executivo (CEO; ata v3.0, I.1). Desde 03.10.2026, por pedido do usuário, Matheus Castro Oliveira de Luna Garcia é o diretor de tecnologia (CTO): a ata v3.0 define a função dele, o desenvolvimento dos sites, e não o título, que entra na ratificação e no contrato social. O site do Atlas mostra funções, não títulos. **A função de presença digital dos clientes não tem titular** desde 30.09.2026 (ata v3.0, I.3 e VI, item 10): enquanto não for atribuída, o módulo Presença não deve ser vendido como se tivesse dono (`14-funcionalidades/06-presenca.md`).

**Onde se produz: no Claude Code, no repositório do cliente** (DECIDIDO em 12.09.2026; registro de decisões do Atlas). **Objetivo:** o contêiner do Claude.ai é efêmero e, em 11.09.2026, apagou o ferramental de produção; no repositório, cada passo fica versionado. A deliberação, a análise e os documentos da sociedade podem continuar no Claude.ai. O que precisa ser garantido vira gancho, não instrução: "instrução em arquivo é pedido; gancho é garantia" (`../qualidade/13-integracao-continua.md`, seção 7).

**O que a produção não decide** (vem pronto do briefing):
- o preço e o escopo;
- o prazo;
- o nicho;
- o nome do estabelecimento;
- a escolha do conselho profissional.

**Briefing incompleto interrompe a produção; não a autoriza a supor.**

**A ordem de trabalho da sociedade** (ata, bloco 09, de 05.08.2026; DECIDIDO): contadora → LTDA → site do Atlas → template de construção → piloto → clientes. A esteira e a base de produção proposta (`13-tecnologia-e-estrutura.md`, seção 8) são a forma atual da etapa do template (RATIFICADO); o piloto é a nutrição (registro de decisões do Atlas, 12.09.2026). **Pendência em aberto:** a consulta ao contador (tipo societário, CNAE, regime tributário e sede) está parada desde a reunião de agosto de 2026, e a LTDA será constituída depois dela (ata, bloco 01). Sem o CNPJ do Atlas, o contrato de operador (etapa 10) e a publicação do site do Atlas (`18-publicacao-e-manutencao.md`, seção 2.2) esperam. **Desde 28.11.2026** (decisão 55 do site do Atlas), o Atlas tem dois sócios e começa como pessoa física, sem CNPJ; a LTDA da ordem acima fica para os sócios decidirem.

---

## 2. As etapas

### Etapa 0 · Venda

- **Quem:** Gabriel Ribeiro Ota Yida.
- **Entra:**
  - o contato (rede pessoal até três clientes; depois, prospecção fria);
  - o site de exemplo do nicho, aberto no celular do vendedor;
  - a tabela (`03-planos.md`).
- **Faz:**
  1. Mostra o site de exemplo do nicho no celular, no **plano de referência do nicho** (`nichos/<nicho>.md`), e a escada dos três planos.
  2. Recomenda o plano pela **tarefa do site**:
     - Essencial: ser encontrado e chamado;
     - Profissional: ser escolhido;
     - Completo: trabalhar pelo negócio.

     Nunca pela "quantidade de animação".
  3. Usa o argumento na ordem da ata (IV.1): padrão de execução, eficiência, preço declarado. Nunca preço baixo; nunca "mais escolhido" — sobre zero clientes, é falso.
  4. Oferece a **Condição de Fundação** só enquanto houver vaga: os três primeiros contratos têm metade da criação e a mensalidade congelada por doze meses, em troca do estudo de caso com autorização assinada no início.
  5. Aplica as **cinco travas dos primeiros clientes** (ata v3.0, IV.5):
     - tabela ou Condição de Fundação, nunca zero;
     - contrato de uma página, mesmo com parente;
     - cláusula de estudo de caso assinada no início;
     - uma conta receptora, com registro escrito;
     - teto de três clientes vindos da rede pessoal.
- **O método, como se conta ao cliente** (contexto comercial, §4; as duas rodadas são DECIDIDO). Quatro frases, sempre as mesmas:
  1. **Visita e briefing:** encontro presencial no próprio estabelecimento (etapa 1).
  2. **O primeiro protótipo no dia seguinte:** com o briefing completo no grupo (o formulário, as fotos e o logotipo em arquivo original e o contrato), o dia seguinte é inteiro do primeiro protótipo navegável do site (o MVP), com os textos e as fotografias reais, apresentado ao cliente no fim desse dia, e o vínculo fica com ele; não é o site publicado (seção 3; etapa 8). O material visual vem do cliente, em arquivo original, exigido no briefing (`08-imagem-e-fotografia.md`).
  3. **Duas checagens com o cliente:** no quinto e no décimo dia, uma consulta em cada, com as duas rodadas de ajuste sem custo adicional; o que exceder o escopo é orçado antes de ser feito, nunca cobrado depois (etapa 9).
  4. **A entrega final no décimo quinto dia, e a manutenção:** o site publicado no domínio, com a hospedagem e o certificado configurados pela agência (etapas 11 e 13); o que a mensalidade compreende é o da ata v3.0, IV.2.1, item 5 (`03-planos.md`, seção 2).
  - **Objetivo:** o vendedor não promete mais do que as etapas cumprem. "Sua empresa online em 24h" significa o passo 2 e nada mais (etapa 8); os dias se contam corridos, do briefing completo (seção 3).
- **Sai:** o contrato assinado e a primeira parcela da criação (metade, no briefing; a outra metade, na publicação).
- **Porta:** sem contrato e sem a primeira parcela (ou a data dela registrada), o briefing não acontece.

### Etapa 1 · Briefing no estabelecimento

- **Quem:** Gabriel Ribeiro Ota Yida, no estabelecimento, conversando. Nunca se entrega o formulário ao cliente para responder depois: ele não responde, e o prazo morre esperando.
- **Duração:** 30 min no Essencial, 45 min no Profissional, 1 h no Completo (o formulário v1.0 previa 20 a 30 minutos e "no mínimo seis" fotos: `02-briefing.md`, Origem). Mais o tempo das fotos no local, no Profissional e no Completo (no Essencial, o cliente as envia).
- **Faz:** preenche todos os campos de `02-briefing.md`, com os campos bloqueantes (●) completos; no Profissional e no Completo, tira as fotos pelo protocolo (`08-imagem-e-fotografia.md`); no Essencial, orienta o cliente pelo protocolo e recebe as fotos dele; recebe ou fotografa o logotipo; confere o endereço no mapa e a disponibilidade do domínio; anota três concorrentes locais.
- **Sai:** o briefing completo, as fotos e o logotipo em arquivo original (por link ou como Documento, nunca pela galeria do aplicativo de mensagem: `08-imagem-e-fotografia.md`) e o contrato, enviados ao grupo no mesmo dia.
- **Porta:**
  - **O relógio só começa quando o briefing completo chega ao grupo** (o formulário com os campos ●, as fotos e o logotipo em arquivo original e o contrato): é o D0 do calendário, com a hora anotada na capa do formulário, e dele saem o MVP no D+1, as checagens no D+5 e no D+10 e a entrega final no D+15 (seção 3). O vendedor manda ao cliente as cinco datas no mesmo dia.
  - Se faltar campo bloqueante, ou se as fotos chegarem reduzidas, anota-se a data em que o original chegar e o prazo se recalcula a partir dela.

### Etapa 2 · Abertura do repositório

- **Quem:** o sócio de desenvolvimento, com o Claude Code.
- **Faz:**
  1. Cria o repositório privado do cliente (ou o app do cliente no monorepo, quando a base de produção existir: `13-tecnologia-e-estrutura.md`, seção 8).
  2. Copia `producao/esteira/` e `producao/qualidade/` para a raiz.
  3. Copia `producao/esteira/modelos/claude-do-projeto.md` para a raiz e preenche o cabeçalho; cria um `AGENTS.md` vazio na raiz **antes do primeiro `npm run dev`** (o Next o preenche com o bloco que manda ler a documentação da versão instalada; sem ele, o Next grava esse bloco dentro do `CLAUDE.md`: `13-tecnologia-e-estrutura.md`, seção 2).
  4. Salva o briefing como `briefing.md`.
  5. Cria `identidade.md` e `decisoes.md` a partir dos modelos.
  6. Monta a estrutura de pastas (`13-tecnologia-e-estrutura.md`, seção 2).
  7. Copia a régua (`../qualidade/02-regua.md`, seção de portar).
- **Sai:** o repositório que compila, com a página inicial vazia e a régua rodando. A base de fábrica é bancada de função: não se mostra a ninguém como direção (`04-direcao-de-arte.md`, seção 2).
- **Porta:** `npm run build` passa; `npm run regua` roda.

### Etapa 3 · Verificação normativa

- **Quem:** Claude Code, conferido pela parte legal (a definir pelos sócios; decisão 55) quando há conselho.
- **Faz:**
  1. Lê `nichos/<nicho>.md`, seção de normas.
  2. Confere cada vedação e cada obrigação na fonte primária.
  3. Lista no `decisoes.md` o que o site não pode ter (preço, antes e depois, depoimento, imagem de paciente, estrutura física) e o que precisa ter: registro do conselho no rodapé e no cabeçalho do celular; responsável técnico; o CRECI junto do nome da imobiliária, com no mínimo 25% do tamanho dele.
- **Sai:** a lista de vedações e obrigações do cliente, que entra na imersão da direção de arte (etapa 4).
- **Porta:** nenhuma linha de texto nem de direção antes desta lista. Leitura que a fonte não resolve vai ao advogado e, até o parecer, vale a leitura cautelosa.

### Etapa 4 · Direção de arte (a etapa principal: `00-principios.md`, seção 7.1)

- **Quem:** o Claude Code propõe e desenha; Matheus Castro Oliveira de Luna Garcia (ou outro sócio de desenvolvimento) decide.
- **Entra:** o briefing, com o Bloco 6 (o ponto de vista, o objetivo da marca, o público e a dor: `02-briefing.md`); a marca do cliente; as fotos em arquivo original, ou a sessão planejada; a lista de vedações da etapa 3; as referências premiadas do nicho e os concorrentes locais.
- **Faz** (`04-direcao-de-arte.md`, seção 3, em detalhe; no roteiro, as sub-etapas N1 a N5 de `../01-roteiro-da-sessao.md`):
  1. **A imersão (N1):** o negócio e o ponto de vista do cliente, o vocabulário do ofício, a marca que ele já tem, o inventário do material com as fotos conferidas no recebimento (`ferramentas/conferir-fotos.mjs`), o briefing visual, os adjetivos por pares de opostos e as referências do mundo físico. **Parada:** o material basta? Se não, os originais ou a sessão se pedem agora.
  2. **A estratégia e a narrativa (N2):** o objetivo da marca, o público e a dor, as duas audiências (quem procura o serviço; quem quer um site igual para o próprio negócio), a proposta de valor em 10 segundos, a tarefa de cada página, a história da página inicial cena a cena, a folha de voz, com as frases do próprio cliente (`10-texto-e-conteudo.md`, seção 1.2; REVISTO em 08.11.2026, pelo condutor), e o rascunho dos textos-chave, nela. **Parada:** a história, a estrutura e a voz.
  3. **As referências, o conceito e as rotas (N3):** o quadro de referências premiadas e o repertório (fonte da direção: `04-direcao-de-arte.md`, passo 3.2); o conceito numa frase e as rotas; os style tiles ou as stylescapes, um por rota ([E]: duas rotas; [P][C]: três), com o tipo já na escala do caráter (`05-tipografia.md`, seção 6.0), a cor com o papel e a área, a imagem, a textura, um botão e um cartão; a colagem de elementos. **Parada:** a escolha da rota.
  4. **As telas-chave da mesa (N4)**, a 1440 × 900 e a dpr 2, desenhadas em HTML e CSS com o `app/identidade.css` do site ([E]: 3; [P]: 5; [C]: 7, mais a peça-assinatura), e o sistema: a grade, a escala tipográfica, a cor e o mapa de valor, a imagem, o movimento e as peças-assinatura; os testes do prompt parecido, do desconhecido e de unicidade, sobre as telas.
  5. **O protótipo de movimento e o de risco (N5):** o momento-assinatura e a transição, em vídeo, com o estado reduzido; a técnica pesada (3D, cena presa, inércia) construída isolada e medida.
  6. **A medida da atratividade** com cinco pessoas do público e o júri simulado (`04-direcao-de-arte.md`, passo 6.3); sem acesso ao público, o motivo e o que o substituiu, registrados no caderno.
  7. **O caderno da direção** em PDF, com as imagens (`04-direcao-de-arte.md`, passo 6.4), e o registro em `identidade.md`.
- **Sai:** o caderno aprovado (o PDF e os PNG em `material/direcao/`; o HTML em `direcao/`), com a data e o nome no `identidade.md`. As telas do celular vêm no começo do passe dele, na etapa 6, pela mesma via (`00-principios.md`, seção 5).
- **Porta:** os doze critérios de aprovação (`04-direcao-de-arte.md`, passo 6.4) e a avaliação anti-IA do plano, sobre as telas: nenhuma escolha por omissão sem motivo escrito (`11-anti-ia.md`, passo 3). **Nenhuma linha de código do site antes desta porta.**
- **Prazo** (desde 15.11.2026, o calendário da seção 3; antes, 2, 3 ou 5 dias úteis próprios): **a direção curta**, da imersão ao caderno curto (a rota, a capa e uma página interna, na mesa e no celular), aprovada pelo condutor no meio do dia do MVP (D+1), antes do código dele; **a direção completa** (as telas-chave de todas as páginas e o protótipo de movimento), aprovada pelo condutor até D+4, antes da primeira checagem, em que o cliente a aprova. A medir no primeiro cliente de cada plano.

### Etapa 5 · Conteúdo

- **Quem:** Claude Code.
- **Faz:**
  1. Escreve os textos em `conteudo/`, como dados tipados (`10-texto-e-conteudo.md`), a partir do briefing, do rascunho da estratégia (N2) e do texto que as telas-chave aprovadas mostram, na voz da folha de voz aprovada (`10-texto-e-conteudo.md`, seção 1.2) e com as palavras do próprio dono onde servirem: a frase de abertura sai de "o que o senhor responde quando perguntam o que faz".
  2. Aplica as vedações da etapa 3.
  3. Escreve os metadados de cada página.
- **Sai:** `conteudo/` completo.
- **Porta:** cada fato tem origem no briefing; nenhuma afirmação sem fonte.

### Etapa 6 · Construção

- **Quem:** Claude Code.
- **Faz, em dois passes, nesta ordem, cada um com foco total, nunca os dois juntos** (`00-principios.md`, seção 5):
  1. **O passe da mesa (N6)** (1440 px): as páginas do plano, construídas a partir das telas-chave aprovadas e do sistema delas (`04-direcao-de-arte.md`, passos 6.1 a 6.4), com os mesmos `data-ancora` e o mesmo `app/identidade.css`; as cenas sem tela própria seguem o sistema do caderno. As fotos, já escolhidas e recortadas na direção, preparadas nas medidas das telas (`08-imagem-e-fotografia.md`); as funcionalidades (`14-funcionalidades/`); o movimento prototipado (`09-movimento.md`). Cena a cena, a captura ao lado da tela aprovada. Antes da porta, as rodadas de polimento (N8), com os críticos de fora, que medem a distância até as telas aprovadas e as referências e dizem o que manter, o que acrescentar e o que tirar (`19-o-padrao-atlas.md`, seções 8.4 e 8.5; `../qualidade/11-design-e-anti-ia.md`). Porta: as capturas a 1440 px, a dpr 2, ao lado das telas aprovadas e sobre elas; a conferência de fidelidade (`../03-da-identidade-ao-codigo.md`, seção 1, item 8) e a da escala (`node producao/qualidade/regua/conferir-escala.mjs`), sem falha; o desvio, decidido pelo condutor; o teste da vitrine na mesa, com o veredito (`00-principios.md`, seção 9; `19-o-padrao-atlas.md`, seção 8.6); a régua sem falha na mesa; e a avaliação anti-IA na mesa, com a contagem da série por página (`20-repeticao-dentro-do-site.md`, seção 3).
  2. **O passe do celular (N7)** (390 px): primeiro, as telas do celular desenhadas (a 390 × 844, cada cena recomposta, e não encolhida) e a tabela "O premium no celular" do `identidade.md`, aprovadas pelo condutor por imagens antes do código do celular (`04-direcao-de-arte.md`, passo 6.1); depois, as mesmas páginas, inteiras, no celular: a disposição própria (`07-composicao.md`, seção 8) e a versão de toque de cada momento premium (`09-movimento.md`, seção 11). Antes da porta, as rodadas de polimento no celular (N8), com os críticos de fora. Porta: as capturas a 390 px ao lado das telas do celular aprovadas, o teste da vitrine no celular, com o veredito, a régua inteira e a avaliação anti-IA no celular, com a contagem da série a 390 px.
  3. Segue as convenções de código (`13-tecnologia-e-estrutura.md`).
  4. Quando a construção se divide entre agentes, segue o método por contrato (`19-o-padrao-atlas.md`, seção 8.8).
- **Sai:** o site completo do plano, compilando, com as duas portas abertas.
- **Porta:** `npm run build` sem erro de tipo, e as portas da mesa e do celular, nesta ordem.

### Etapa 7 · Verificação (N9, a avaliação)

- **Quem:** Claude Code; Matheus Castro Oliveira de Luna Garcia confere.
- **Faz** (`../qualidade/14-ciclo-de-qa.md`, "antes do rascunho"):
  1. A régua inteira, sem falha, com a conferência da escala, da cor e da imagem (`../qualidade/regua/conferir-escala.mjs`, `conferir-cor.mjs` e `conferir-imagem.mjs`).
  2. A avaliação anti-IA do **resultado**: capturas a 390 e a 1440 px, a dpr 2 na mesa; nenhuma marca de peso alto, trocada (e não só tirada) pelo que a marca pede.
  3. **A nota do júri (N9):** os três críticos de fora (`../qualidade/11-design-e-anti-ia.md`) pontuam o site pelos critérios do Awwwards (design 40%, usabilidade 30%, criatividade 20%, conteúdo 10%), ao lado das telas aprovadas e das referências-alvo. A meta, a margem e a regra de parada: `../qualidade/11-design-e-anti-ia.md`, seção 11.8 (no rascunho, a meta do rascunho do plano e uma rodada só).
  4. A lista de revisão de 22 itens (`../qualidade/11-design-e-anti-ia.md`).
  5. As normas do nicho conferidas no texto final.
  6. A leitura do texto em voz alta.
  7. **A revisão de sentido** (herdada da ESTEIRA v2.1, III.8): **erro de domínio** — um fato do ofício ou do lugar errado (a barbearia de setembro dizia "a duas quadras da praia" de Santa Rosa, que não fica na orla); **erro estético** — o que a avaliação anti-IA não pegou; **ferramenta magra** — a funcionalidade que existe mas não resolve a tarefa do ofício nem termina na ação principal (`14-funcionalidades/README.md`, seção 3). Inclui o teste do desconhecido em cada peça desenhada (`04-direcao-de-arte.md`, passo 8). A conferência criptográfica de entrega da v2.1 (SHA-256 entre `publicar/` e `enviar/`) era do gerador estático antigo; no Next, o equivalente é o commit do artefato publicado, registrado no relatório da publicação (`18-publicacao-e-manutencao.md`, seção 5).
  8. **A revisão do Impeccable a 100%**, a última conferência antes do commit (desde 16.10.2026, pedido do usuário). Rodam o detector, o `critique` (A e B isolados) e o `audit`. Monta-se o mapa do que converge ou não com o kit anti-IA, fazem-se as mudanças devidas, e o relatório do que foi feito e descoberto vai ao chat (`../qualidade/15-revisao-do-impeccable.md`).
- **Sai:** o relatório de QA do rascunho e o relatório da revisão do Impeccable, no chat e nos registros.
- **Porta:** régua sem falha; anti-IA sem marca de peso alto; e nada do mapa de convergência real aberto sem decisão.

### Etapa 8 · O MVP e as versões das checagens, no endereço temporário

- **Quem:** o sócio de desenvolvimento publica, ou pede ao Claude Code que publique (cada implementação vai ao endereço temporário pela regra de `18-publicacao-e-manutencao.md`, seção 6.4; `modelos/claude-do-projeto.md`, "Regras de trabalho"); Gabriel Ribeiro Ota Yida envia ao cliente.
- **Faz,** três vezes, uma por marco (seção 3):
  1. **O MVP, no fim da tarde do D+1:** publica o primeiro protótipo no endereço temporário do próprio site, com `noindex` (`18-publicacao-e-manutencao.md`, seção 6.2); **no fim do D+1, a apresentação ao cliente** (seção 3), e o vínculo fica com ele, com a mensagem do MVP.
  2. **A versão da primeira checagem, no D+5:** a direção completa e a mesa construída, no mesmo endereço.
  3. **A versão da segunda checagem, no D+10:** o site completo (o rascunho), com a primeira rodada aplicada e a porta do rascunho (etapa 7) aprovada.
- **O que o MVP contém** (detalhe em `03-planos.md`, seções 3.7, 4.7 e 5.7): **[E]** as três páginas; **[P]** todas as páginas, com a funcionalidade sob medida em versão inicial; **[C]** as páginas principais, com as duas funcionalidades em versão inicial e a peça-assinatura na versão de reserva. Em todo plano: a composição da rota escolhida, o texto do briefing e as fotos reais, a mesa e o celular legíveis, as entradas do movimento. A Agenda não entra no MVP (`14-funcionalidades/README.md`, seção 6): ela chega, com a coleta desligada, na versão da segunda checagem. O que ele não contém ainda: as telas-chave de todas as páginas, o protótipo de movimento, o polimento e a nota do júri.
- **Porta:** o MVP é um **protótipo navegável**, não o site publicado (a ata v3.0, IV.4, revista pelos sócios em 11.11.2026). A frase "Sua empresa online em 24h" significa isso e nada mais. Antes da apresentação, a régua sem falha de acessibilidade e de conformidade, e o `noindex` conferido no endereço.

### Etapa 9 · As duas checagens (as rodadas)

- **Quem:** o cliente pede, numa consulta marcada; Gabriel Ribeiro Ota Yida conduz a consulta e registra; Claude Code faz; Matheus Castro Oliveira de Luna Garcia confere e, na primeira, apresenta a direção.
- **Faz:**
  1. **Duas checagens, incluídas: no D+5 e no D+10** (seção 3). Cada uma é uma rodada. O que o cliente manda entre elas entra na lista da checagem seguinte.
  2. Na primeira, o cliente aprova a direção de arte e confere os fatos e os textos; na segunda, confere o site inteiro, e o que a publicação pede dele (o domínio, o registro, as autorizações) fica respondido.
  3. Cada pedido vai para o `decisoes.md`, e a lista da checagem volta ao cliente por escrito, com a resposta a cada um.
  4. **O que excede o escopo do plano é orçado antes de ser feito, nunca cobrado depois** (contexto comercial, §4): uma página a mais no Essencial ou no Profissional (Página adicional, R$ 250), uma funcionalidade fora do plano, um módulo, uma terceira rodada.
  5. A régua roda a cada rodada.
- **Porta:** na primeira, a direção aprovada pelo cliente por escrito (mensagem basta); na segunda, o aceite por escrito do que vai ao ar, com a segunda rodada; e a régua passa.

### Etapa 10 · Conformidade

- **Quem:** a definir pelos sócios (a função era de Matheus Azevedo Abreu, que saiu da sociedade em 28.11.2026; decisão 55), com o Claude Code.
- **Faz:** a porta de publicação (`17-conformidade-e-normas.md`, seção 9):
  - o aviso de privacidade (quando há coleta) e o prazo de guarda;
  - o registro do conselho visível;
  - a razão social e o CNPJ **do cliente** no rodapé de toda página (Decreto 7.962/2013, na leitura cautelosa de `17-conformidade-e-normas.md`, seção 3.1; o alcance, A CONFIRMAR com advogado);
  - as fontes hospedadas e zero cookie;
  - o HTTPS;
  - o contrato de operador quando há coleta (depende do CNPJ do Atlas).
- **Porta:** todos os itens marcados.

### Etapa 11 · Publicação

- **Quem:** Matheus Castro Oliveira de Luna Garcia, com o Claude Code.
- **Faz:**
  1. Antes de publicar, a reavaliação anti-IA com o texto e as fotos finais, e o teste do desconhecido (`11-anti-ia.md`; `../qualidade/11-design-e-anti-ia.md`, seção 2); e a conferência manual, com o teste da tarefa e o navegador do júri, desde 10.11.2026 (`../qualidade/14-ciclo-de-qa.md`, seção 4, itens 9 e 10).
  2. Publica conforme `18-publicacao-e-manutencao.md`: estático ou web app Node, conforme o plano e os módulos.
  3. Aponta o domínio e confere o SSL.
  4. Confere no endereço publicado: cabeçalhos, cartão do WhatsApp, 404, régua contra o endereço real.
- **Prazo** (DECIDIDO pelos três sócios em 11.11.2026; fixado em 15.11.2026): a entrega final no **D+15**, em dias corridos do briefing completo, em todo plano (seção 3). Revoga os 7, 10 e 15 dias úteis depois da aprovação do rascunho.
- **Porta:** a conferência pós-publicação sem falha. A segunda parcela da criação é cobrada aqui.

### Etapa 12 · Entrega

- **Quem:** Gabriel Ribeiro Ota Yida e quem os sócios definirem para o suporte (decisão 55).
- **Faz:**
  1. Envia ao cliente o resumo do que foi entregue e os canais de suporte.
  2. **[cli] Condição de Fundação:** abre o estudo de caso — problema, o que foi feito, o que mudou, com número verificável e a autorização assinada.
     **Objetivo.** A maior lacuna do Atlas é a prova, não a estética (contexto comercial, §5): o primeiro estudo de caso vale mais que qualquer refinamento de site, e prova inventada é vedada (`00-principios.md`, princípio 1). Por isso a autorização é assinada no início do contrato e o resultado só entra com número verificável.
  3. **O guia do dono** (desde 10.11.2026, pelo condutor), no site com área restrita ou formulário: escrito pelo Claude Code (`modelos/guia-do-dono.md`), conferido no site publicado e entregue em PDF. Quem o apresenta ao cliente e o texto do pedido do titular estão em espera, Pendente de decisão (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`, E1 e E3).
- **Sai:** o cliente com o site no ar e a mensalidade começando no mês seguinte à publicação (afirmação do site, A CONFIRMAR).

### Etapa 13 · Manutenção

- **Quem:** a definir pelos sócios (suporte; decisão 55); Claude Code e o sócio de desenvolvimento (mudanças); Matheus Castro Oliveira de Luna Garcia (atualizações).
- **Faz** (`18-publicacao-e-manutencao.md`):
  - as alterações de texto, preço e horário;
  - as atualizações de segurança;
  - a conferência do backup;
  - **[P][C]** o relatório mensal de acessos;
  - **[C]** a revisão trimestral de conteúdo e o atendimento prioritário.
- **Porta:** toda mudança passa pela régua antes de ir ao ar.

### Etapa 14 · O aprendizado do kit (desde 10.11.2026, pelo condutor)

- **Quem:** Claude Code escreve; Matheus Castro Oliveira de Luna Garcia decide cada proposta.
- **Faz:** o que o site ensinou volta ao kit. Há a anotação durante o site, o fecho depois da publicação e a medida aos 30 dias no ar (`../01-roteiro-da-sessao.md`, etapa 14; `modelos/aprendizado-do-kit.md`).
- **Porta:** toda proposta com a decisão e a data; a aceita entra no kit pelo repositório do Atlas.
- **Objetivo.** Até 10.11.2026, o kit só aprendia por estudos avulsos, depois de um site desaprovado (`../estudos/2026-11-10-minimalismo.md`). Agora cada site devolve as medidas e os atritos, e o corte vale tanto quanto o acréscimo.

---

## 3. O calendário do cliente: o dia do MVP, as duas checagens e a entrega final (DECIDIDO em 11.11.2026; fixado em 15.11.2026)

> **DECIDIDO pelos três sócios em 11.11.2026** (revê a ata v3.0, IV.4): as 24 horas ficam, só para o primeiro protótipo navegável do site, o MVP; o projeto tem 15 dias, com uma consulta ao cliente no quinto e no décimo dia. **Fixado em 15.11.2026, pelo condutor** (Matheus Castro Oliveira de Luna Garcia), o que a decisão deixou em aberto: o relógio começa no **briefing completo** (como na ata), e os dias são **corridos**; e o MVP é **apresentado** ao cliente (o condutor, 15.11.2026: "o MVP vai ser apresentado ao cliente no fim das 24 horas exigidas"), não exatamente em 24 horas, e sim no fim de **um dia inteiro só para ele**, o dia seguinte ao briefing completo (o condutor, 15.11.2026: "não exatamente 24 horas, mas sim um dia inteiro para o desenvolvimento somente do MVP para entrega ao cliente"). A rotina, nas palavras do condutor: "24 horas -> primeiro mvp/primeiro prototipo -> primeira checagem do cliente -> segunda checagem -> entrega final". Revoga a regra de 08.11.2026 que dava à direção de arte um prazo próprio (2, 3 ou 5 dias úteis) antes do relógio, o rascunho em 24 horas contado da aprovação do caderno e a publicação em 7, 10 ou 15 dias úteis depois da aprovação do rascunho.

**Regra.** Todo projeto de cliente tem cinco marcos, os mesmos em todo plano (o plano muda a quantidade de páginas, não o calendário: a decisão dos sócios de 11.11.2026 sobre o movimento e a qualidade). D0 é a hora em que o **briefing completo** chega ao grupo: o formulário com os campos ● preenchidos, as fotos e o logotipo em arquivo original e o contrato assinado, com a primeira parcela paga ou com data (etapa 1). A hora fica escrita na capa do formulário e no "Estado" do `CLAUDE.md` do site; dela saem as quatro datas seguintes, em dias corridos.

| # | Marco | Quando | O que o cliente recebe | O que o cliente faz |
|---|---|---|---|---|
| 0 | **O briefing completo** | D0, com a hora | O calendário dos quatro marcos seguintes, com as datas, por escrito (a mensagem do vendedor, abaixo) | Já fez: a visita, o material, o contrato |
| 1 | **O MVP (o primeiro protótipo)** | D+1, o dia inteiro só para ele; apresentado no fim do dia | **A apresentação** do protótipo navegável, numa chamada ou visita, com Gabriel Ribeiro Ota Yida e o condutor; depois, o vínculo no endereço temporário (com `noindex`): as páginas do MVP do plano (etapa 8), na direção escolhida, com os textos do briefing e as fotos reais, na mesa e no celular | Assiste, pergunta e dá a primeira impressão. Não aprova nada ainda: o que disser, e o que anotar depois navegando, se junta para a primeira checagem |
| 2 | **A primeira checagem** | D+5 | O protótipo com a direção completa: o caderno da direção aprovado pelo condutor e a mesa construída por ele | A consulta: aprova a direção de arte (as cores, as fotos, o tom) e confere os fatos e os textos. Os pedidos dele são a **primeira rodada** |
| 3 | **A segunda checagem** | D+10 | O site completo no endereço temporário: a mesa e o celular, as funcionalidades do plano (os módulos com a coleta desligada até o contrato de operador), os textos legais, com a primeira rodada aplicada | A consulta: confere tudo. Os pedidos dele são a **segunda rodada**; responde o que a publicação pede dele (o domínio, o registro, as autorizações) |
| 4 | **A entrega final** | D+15 | O site publicado no domínio, o guia do dono e os acessos | Aprova por escrito o que está no ar (mensagem basta). A segunda parcela da criação |

**As duas checagens são as duas rodadas incluídas** (contexto comercial, §4). Cada uma é uma consulta marcada (uma chamada ou uma visita de 30 minutos, com Gabriel Ribeiro Ota Yida, e com o condutor quando a direção está em jogo), e não um fluxo aberto de mensagens: o que o cliente mandar entre elas se anota e entra na lista da checagem seguinte. Os pedidos de cada checagem saem numa lista só, por escrito, com a resposta do Atlas a cada um (incluído, ou orçado antes de ser feito, nunca cobrado depois: etapa 9). Uma terceira rodada é orçada.

**O que desloca as datas.** O atraso do cliente (o material que falta, a checagem desmarcada, a resposta que não vem em dois dias) desloca os marcos seguintes na mesma medida, com a data anotada no `decisoes.md` e avisada a ele por escrito; o atraso do Atlas não desloca nada. O plano menor pode entregar antes, nunca depois. A coleta de dados (formulário, Agenda) não segura a entrega: o site vai ao ar com ela desligada, e ela se liga depois do contrato de operador.

**O que se faz entre os marcos** (as etapas da seção 2 e as sub-etapas do roteiro, `../01-roteiro-da-sessao.md`):

| Quando | O quê | Quem |
|---|---|---|
| **D0 e D+1 · o MVP** | | |
| D0, ao receber (ou no começo do D+1, se o material chega no fim do dia) | A abertura do repositório (etapa 2); a leitura do briefing e a conferência das fotos (`conferir-fotos`); a verificação normativa do nicho (etapa 3) | Sócio de desenvolvimento, Claude Code |
| D+1, a manhã | A direção curta: a imersão e a estratégia (N1, N2), as referências e dois ou três conceitos com uma rota cada (N3). **Parada do condutor:** a rota | Claude Code; Matheus Castro Oliveira de Luna Garcia |
| D+1, até o meio do dia | As telas-chave da rota: a capa e uma página interna, na mesa e no celular (a N4 curta), no caderno curto. **Parada do condutor:** a aprovação do caderno curto, que abre o código (`00-principios.md`, seção 7.1) | Claude Code; Matheus Castro Oliveira de Luna Garcia |
| D+1, a tarde | O conteúdo das páginas (etapa 5) e o MVP (etapa 8, o que ele contém por plano): a composição da rota, o texto e as fotos reais, a mesa e o celular legíveis, as entradas do movimento | Claude Code, sob revisão |
| D+1, o fim da tarde | A régua sem falha de acessibilidade e de conformidade; a publicação no endereço temporário, com `noindex` (etapa 8); a conferência; o roteiro da apresentação (a direção escolhida e o porquê dela, o caminho pelas páginas, o que ainda vem até a primeira checagem) | Sócio de desenvolvimento; Matheus Castro Oliveira de Luna Garcia |
| D+1, o fim do dia | **A apresentação do MVP ao cliente**; as primeiras impressões anotadas para a lista da primeira checagem; o vínculo e a mensagem do MVP (abaixo) | Gabriel Ribeiro Ota Yida, com o condutor |
| **D+2 a D+5 · até a primeira checagem** | | |
| D+2 a D+4 | A direção completa: as telas-chave de todas as páginas (N4) e o protótipo de movimento (N5), no caderno; a aprovação do caderno pelo condutor | Claude Code; Matheus Castro Oliveira de Luna Garcia |
| D+3 a D+5 | A mesa construída pelas telas aprovadas (N6), página a página, com a porta da mesa | Claude Code; Matheus Castro Oliveira de Luna Garcia |
| D+5 | **A primeira checagem**; a lista da primeira rodada | Gabriel Ribeiro Ota Yida, com o condutor |
| **D+5 a D+10 · até a segunda checagem** | | |
| D+5 a D+7 | A primeira rodada aplicada (etapa 9); as telas do celular desenhadas e aprovadas pelo condutor (N7) | Claude Code; Matheus Castro Oliveira de Luna Garcia |
| D+7 a D+9 | O celular construído (N7); o polimento (N8); as funcionalidades e os módulos, com a coleta desligada; a porta do rascunho (etapa 7, N9) | Claude Code; Matheus Castro Oliveira de Luna Garcia |
| D+10 | **A segunda checagem**; a lista da segunda rodada; o pedido do domínio, se ainda falta | Gabriel Ribeiro Ota Yida, com o condutor |
| **D+10 a D+15 · até a entrega final** | | |
| D+10 a D+12 | A segunda rodada aplicada; o apontamento do domínio (a propagação leva horas); a reavaliação anti-IA com o texto e as fotos finais | Claude Code; sócio de desenvolvimento |
| D+12 a D+14 | A porta de conformidade (etapa 10); a publicação no domínio e a conferência no ar (etapa 11) | A definir pelos sócios (decisão 55); Matheus Castro Oliveira de Luna Garcia |
| D+15 | **A entrega final** (etapa 12): o resumo, o guia do dono, os acessos; o aceite por escrito; a segunda parcela | Gabriel Ribeiro Ota Yida e quem os sócios definirem para o suporte (decisão 55) |

**As mensagens ao cliente,** sempre as mesmas, pelo canal combinado no briefing (Gabriel Ribeiro Ota Yida):
- **No D0:** "Recebemos tudo hoje, às [hora]. Amanhã é o dia do seu primeiro protótipo: no fim do dia, às [hora], nós o apresentamos ao senhor, por [chamada ou visita]. As duas checagens com o senhor ficam para [D+5] e [D+10], e a entrega do site publicado, para [D+15]."
- **Depois da apresentação do MVP:** "Este é o primeiro protótipo do seu site, que vimos juntos: ainda não é o site publicado, e o endereço é provisório. Navegue com calma e anote o que quiser; vamos ver tudo na primeira checagem, em [D+5]."
- **Na véspera de cada checagem:** o lembrete com a hora e o vínculo.
- **Depois de cada checagem:** a lista dos pedidos, com a resposta a cada um.

**Objetivo.** A ata prometia o rascunho em 24 horas, contadas no relógio, e não dizia o que vinha depois; a regra de 08.11.2026 pôs a direção de arte antes do relógio e deixou o cliente sem data por até uma semana. O calendário dá ao cliente cinco datas desde o primeiro dia, uma consulta só por rodada e uma única lista por vez, e à equipe o que fazer entre elas. A direção de arte continua a etapa principal e de maior esforço (`00-principios.md`, seção 7.1): a curta, aprovada pelo condutor no meio do dia do MVP, antes de qualquer código dele, e a completa, aprovada até a primeira checagem. O dia inteiro, e não as 24 horas do relógio, porque a hora em que o material chega (às vezes à noite) não pode decidir a hora da apresentação.

**A medir.** O calendário não foi cronometrado num cliente com ele desde o D0; o site da Andreia Meireles (o primeiro com a direção nova) correu antes da decisão. Mede-se no próximo cliente de cada plano, e esta tabela se corrige pelo que se medir (etapa 14).

---

## 4. O que interrompe a produção

| Situação | O que fazer |
|---|---|
| Campo bloqueante do briefing vazio | Parar; pedir ao sócio do briefing; recalcular o prazo a partir da chegada |
| Norma sem fonte primária, ou leitura duvidosa | Aplicar a leitura cautelosa e registrar; se a dúvida for central (preço, imagem de paciente), parar e consultar |
| Pedido do cliente que fere a norma do conselho | Recusar, explicar com a norma, registrar |
| Pedido fora do plano | Orçar antes; nunca fazer e cobrar depois |
| Foto insuficiente ou de baixa qualidade | Pedir os originais ou nova sessão pelo protocolo, no dia (`08-imagem-e-fotografia.md`), e avisar o condutor, de preferência na imersão, antes da direção; até lá, compor na moldura que o original aguenta, com o repertório de banco que não se passe pelo cliente (`08-imagem-e-fotografia.md`, seção 2.2) e os substitutos sem foto (tipografia em escala, mapa do bairro, número como elemento gráfico); nunca a foto esticada, nunca o banco como prova do cliente, nunca IA fora da exceção marcada |
| Régua com falha ou anti-IA com marca de peso alto | Não enviar o rascunho |
| Dependência fora da lista aprovada (`13-tecnologia-e-estrutura.md`, seção 10.0) | Pedir autorização (`13-tecnologia-e-estrutura.md`, seção 9) |
| Código pedido antes da aprovação do caderno da direção | Não começar; levar o caderno ao condutor (`00-principios.md`, seção 7.1) |

---

## 5. O que fica registrado no repositório do cliente

| Arquivo | Conteúdo | Quando |
|---|---|---|
| `CLAUDE.md` | O cabeçalho do cliente e as regras de trabalho (modelo em `modelos/claude-do-projeto.md`) | Etapa 2 |
| `briefing.md` | O briefing completo, com a data em que chegou | Etapa 1 |
| `identidade.md` | A direção de arte e os tokens, com a aprovação do caderno (a data, o nome e o caminho do PDF) | Etapa 4 |
| `direcao/` | O caderno da direção em HTML e CSS: as rotas, as telas-chave da mesa e, no passe do celular, as do celular, com o `app/identidade.css` do site (`../03-da-identidade-ao-codigo.md`, seção 0) | Etapa 4; o celular, na etapa 6 |
| `material/direcao/` | O caderno em PDF e os PNG a dpr 2 (fora do git: levam as fotos do cliente) | Etapa 4 |
| `registros/licencas-de-imagem.md` | A licença de cada imagem ou vídeo de terceiros publicado (modelo em `modelos/licencas-de-imagem.md`) | Quando o repertório entra |
| `decisoes.md` | Cada decisão, com data e razão: normas, exceções, pedidos, rodadas | Sempre |
| `.regua/relatorio.json` | O último relatório da régua (fora do git) | A cada verificação |
| `registros/aprendizado-do-kit.md` | O que o site ensinou ao kit: as anotações, o fecho, os 30 dias e as propostas com a decisão (modelo em `modelos/aprendizado-do-kit.md`) | Desde a primeira anotação; etapa 14 |
| `registros/teste-da-tarefa--<aaaa-mm-dd>.md` e `registros/guia-do-dono.md` | O teste da tarefa com pessoas e o guia do dono (modelos em `../qualidade/modelos/teste-da-tarefa.md` e `modelos/guia-do-dono.md`) | Etapas 11 e 12 |
| `registros/` | Os relatórios de QA do rascunho e da publicação, os defeitos, as explorações e a lista de publicação, com o nome tipado de cada modelo (`../qualidade/modelos/README.md`) | Etapas 7, 9 e 11 |
