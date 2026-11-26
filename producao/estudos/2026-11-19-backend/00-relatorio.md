---
tipo: estudo
estado: historico
atualizado: 2026-11-19
descricao: "O pedido (o condutor, 19.11.2026): \"Quero que você defina nossa tecnologia como Node.js, utilizando do Prisma como módulo central dentro do banco de dados, mas estruturalmente o Node.js."
---

# O back-end dos sistemas integrados: Node.js, Prisma, REST e WebSocket (19.11.2026)

> **O pedido** (o condutor, 19.11.2026): "Quero que você defina nossa tecnologia como Node.js, utilizando do Prisma como módulo central dentro do banco de dados, mas estruturalmente o Node.js. Para a decisão do tipo de banco de dados, você pode alterar entre os que você achar melhor, como bancos relacionais MySQL ou ir além do Prisma e adicionar [Redis e] NoSQL. Mas o foco é utilizar do Prisma. Para requisições e derivados, podemos utilizar de APIs REST e WebSockets. Faça o estudo e análise para a implementação desses fatores em futuros projetos ponta a ponta, que visam utilizar de APIs de pagamento, estoques, faturamentos, logins e derivados, para sair de projetos landing pages para sistemas integrados, buscando o melhor possível da engenharia."
>
> **O que é este documento:** o estudo e a análise, com uma prova medida do Prisma nos dois bancos candidatos. **Nada foi aplicado ao kit**: a esteira, a base, os módulos e a lista aprovada estão como estavam. O que pede decisão está na seção 10.
>
> **As marcas:** [V] lido na fonte primária, com a URL na seção 12 (todas lidas em 19.11.2026); [M] medido aqui, na prova da seção 9; [I] inferência ou recomendação deste estudo.

---

## 1. A resposta curta

| Camada | A escolha | Por quê, em uma linha |
|---|---|---|
| Runtime | **Node.js 24 LTS** agora; a 26 LTS depois da quarentena do kit | A 26 é a LTS ativa desde 28.10.2026, a 24 está em manutenção até 30.04.2028, a 22 acaba em 30.04.2027 [V]; a máquina do Atlas tem a 22.17.1 [M] |
| Acesso a dados | **Prisma ORM 7.10.x, travado** (`prisma@7.10.1` e `@prisma/client@7.10.1`, exatos) | É o centro pedido; o 7 é o estável, e o `latest` do CLI no npm já instala o **8.0.0-rc.34**, uma reescrita sem `schema.prisma`, `generate` nem `migrate dev` [V] |
| Banco principal | **PostgreSQL 18**, com o `@prisma/adapter-pg` | O mais bem servido pelo Prisma hoje e no 8 (RC; o MySQL do 8 está em prévia inicial) [V]; passou 11 de 11 na prova [M]; o `jsonb` cobre o "documento" sem um segundo banco [I] |
| Banco dos sites de hoje | **MySQL**, só onde o site fica no web app da Hostinger (o formulário, a Agenda) | É o único banco do plano compartilhado [V]; no Prisma, pelo `@prisma/adapter-mariadb` (não há adapter de `mysql2`) [V] |
| Memória rápida | **Valkey 9** (BSD-3), não o Redis 8 | A fila, o limite de tentativas, o cache e o pub/sub do tempo real; o Redis 8 saiu em RSAL, SSPL ou AGPLv3 [V] |
| NoSQL de documentos | **Nenhum** (nem MongoDB) | O Prisma 7 não suporta MongoDB, e o 8 o tem sem transações [V]; pagamento, estoque e nota pedem transação [I] |
| API | **Fastify 5** com **Zod 4** e OpenAPI (`@fastify/swagger`), REST versionado (`/v1`) | O esquema valida, tipa e documenta de uma vez [V/I] |
| Tempo real | **WebSocket** pelo `@fastify/websocket` (o `ws`), com o pub/sub do Valkey entre instâncias; o Socket.IO quando o produto pede salas e confirmação | O WebSocket nunca é a fonte da verdade: avisa, e o cliente relê pelo REST [I] |
| Tarefas | **BullMQ 6** sobre o Valkey, num processo próprio (o *worker*) | O webhook, o e-mail, a nota fiscal, a reconciliação [V/I] |
| Login | **Better Auth** (MIT), com o adapter do Prisma e a sessão no banco | O Auth.js passou à equipe dele (22.09.2025) e o Lucia foi descontinuado [V] |
| Hospedagem | **VPS da Hostinger em São Paulo, com Docker Compose**; o gerenciado (Fly.io em `gru`, AWS ou Google em São Paulo) quando o cliente pede SLA | **O web app Node.js da Hostinger não aceita WebSocket de entrada nem processo permanente** [V] |

**A consequência maior:** o sistema integrado não cabe na hospedagem dos sites de hoje. O web app da Hostinger roda um processo por site, corta a requisição em 120 s, para os processos em segundo plano a cada implantação, não tem Redis nem Docker e só aceita WebSocket de saída [V]. A API, o tempo real e as tarefas pedem um servidor próprio.

---

## 2. O ponto de partida: o que o kit tem hoje

- **A pilha** (`../../esteira/13-tecnologia-e-estrutura.md`, seção 1): Next.js 16.4.5 no App Router, publicado como web app Node.js na Hostinger Business; o Node 22.
- **Os módulos** (`../../modulos/README.md`): o formulário e a Agenda, com `nodemailer` e `mysql2`, em **SQL direto**. O README diz, com todas as letras: "O Drizzle e o Prisma, que a especificação citava para o esquema, **não** são usados". A Agenda tem a porta certa para a troca: o banco entra pela interface `Repositorio`, com a versão em memória e a de MySQL (`repositorio-mysql.ts`), e as regras ficam fora do `"use server"` (`processar.ts`). Um `repositorio-prisma.ts` entraria sem tocar na regra [I].
- **O que a Agenda já mediu e serve aqui:** 87 MiB parado e 602 MiB com seis entradas simultâneas no painel, pelo `scrypt` (`../../esteira/14-funcionalidades/05-agenda.md`, seção 15). O custo do *hash* de senha num servidor pequeno é real, e entra no dimensionamento do login (seção 6.4).
- **O site da Andreia Meireles** é o caso mais adiantado: o painel da Agenda com sete seções, os números, os avisos por e-mail e a demonstração com credencial em `scrypt`.

