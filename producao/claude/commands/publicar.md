---
description: Etapas 8 e 11 — publica o MVP ou o rascunho (noindex) ou o site (cada implementação pela autorização permanente da 18, seção 6.4; a virada do domínio, só com pedido explícito), e confere no ar
argument-hint: "mvp | rascunho | site"
---

Etapas 8 e 11 (`producao/esteira/18-publicacao-e-manutencao.md`; `producao/01-roteiro-da-sessao.md`, etapas 8 e 11). Modo: $ARGUMENTS

**Cada implementação** vai ao endereço do site sem novo pedido, pela autorização permanente registrada no `CLAUDE.md` do site (`producao/esteira/18-publicacao-e-manutencao.md`, seção 6.4): build sem erro, régua sem falha nas páginas tocadas, commit no ramo de desenvolvimento, avanço rápido do ramo publicado, conferência no ar e linha no "Estado". **Pedem pedido explícito do usuário nesta conversa:** a virada do domínio (etapa 11), o espelho privado, a volta atrás com `--force-with-lease`, o aviso ao IndexNow e qualquer serviço de terceiros. Na dúvida, confirme antes.

1. Confira a porta anterior:
   - **mvp** (publicado no fim da tarde do D+1, para a apresentação ao cliente no fim do dia): o caderno curto aprovado pelo condutor e a régua sem falha nos blocos de acessibilidade e de conformidade (`producao/esteira/01-processo.md`, seção 3, e etapa 8); no mesmo endereço temporário, com `noindex`, vão depois as versões da primeira checagem;
   - **rascunho** (o site da segunda checagem, até D+9): a etapa 7, sem falha;
   - **site** (a entrega final, até D+15): as etapas 9 e 10, com o aceite do cliente por escrito na segunda checagem.
2. Antes do site final:
   - a reavaliação anti-IA com o texto e as fotos finais, na mesa e no celular;
   - **o aparelho real,** em todo plano: um Android intermediário e um iPhone, em pé e deitado, no endereço do rascunho, com a lista de `producao/qualidade/08-desempenho.md`, seção 8. É de pessoa: sem ele marcado na lista de publicação, o site não vai ao ar;
   - `npm run pronto` sem falha;
   - a conferência manual (`producao/qualidade/14-ciclo-de-qa.md`, seção 4), com o teste da tarefa (item 9) e o navegador do júri (item 10), desde 10.11.2026.
3. Compile no modo do `CLAUDE.md` ("Onde roda"):
   - **Estático, rascunho:** `RASCUNHO=1 npm run build`. Grava o `noindex` no `.htaccess`, além do `noindex` da página, se for exemplo.
   - **Estático, site:** `npm run build`. Envie o conteúdo de `out/`, com o `.htaccess` (arquivo oculto), pela seção 3.3.
   - **Servidor:** o web app Node.js, pela seção 2, com as variáveis de ambiente. No rascunho, `SITE_HOMOLOGACAO=1`, que manda o `X-Robots-Tag` (`next.config.ts`); na virada do domínio, tire-a e ligue `SITE_NO_DOMINIO=1`.
4. Confira no endereço publicado (seção 5):
   - os cabeçalhos (`curl -sI`) e a compressão;
   - o `www` e o HTTP redirecionando;
   - a 404 da marca;
   - o cartão do WhatsApp;
   - a régua contra o endereço real (`npm run regua -- --base=https://<endereço>`);
   - a busca e as IAs, em todo plano (seção 5, itens 16 a 20; `producao/esteira/21-busca-e-ias.md`, seção 11): o `robots.txt`, o `sitemap.xml` e o `llms.txt` por `curl`, e `node ferramentas/texto-do-robo.mjs https://<endereço>` saindo com 0. No site de cliente, a chave do IndexNow vai no build da primeira publicação (`--chave-nova`), e o aviso sai depois da conferência; o Search Console, o Bing e o Perfil, com o dono (seção 5.1).
5. Registre no "Estado" e no relatório de publicação:
   - o endereço;
   - o commit publicado;
   - as medidas.