O kit foi feito para o site de marca: a página existe sem script, nenhum pedido a outro domínio, nenhum cookie fora o do painel. O sistema integrado mantém o princípio e precisa de exceções escritas (seção 8).

---

## 3. As restrições que decidem a arquitetura

1. **A Hostinger, web app Node.js** (Business e Cloud) [V]:
   - só WebSocket de saída; "Socket.IO" e conexões de entrada, não;
   - um processo Node.js por site; a requisição cortada em 120 s; o *worker* sempre ligado para a cada implantação ou reinício;
   - sem portas próprias, Docker, Redis nem Bun;
   - o cron de Node.js existe desde 08.10.2026: em UTC, parado aos 30 minutos, sem as variáveis do site (pede `--env-file` ou um `curl` a uma rota protegida);
   - os bancos: só o MySQL do plano; o PostgreSQL, o MongoDB e o Redis, só no VPS; o PostgreSQL externo é aceito;
   - **o VPS** tem data center em São Paulo, o Docker Manager (Compose, Traefik com HTTPS) e o modelo Ubuntu 24.04 com Docker; a região é fixa (trocar reinstala e apaga).
2. **O Next.js 16** [V]: os Route Handlers aceitam GET, POST, PUT, PATCH, DELETE, HEAD e OPTIONS, com *streaming*, e não citam WebSocket. O guia "Backend for Frontend" diz que "Next.js backend capabilities are not a full backend replacement", e recomenda o `rewrites` ou um Route Handler que repassa a outro back-end. O servidor customizado "should only be used when the integrated router of Next.js can't meet your app requirements", e não se combina com o `output: "standalone"` que o kit usa.
3. **O Prisma em troca de geração** [V]:
   - o ORM 7 é o estável (7.10.1, de 15.10.2026; Apache-2.0); o 8 é uma reescrita em RC, e o `npm install prisma` sem versão já instala o CLI do 8, que não lê o `schema.prisma`;
   - o 7 recebe correções por 18 meses depois do 8 final; as correções de segurança do 6 acabaram hoje;
   - no 8: o PostgreSQL em RC, o MySQL em prévia inicial, o MongoDB sem transações, sem `increment` e `decrement`; o `.forUpdate()` existe lá e não no 7.
4. **O Prisma 7 por dentro** [V]: o cliente sem o motor em Rust; o *driver adapter* obrigatório; ESM; a URL no `prisma.config.ts`; o gerador `prisma-client` com `output` fora do `node_modules`; o `$use` (o *middleware*) e o Metrics saíram; o *pool* é o do driver (o `pg` com 10 conexões e **nenhum** tempo-limite de conexão por padrão; o `mariadb` com 10 e 1 s).

---

## 4. A arquitetura

```
                 navegador (o site e o painel; WebSocket só da mesma origem)
                                   │  https://dominio
                    ┌──────────────┴──────────────┐
                    │  proxy (Traefik ou Caddy)   │  TLS, HTTP/2, limite de corpo
                    └───┬───────────┬─────────┬───┘
                 /      │   /api/*  │   /ws   │
           ┌────────────┴─┐  ┌──────┴─────────┴──────┐        ┌───────────────┐
           │ web: Next 16 │  │ api: Fastify 5        │◄──────►│ provedores:   │
           │ (as páginas, │  │ REST /v1 + WebSocket  │ webhook│ pagamento,    │
           │ o painel)    │  │ Zod → OpenAPI         │        │ nota fiscal,  │
           └──────┬───────┘  └──┬─────────┬──────────┘        │ e-mail        │
                  │  REST       │ Prisma  │ pub/sub, limite   └──────▲────────┘
                  └────────────►│         │                          │
                          ┌─────┴───┐ ┌───┴────┐  ┌──────────────────┴──┐
                          │Postgres │ │Valkey 9│◄─┤ worker: BullMQ 6    │
                          │ 18      │ └────────┘  │ a saída (outbox),   │
                          └────▲────┘             │ a nota, o e-mail,   │
                               └──────Prisma──────┤ a reconciliação     │
                                                  └─────────────────────┘
```

**As decisões de forma** [I]:
- **A mesma origem.** O proxy serve o site em `/`, a API em `/api` e o tempo real em `/ws`, no mesmo domínio. O navegador continua sem pedido a outro domínio, o cookie de sessão vale para os três, e a política de conteúdo fica com `connect-src 'self'`.
- **Três processos, um banco.** `web`, `api` e `worker` são imagens separadas do mesmo repositório. O Next não fala com o banco do sistema: chama a API (no servidor, pela rede interna). Assim a regra de negócio tem um dono só, e o painel, um aplicativo ou um parceiro usam a mesma API.
- **O domínio puro no meio.** Como na Agenda: as regras (o pedido, o estoque, o faturamento) são funções e máquinas de estado sem banco, testadas com `node:test`; o Prisma entra por uma porta. É o que deixa o 7 trocar pelo 8 sem reescrever o negócio.

**O repositório** (um monorepo de *workspaces* do npm, sem ferramenta nova) [I]:

| Pasta | O que tem |
|---|---|
| `apps/web` | O Next 16, como a base de hoje: as páginas, o painel, a régua |
| `apps/api` | O Fastify: as rotas REST por recurso, o WebSocket, o recebimento dos webhooks, o login |
| `apps/worker` | As filas do BullMQ e as tarefas periódicas |
| `pacotes/banco` | O `schema.prisma`, as migrações, o `prisma.config.ts`, o cliente gerado e os repositórios |
| `pacotes/contratos` | Os esquemas Zod de cada rota: a validação na API, o tipo no web e o OpenAPI gerado |
| `pacotes/dominio` | As regras puras e as máquinas de estado, com os testes |
| `infra/` | O `compose.yaml`, o proxy, a cópia de segurança e o restauro |

---

## 5. O banco: PostgreSQL, MySQL, Valkey e o NoSQL

### 5.1 · PostgreSQL ou MySQL

| | PostgreSQL 18 | MySQL 8.4 |
|---|---|---|
| No Prisma 7 | `@prisma/adapter-pg` sobre o `pg` 8.23 [V/M] | `@prisma/adapter-mariadb` sobre o `mariadb` 3.5.4; o `mysql2` da lista aprovada não serve [V] |
| No Prisma 8 (o próximo) | RC [V] | Prévia inicial [V] |
| A prova (seção 9) | **11 de 11** [M] | **10 de 11**: 10 de 1000 transações recusadas (P2028) com o produto disputado por 20 e a espera padrão de 2 s [M] |
| Documento e flexibilidade | `jsonb` com índice | `JSON`, sem o mesmo índice [I] |
| A fila no próprio banco | `SKIP LOCKED`; o BullMQ 6 e o pg-boss rodam sobre ele [V] | Sem fila madura conhecida [V/I] |
| Onde roda | VPS; gerenciado em São Paulo (RDS, Cloud SQL, Neon, Supabase, Fly) [V] | Também no plano compartilhado da Hostinger [V] |

**A recomendação** [I]: **PostgreSQL para todo sistema integrado**; o MySQL fica para o site de marca no web app da Hostinger, onde é o único banco. A recusa do MySQL na prova não é "o MySQL é lento" (a latência foi parecida, seção 9): é o sinal de que a fila de conexões tem de ser dimensionada, e de que o Postgres aguentou a mesma carga sem ajuste. O peso maior é o rumo do Prisma: o 8 chega primeiro ao Postgres.

### 5.2 · O Valkey (o "Redis" do pedido)

O Valkey é o *fork* do Redis 7.2 feito antes da troca de licença, mantido na Linux Foundation, BSD-3; a 9.2.0 saiu hoje [V]. O Redis 8 é RSALv2, SSPLv1 ou AGPLv3, à escolha [V]. Para o Atlas, o Valkey tira a dúvida da licença sem mudar o protocolo [I]. O cliente: o `redis` (node-redis) 6.x, que o README do `ioredis` 6 recomenda para projeto novo [V]; a compatibilidade com o Valkey se confere na primeira instalação [I].

**O que vai nele, e o que não** [I]:
- **vai:** as filas do BullMQ; o limite de tentativas do login e da API; o pub/sub que leva o evento do *worker* às instâncias do WebSocket; o cache de leitura que pode ser perdido;
- **não vai:** nada que não possa sumir. O pedido, o pagamento, o estoque, a sessão e a nota ficam no Postgres. O Valkey cai e volta sem perder dado de negócio.

### 5.3 · O NoSQL de documentos

O Prisma 7 não suporta o MongoDB (a orientação é ficar no 6.19), e o 8 o tem em acesso antecipado, sem transações [V]. Os quatro domínios pedidos (pagamento, estoque, faturamento, login) precisam justamente da transação entre tabelas. O catálogo com atributos variáveis, o evento bruto do webhook e o XML da nota cabem numa coluna `jsonb` [I]. **Recomendação: nenhum banco de documentos** até um problema que o `jsonb` não resolva.

---

## 6. Os quatro domínios

### 6.1 · O estoque

O defeito clássico é ler o saldo e gravar o valor lido: dois compradores leem 1 e ambos compram. **Na prova, 50 compras sobre um estoque de 10, assim, venderam 50 nos dois bancos** [M].

**As regras** [I, com a prova onde marcado]:
1. **O decremento atômico com condição,** na mesma transação que cria o pedido: `updateMany({ where: { id, estoque: { gte: n } }, data: { estoque: { decrement: n } } })`, e o pedido só nasce com `count === 1`. **50 compras, 10 aceitas, 40 esgotadas, estoque 0, nos dois bancos** [M].
2. **Vários itens: os bloqueios na ordem do id.** Sem ordenar, 40 pedidos de dois itens em ordens opostas deram impasse: 20 de 40 recusados no MySQL e 38 de 40 no Postgres (P2034 e P2028), sem perder estoque; **ordenados, 40 de 40** [M]. A regra é ordenar e tentar de novo o P2034, como a documentação manda [V].
3. **O controle otimista** (o campo `versao`) onde a disputa é rara, como a edição do cadastro: 10 de 10 vendas certas, ao custo de 174 a 223 tentativas para 30 compradores [M]. No produto disputado, o decremento atômico gasta menos.
4. **O razão de movimentos.** O saldo é a soma de uma tabela de movimentos que só cresce (a entrada, a venda, a devolução, o ajuste, com quem e por quê), e a coluna `estoque` é o atalho conferido por ela. É o que responde à pergunta "para onde foi a unidade".
5. **A reserva com prazo.** O checkout reserva a quantidade por alguns minutos; uma tarefa do *worker* devolve a reserva vencida; o pagamento confirmado converte a reserva em venda.
6. **O SKU disputado** (o lançamento, a promoção) concentra os bloqueios numa linha: dimensionar o *pool* e o `maxWait` pela medida, e não pelo padrão (seção 9).

### 6.2 · O pagamento

**Os provedores** (as páginas de desenvolvedor de cada um) [V, salvo o marcado]:

| | Pix | Recorrência | Split | SDK oficial de Node | A prova do webhook | A idempotência |
|---|---|---|---|---|---|---|
| Mercado Pago | sim | Assinaturas, com Pix, cartão e boleto | 1:1 e 1:N | `mercadopago` 3.6.2 | `x-signature` (HMAC), com o validador no SDK; a notificação do QR Code não é assinada | `X-Idempotency-Key`, obrigatória em pagamentos e estornos |
| Stripe (conta BR) | sim | Billing; as páginas se contradizem sobre a recorrência na conta BR | Connect | `stripe` 23.2.0 | `Stripe-Signature`, HMAC sobre o corpo cru | `Idempotency-Key`, 24 h |
| Pagar.me | sim | assinaturas e planos | recebedores | `@pagarme/pagarme-nodejs-sdk` 7.0.2 | não documentada na página lida | `Idempotency-Key`, 24 h (fonte comercial da Stone) |
| Asaas | sim [I] | sim, com o Pix Automático | sim | só Java; o `asaas` do npm é de terceiro | um token fixo no cabeçalho, sem HMAC; "pelo menos uma vez" | sem cabeçalho; o `externalReference` |
| PagBank | sim [I] | sim | sim | nenhum | `x-authenticity-token`, SHA-256 de `{token}-{payload}` | cabeçalho próprio |

**O cartão e o PCI DSS 4.0.1:**
- **O checkout hospedado (o redirecionamento) é o padrão do Atlas** [I]: o cartão nunca passa pelo nosso servidor nem pela nossa página. Os cinco o oferecem [V/I].
- O SAQ A de janeiro de 2025 (em vigor desde 31.03.2025) tirou os requisitos 6.4.3, 11.6.1 e 12.3.1 e pôs no lugar o critério de que o site "não é suscetível a ataques de scripts"; pela FAQ 1588, esse critério alcança a página que **embute** o formulário do provedor (o iframe), e não o redirecionamento; cumpre-se pelo inventário e pela integridade dos scripts (como o 6.4.3 e o 11.6.1) ou pela confirmação escrita do provedor [V].
- O cartão cifrado ou tokenizado por script na nossa própria página tende ao SAQ A-EP, bem mais pesado [I]: só com decisão.
- **Guardar** só o identificador do provedor e o token, nunca o número do cartão nem o código de segurança [I].

**O fluxo** [I, com a prova onde marcado]:
1. O pedido nasce com a chave de idempotência e a reserva do estoque (seção 6.1); o servidor cria a cobrança no provedor com a **mesma** chave como `Idempotency-Key`, para que a nova tentativa não cobre duas vezes.
2. O webhook chega à API: confere a assinatura sobre o **corpo cru** (antes de qualquer `JSON.parse` do Fastify), grava o evento bruto com a chave única `(provedor, idExterno)`, responde 200 depressa e deixa o resto ao *worker*. Na prova, 30 entregas simultâneas do mesmo evento, 1 aplicada [M].
3. **O webhook não é a verdade, é o aviso:** o *worker* relê o pagamento na API do provedor antes de mudar o estado (o Asaas, sem HMAC, e o QR Code do Mercado Pago, sem assinatura, tornam isso obrigatório).
4. A reconciliação diária: a lista do provedor contra o banco, e o que não bate vira alerta.
5. **O Pix depois da venda:** o MED 2.0 (Resolução BCB 493) é obrigatório desde 02.02.2026, com adequação até 10.05.2026 [V]; a devolução chega como disputa (na Stripe, `charge.dispute.created`, sem contestação, debitada do saldo) [V]. A máquina de estados do pagamento tem o estado "devolvido" depois de "pago", e o estoque e a nota reagem a ele [I].
6. **O Pix Automático** (desde 16.06.2025 [I, imprensa]): a cobrança vai de 2 a 10 dias corridos antes da liquidação; a nova tentativa, em até 3 datas e 7 dias, se a política da autorização permitir; o pagador pode cancelar a autorização [V, guia do Banco Central v1.3]. A assinatura se modela como autorização mais cobranças, cada uma com o seu estado [I].

**A escolha do provedor é do cliente** (é a conta dele, com as taxas dele) [I]. O kit traz a porta (`Provedor`, com criar a cobrança, conferir o webhook, ler o pagamento e estornar), e cada provedor é um adaptador com o seu teste, como o `Repositorio` da Agenda. Pela tabela, o Mercado Pago e a Stripe são os de integração mais segura (o SDK oficial de Node, o HMAC e a idempotência documentados) [I].

### 6.3 · O faturamento (a nota fiscal)

**A regra de 2026** [V]:
- **A NFS-e de padrão nacional:** a LC 214/2025, art. 62, obriga o município a emitir no padrão nacional ou a compartilhar a nota desde 2026, sob pena de suspensão das transferências voluntárias (§ 7º); a Resolução CGSN 191/2026 obriga a ME e a EPP do Simples a usar o Emissor Nacional, pela web ou por API, desde 01.11.2026.
- **A API oficial** da Sefin Nacional existe, com a produção restrita para teste; a conexão se identifica por certificado digital e o XML vai assinado. O certificado ICP-Brasil A1 é o que cabe num servidor, e a API é gratuita [I].
- **A Reforma (CBS e IBS):** em 2026 não há recolhimento, a apuração é informativa e o campo vazio não gera multa; os campos de IBS e CBS são obrigatórios na NF-e e na NFC-e desde 03.08.2026 e, para o Simples, desde 01.01.2027 (Ato Conjunto 4/2026); o Ato Conjunto 7/2026 (DOU de 13.11.2026) passou a NFS-e com IBS e CBS para 01.01.2027 ou 01.03.2027, conforme o caso.

**Os emissores terceirizados** [V, salvo o marcado]:

| | Emite | Teste | Webhook | Pacote de Node |
|---|---|---|---|---|
| Focus NFe | NF-e, NFC-e, NFS-e e NFS-e Nacional | homologação, sem validade fiscal | sim ("gatilhos") | nenhum (a API HTTP) |
| NFE.io | NFS-e, NF-e e NFC-e | não confirmado [I] | sim | `nfe-io` 6.0.2 |
| PlugNotas (TecnoSpeed) | NF-e, NFC-e e NFS-e [fonte secundária] | sandbox [fonte secundária] | sim [fonte secundária] | não conferido |
| eNotas | NFS-e e NF-e | não confirmado | não confirmado | não conferido |

**A recomendação** [I]:
- **O emissor terceirizado como padrão**, pela porta `Emissor` (emitir, consultar, cancelar, receber o webhook), como o provedor de pagamento. O layout muda em 2027 (os campos da Reforma, as datas que o Ato 7 acabou de mover); quem acompanha a mudança é o emissor, e o Atlas troca o adaptador, não o sistema.
- **A API nacional direta** só para o prestador de serviço do Simples que o pedir, com o certificado A1 do cliente guardado como segredo, fora do repositório e do banco, e a renovação anual na agenda.
- **A nota nasce do pagamento confirmado,** pela tabela de saída (seção 7), nunca dentro da requisição do cliente; o XML e o PDF se guardam pelo prazo fiscal; a rejeição da prefeitura volta ao painel do dono com a razão, e o cancelamento segue o prazo do município.
- **O que é regra tributária não é do Atlas:** a natureza da operação, o código do serviço, a alíquota e o regime vêm do contador do cliente, por escrito, antes da primeira nota.

### 6.4 · O login

- **A biblioteca:** o **Better Auth** (MIT; 1.7.26 de 18.11.2026, a entrar pela quarentena de 7 dias) com o adapter oficial do Prisma (`@better-auth/prisma-adapter`, documentado com o Prisma 7; **o 8 ainda não é suportado**) [V]. Traz e-mail e senha, OAuth, 2FA (TOTP, OTP, códigos de recuperação), passkeys pelo SimpleWebAuthn e organizações com papéis [V]. O Auth.js passou à equipe do Better Auth em 22.09.2025 e recomenda o Better Auth para projeto novo; o Lucia foi descontinuado em março de 2025 [V].
- **A sessão no banco, por cookie** (`Secure`, `HttpOnly`, `SameSite=Lax` ou `Strict`, o prefixo `__Host-`), expirada e invalidada no servidor; nunca o token em `localStorage` [V, OWASP]. O JWT como sessão sem estado pede lista de revogação, o que tira a vantagem dele [V, OWASP]. A mesma origem da seção 4 deixa o cookie servir à API e ao WebSocket.
- **A senha:** argon2id com 19 MiB, 2 iterações e paralelismo 1, no mínimo; ou o scrypt com N = 2^17, r = 8, p = 1 [V, OWASP]. O custo de memória multiplica pelas entradas simultâneas: a Agenda foi a 602 MiB com seis (seção 2). O limite de tentativas por conta e por IP no Valkey vem antes do *hash*, e o servidor se dimensiona pelo pior minuto [I].
- **Os papéis:** o dono, a equipe e o cliente final, com a permissão conferida na API em cada rota (nunca só no menu), e o 2FA obrigatório para quem mexe em dinheiro e estoque [I].
- **A régua:** o OWASP ASVS 5.0.0 (30.05.2025), nível 2 para sistema com pagamento, com cada requisito citado como `v5.0.0-x.y.z` [V/I].

### 6.5 · A API REST e o WebSocket

**O REST** [I]:
- os recursos no plural e versionados (`/api/v1/pedidos`), o contrato em Zod, o OpenAPI gerado do mesmo esquema;
- o erro no formato `application/problem+json` (RFC 9457), com o código próprio legível;
- a paginação por cursor, nunca por deslocamento, nas listas que crescem;
- o cabeçalho `Idempotency-Key` em todo POST que cria dinheiro ou estoque (a prova: 20 envios com a mesma chave, 1 pedido) [M];
- o limite de requisições por chave e por IP, e o corpo máximo no proxy.

**O WebSocket** [I]:
- a autenticação no aperto de mão, pelo cookie de sessão da mesma origem (no Socket.IO, o `handshake.auth` num `io.use` [V]);
- o evento nasce da tabela de saída (o *outbox*, seção 7), passa pelo pub/sub do Valkey e chega a cada instância: nenhum evento sai de dentro de uma transação que ainda pode desfazer;
- **o WebSocket avisa, o REST confirma:** a mensagem diz "o pedido 123 mudou", e a tela relê pelo REST; na reconexão, relê tudo. Assim a mensagem perdida não deixa a tela errada;
- o batimento (*ping*) e o fechamento da conexão parada; a sala por loja ou por painel, nunca a lista inteira de eventos para todos.

---

## 7. Os padrões que atravessam tudo

1. **A tabela de saída (*outbox*).** O que precisa acontecer fora do banco (o e-mail, a nota, o evento do tempo real, a chamada ao provedor) se grava como linha na mesma transação do fato; o *worker* a lê, executa e marca. Na prova, uma saída por pedido, nas 10 transações aceitas, e nenhuma nas 40 desfeitas [M].
2. **Toda tarefa é idempotente.** O *worker* pode rodar a mesma tarefa duas vezes (a queda no meio, a nova tentativa); a chave única no banco faz a segunda não ter efeito [M, no webhook].
3. **O dinheiro em centavos inteiros** (`Int` ou `BigInt`), nunca em ponto flutuante; a moeda gravada com o valor [I].
4. **A máquina de estados** do pedido, do pagamento e da nota, com as transições permitidas no `pacotes/dominio` e o histórico de cada transição [I].
5. **As migrações em duas fases** (expandir, migrar o dado, contrair), pelo `prisma migrate deploy` na implantação; o Migrate não tem volta automática, e a volta se gera antes com o `migrate diff` [V].
6. **A observação:** o registro em JSON pelo pino 10, sem dado pessoal; o rastreamento pelo OpenTelemetry (rastros, métricas e registros estáveis) [V]; a rota de saúde; o alerta do webhook que parou de chegar [I].
7. **A cópia de segurança restaurada,** e não só feita: a cópia diária fora do servidor e o restauro ensaiado antes de ir ao ar, com o tempo medido [I].
8. **Os segredos** no ambiente do servidor, nunca no repositório; o usuário do banco da API sem permissão de mudar o esquema (só o da migração tem) [I].
9. **Os testes:** as regras puras com `node:test`, como no kit; a integração contra o banco de verdade no Docker, como a prova da seção 9, que vira porta (a corrida do estoque, o webhook repetido, a idempotência, o impasse); a ponta a ponta com o Playwright, como hoje [I].

---

## 8. O que esbarra nas regras do kit

| A regra de hoje | Onde | O que o sistema integrado pede |
|---|---|---|
| Nenhum pedido a outro domínio | `../../esteira/13-tecnologia-e-estrutura.md`, seções 1 e 3.8; o `CLAUDE.md` de cada site | Servidor a servidor, nada muda. No navegador, o checkout hospedado ou os campos seguros do provedor são de outro domínio: uma exceção escrita, por provedor, com a política de conteúdo revista (seção 6.2) |
| Nenhum cookie fora o do painel | Idem | O cookie de sessão do login de clientes finais; e os do provedor de pagamento, na página dele |
| A hospedagem Hostinger Business, web app | Seção 1, "Hospedagem" | O VPS (ou o gerenciado), com custo, contrato e quem responde pelo servidor (seção 3) |
| A lista aprovada | Seção 10.0 | O `prisma`, o `@prisma/client`, os adapters e os drivers (`pg`, `mariadb`), o `fastify` e os plugins, o `zod`, o `better-auth`, o `bullmq`, o cliente do Valkey, o `pino` e o OpenTelemetry. O condutor definiu o Node e o Prisma; o resto entra pela regra da seção 9 |
| "Mudança na pilha de todos os sites passa pelos sócios" | Seção 9.1, item 6 | É uma linha nova de produto, ao lado do site de marca, que não muda [I]. O preço, o plano e a manutenção mensal são dos sócios (`../../esteira/03-planos.md`) |
| Os módulos em SQL direto (`mysql2`) | `../../modulos/README.md`, seção 3 | Manter a Agenda como está, ou dar-lhe um `repositorio-prisma.ts` pela porta `Repositorio` (seção 2) |
| A página existe sem script | `../../esteira/00-principios.md` | Vale nas páginas públicas; o painel e o checkout dependem de servidor, com o estado verdadeiro na falha, como o formulário já faz |

---

## 9. A prova (19.11.2026)

**Onde:** `prova/` (o esquema dos dois bancos, os dois `prisma.config.ts` e `prova.ts`), rodada na máquina do Atlas, no Node 22.17.1, com o Prisma 7.10.1, o MySQL 8.4 e o PostgreSQL 18 no Docker 29.9.3, os dados em memória (`tmpfs`), 10 conexões no *pool*. **Como repetir:** `npm ci` em `prova/`, os dois contêineres (`mysql:8.4` na 3317, `postgres:18-alpine` na 5437), `prisma db push` e `prisma generate` com cada `--config`, e `npx tsx prova.ts mysql|postgresql`.

| O que se provou | MySQL 8.4 | PostgreSQL 18 |
|---|---|---|
| Ler e gravar (o defeito) vende mais que o estoque | 50 vendidos de 10 | 50 vendidos de 10 |
| O decremento atômico com condição: 50 compras, estoque 10 | 10 aceitas, 40 esgotadas, estoque 0 | idem |
| A saída (*outbox*) na mesma transação | 10 saídas | 10 saídas |
| O controle otimista | 10 vendidos, 223 tentativas | 10 vendidos, 174 tentativas |
| Dois itens em ordens opostas, sem ordenar | 20 de 40 recusados (P2034), estoque coerente | 38 de 40 recusados (P2034 e P2028), estoque coerente |
| Os mesmos, com os bloqueios na ordem do id | 40 de 40 | 40 de 40 |
| O webhook entregue 30 vezes ao mesmo tempo | 1 aplicado, 29 pela chave única (P2002) | idem |
| A mesma chave de idempotência 20 vezes | 1 pedido | 1 pedido |
| O produto disputado por 20, com a espera padrão (2 s) | **10 de 1000 recusadas (P2028)** | 0 de 1000 |
| Com `maxWait` e `timeout` de 10 s | 0 de 1000 | 0 de 1000 |
| O pedido atômico, um por vez (300) | p50 2,7 ms, p95 4,2 ms | p50 2,6 ms, p95 5,6 ms |
| A vazão, 20 em paralelo no mesmo produto | 417 pedidos/s | 431 pedidos/s |
| A memória do processo no fim; a primeira consulta | 93 MiB; 458 ms | 68 MiB; 394 ms |

**Os limites da prova:** uma máquina, uma rodada de cada, o banco na mesma máquina e em memória; mede a correção e a ordem de grandeza, não a capacidade de produção. Não medidos: o WebSocket, as filas, o login, os provedores reais, o VPS.

---

## 10. Para decisão

1. **O banco principal dos sistemas: PostgreSQL** (do condutor; seção 5.1). O MySQL fica nos sites de marca.
2. **A hospedagem dos sistemas** (dos sócios: custo e contrato): o VPS da Hostinger em São Paulo com Docker, ou o gerenciado quando o cliente pedir SLA (seção 3).
3. **A entrada na lista aprovada** (do condutor, pela seção 9 da `13-tecnologia-e-estrutura.md`): os pacotes da seção 8, nas versões com 7 dias, com o Prisma travado no 7.
4. **As exceções de privacidade para o sistema** (do condutor e de Matheus Azevedo Abreu): o domínio do provedor de pagamento no navegador e o cookie de sessão do cliente final (seção 8).
5. **A linha de produto** (dos sócios): o preço, o plano e a manutenção do sistema integrado, fora dos três planos de hoje.
6. **A Agenda:** fica no `mysql2` ou ganha o repositório do Prisma.
7. **Levar ao kit** (do condutor, pelo `/levar-ao-kit`): o modelo de repositório da seção 4 (`producao/sistema/`, com a prova como teste de integração), o capítulo da esteira e a porta de qualidade do sistema; nada disso foi feito.

---

## 11. O que não se verificou

- **O WebSocket, as filas e o login** não rodaram; os números deles são das fontes.
- **Os provedores de pagamento e de nota** não foram testados nas contas de teste (pedem conta): a tabela é da documentação. A recorrência da Stripe na conta brasileira tem páginas que se contradizem; o Pix Automático não aparece na documentação do Mercado Pago, do Pagar.me e do PagBank que foi lida.
- **O PlugNotas e o eNotas** foram lidos só por fonte secundária ou pela página comercial; a FAQ 1331 do PCI (agosto de 2026), só por fonte secundária.
- **A LGPD:** a comunicação do incidente à ANPD e aos titulares em 3 dias úteis, com a complementação em até 20 dias úteis [V, gov.br/anpd]; o prazo em dobro do agente de pequeno porte e a guarda do registro por 5 anos [I], a conferir na Resolução CD/ANPD 15/2024 por Matheus Azevedo Abreu.
- **A capacidade de produção** (quantos pedidos por segundo o VPS aguenta, a memória do login sob carga): só no primeiro sistema, no servidor dele.
- **O Prisma 8:** não se instalou nem se testou; o que se diz dele é da documentação.

---

## 12. Fontes (todas lidas em 19.11.2026)

**O Prisma:** https://registry.npmjs.org/prisma · https://registry.npmjs.org/@prisma/client · https://registry.npmjs.org/@prisma/adapter-pg (e `-mariadb`; `-mysql` responde 404) · https://github.com/prisma/orm/releases · https://www.prisma.io/docs/orm/release-status · https://www.prisma.io/docs/orm/supported-databases · https://www.prisma.io/docs/orm/coming-from-prisma-orm-7 · https://www.prisma.io/docs/orm/v7/reference/system-requirements · https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/database-drivers · https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/mongodb · https://www.prisma.io/docs/orm/v7/prisma-schema/overview/generators · https://www.prisma.io/docs/orm/v7/reference/prisma-config-reference · https://www.prisma.io/docs/guides/upgrade-prisma-orm/v7 · https://www.prisma.io/docs/orm/v7/prisma-client/queries/transactions · https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/databases-connections/connection-pool · https://www.prisma.io/docs/orm/v7/prisma-client/setup-and-configuration/databases-connections/pgbouncer · https://www.prisma.io/docs/cli/v7/migrate/deploy · https://www.prisma.io/docs/guides/v7/database/data-migration · https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/generating-down-migrations · https://www.prisma.io/pricing.md

**O runtime, a API, o tempo real e as filas:** https://nodejs.org/en/about/previous-releases · https://raw.githubusercontent.com/nodejs/Release/main/schedule.json · https://nextjs.org/docs/app/api-reference/file-conventions/route · https://nextjs.org/docs/app/guides/backend-for-frontend · https://nextjs.org/docs/app/guides/custom-server · https://github.com/fastify/fastify/blob/main/docs/Reference/Type-Providers.md · https://github.com/fastify/fastify-type-provider-zod · https://github.com/socketio/socket.io-redis-adapter · https://github.com/socketio/socket.io-redis-streams-adapter · https://github.com/taskforcesh/bullmq · https://github.com/timgit/pg-boss · https://github.com/redis/redis (LICENSE.txt) · https://github.com/valkey-io/valkey · https://valkey.io/clients/ · https://github.com/redis/ioredis · https://github.com/redis/node-redis · https://github.com/open-telemetry/opentelemetry-js · as versões pelo registro do npm (`fastify`, `express`, `@nestjs/core`, `hono`, `ws`, `socket.io`, `@fastify/websocket`, `bullmq`, `zod`, `pino`, `@opentelemetry/api`)

**O login e a OWASP:** https://better-auth.com/blog/authjs-joins-better-auth · https://github.com/nextauthjs/next-auth/issues/13251 · https://github.com/better-auth/better-auth/releases · https://www.better-auth.com/docs/adapters/prisma · https://www.better-auth.com/docs/plugins/passkey · https://www.better-auth.com/docs/plugins/2fa · https://www.better-auth.com/docs/plugins/organization · https://www.better-auth.com/docs/concepts/session-management · https://lucia-auth.com/ · https://owasp.org/www-project-application-security-verification-standard/ · https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html · https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html · https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_Cheat_Sheet.html

**A hospedagem:** https://www.hostinger.com/support/hostinger-node-js-limits-for-web-and-cloud-plans/ · https://www.hostinger.com/support/which-web-standards-and-connectivity-features-are-supported-at-hostinger/ · https://www.hostinger.com/support/how-to-run-cron-jobs-for-node-js-websites-at-hostinger/ · https://www.hostinger.com/support/which-databases-and-data-tools-are-supported-at-hostinger/ · https://www.hostinger.com/vps/servers/brazil · https://www.hostinger.com/docker-hosting · https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html · https://docs.cloud.google.com/sql/docs/postgres/locations · https://docs.cloud.google.com/memorystore/docs/valkey/locations · https://fly.io/docs/reference/regions/ · https://docs.railway.com/reference/deployment-regions · https://render.com/docs/regions · https://neon.com/docs/introduction/regions · https://supabase.com/docs/guides/platform/regions


**O pagamento, a nota e a LGPD:** https://www.mercadopago.com.br/developers/pt/docs/your-integrations/notifications/webhooks · https://github.com/mercadopago/sdk-nodejs/blob/master/docs/webhooks.md · https://www.mercadopago.com.br/developers/pt/news/2023/01/04/Idempotency-key-usage-will-be-mandatory · https://docs.stripe.com/payments/pix · https://docs.stripe.com/payments/pix/pix-automatico · https://support.stripe.com/questions/accepted-payment-methods-in-brazil · https://docs.stripe.com/webhooks/signature · https://docs.stripe.com/api/idempotent_requests · https://docs.pagar.me/docs/webhooks · https://conteudo.stone.com.br/idempotencia/ · https://docs.asaas.com/docs/receba-eventos-do-asaas-no-seu-endpoint-de-webhook · https://docs.asaas.com/docs/pix-automatico · https://docs.asaas.com/docs/sdks.md · https://developer.pagbank.com.br/docs/confirmar-autenticidade-da-notificacao · https://developer.pagbank.com.br/docs/chaves-publicas-e-de-idempotencia.md · https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a · https://www.pcisecuritystandards.org/faqs/1588/ · https://www.bcb.gov.br/content/estabilidadefinanceira/pix/automatico/guia_pix_automatico.pdf · https://normativos.bcb.gov.br/Votos/BCB/20267/Voto_do_BC_7_2026.pdf · https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm · https://economia.df.gov.br/documents/d/seec/resol-cgsn-n-191-2026-pdf (a Resolução CGSN 191/2026) · https://www.gov.br/nfse/pt-br/biblioteca/documentacao-tecnica/apis-prod-restrita-e-producao · https://www.cgibs.gov.br/upload/arquivos/202607/31091735-20260730-16h30-ato-conjunto-rfb-cgibs-na-c2-ba-4-260731-090909.pdf · https://abmes.org.br/arquivos/legislacoes/ato-conjunto-rfb-cgibs-no-7-2026-11-16-573d92f1.pdf (cópia do DOU) · https://www.gov.br/anpd/pt-br/assuntos/incidente-de-seguranca · https://doc.focusnfe.com.br/ · https://nfe.io/docs/ · https://enotas.com.br/ · o registro do npm (`mercadopago`, `stripe`, `@pagarme/pagarme-nodejs-sdk`, `asaas`, `nfe-io`)

---

## 13. Adendo de 19.11.2026: o modelo dentro dos planos atuais da Hostinger

**As decisões** (o condutor, 19.11.2026): "Usando os planos atuais da Hostinger, removendo [...] o Redis e websockets, focando apenas em APIs RESTful, e indo para PostgreSQL está permitido, tal qual a entrada de novos pacotes". O Valkey, o WebSocket, o BullMQ e o processo do *worker* saem do modelo (seções 1, 4 e 5.2); o PostgreSQL e os pacotes novos estão autorizados. Nada foi levado ao kit.

**O que muda na arquitetura** [I, sobre as fontes da seção 3]:
- **O PostgreSQL fica fora da Hostinger:** o plano compartilhado só tem o MySQL; o web app aceita o PostgreSQL externo, e a própria Hostinger documenta a ligação ao Supabase pela string do *pooler* (o host direto do Supabase gratuito só aceita IPv6) [V]. A saída do web app ao banco externo e a latência até São Paulo não foram medidas: o data center brasileiro da Hostinger não diz a cidade [V].
- **A API mora no próprio Next:** os Route Handlers (`app/api/v1/...`), com o Zod na entrada, o Prisma no servidor e o domínio puro no meio; sem o Fastify, porque o web app roda um processo só [V].
- **As tarefas, pelo cron do Node da Hostinger** chamando uma rota protegida por segredo, como a Agenda já faz (`/api/lembretes`, `/api/manutencao`); "a cada minuto" aparece na documentação geral, a confirmar no painel; a tarefa para aos 30 minutos [V]. A tabela de saída (seção 7) é esvaziada por essa rota.
- **O webhook se trata na própria requisição,** dentro dos 120 s [V], com a chave única e a releitura no provedor (seção 6.2); o limite de tentativas fica numa tabela do banco, como no formulário.
- **O tempo real vira releitura:** a tela do painel relê pelo REST quando volta ao foco ou a cada poucos segundos, só enquanto aberta [I].

**Os custos de terceiros por sistema, por mês** [V nos preços; I na escolha]:

| Item | Opção | Preço | Observação |
|---|---|---|---|
| PostgreSQL | Supabase Free | US$ 0 | 500 MB, pausa após 1 semana parado, **sem cópia de segurança automática** [V]: não serve a sistema com dinheiro [I] |
| | Supabase Pro | a partir de US$ 25 | 8 GB, cópia diária guardada 7 dias; o PITR, US$ 100 a mais [V] |
| | Neon Free | US$ 0 | 1 GB, suspende após 5 min ocioso (partida a frio), 6 h de histórico [V] |
| | Neon Launch | só o uso: US$ 0,106 por CU-h e US$ 0,35 por GB-mês; o restauro, US$ 0,20 por GB-mês, até 7 dias [V] | Ex.: 0,25 CU ativo 8 h por dia e 1 GB ≈ US$ 7 por mês [I, conta deste estudo] |
| | MySQL do plano | R$ 0 a mais | A alternativa sem custo; o Prisma roda nele (seção 9) |
| Nota fiscal | Focus NFe Solo | R$ 94,90 (100 documentos, 1 CNPJ; R$ 0,11 a mais) [V] | |
| | NFE.io Inicial | R$ 1.075 por ano (100 notas; ≈ R$ 89,58 por mês) [V] | |
| Pagamento | O provedor | A tarifa é do cliente, na conta dele [I] | |

**A hora implícita dos planos** [I, derivada das seções 3.9, 4.9 e 5.8 de `../../esteira/03-planos.md`]: R$ 900 por 9 a 14 h (R$ 64 a 100 por hora), R$ 1.500 por 17 a 24 h (R$ 63 a 88) e R$ 2.400 por 27 a 45 h (R$ 53 a 89): **de R$ 53 a 100 por hora de sócio.** As horas dos planos são estimativas do kit, a medir.

**A manutenção estimada de um sistema** [I, sem medida; a medir no primeiro]: de 2 a 5 h por mês (as atualizações do Prisma, do login e dos SDKs com os testes e a régua; os alertas da reconciliação e do webhook; o ensaio trimestral do restauro; as mudanças de layout da nota em 2027, pelo emissor), ou seja, de R$ 106 a 500 por mês pela hora implícita, **além** dos terceiros da tabela. Para comparar: a Agenda custa +R$ 80 por mês, e a primeira custou de 40 a 80 h (`../../esteira/14-funcionalidades/05-agenda.md`), de R$ 2.100 a 8.000 pela mesma hora, contra +R$ 400 na criação.

**O percentual de melhora:** não há número honesto para os produtos de hoje. O site de marca não usa banco, e nada nele muda; a Agenda já evita a reserva dupla pela chave única. Prisma e PostgreSQL não melhoram o produto sozinhos: o que a prova mediu (a venda a mais de 400%, de 50 sobre 10, no padrão ingênuo, contra 0% no atômico) é do padrão de engenharia, que o SQL direto também alcança. O ganho é um produto novo, e se mede depois, no primeiro sistema: as horas, os defeitos e a receita.
