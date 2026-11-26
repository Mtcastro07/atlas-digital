---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "A aplicação ao kit dos itens T1, L1, L2, L3, L6, L10, T15 e D7, e da parte de código do L8 (a unicidade), que o lote 3 deixou para este (pedido de quem conduz)."
---

# Lote 1 · a base: a política e as peças (10.11.2026)

A aplicação ao kit dos itens T1, L1, L2, L3, L6, L10, T15 e D7, e da parte de código do L8 (a unicidade), que o lote 3 deixou para este (pedido de quem conduz). Porta 3201. Nenhuma dependência nova em `base/package.json`; nenhum commit.

| ID | Aplicado | Arquivos e seções mudados | Como foi conferido |
|---|---|---|---|
| T1 | Inteiro | `esteira/13-tecnologia-e-estrutura.md`: seção 5 (a linha da tabela das diretivas e o parágrafo "Na base, a política se monta num lugar só"), seção 5.4 nova ("Os blocos da política por técnica") e seção 3.8, regra 3; `esteira/09-movimento.md`: seção 7, condição 6, e seção 15.6, item 1; `qualidade/02-regua.md`, bloco 5; `qualidade/09-seguranca-e-privacidade.md`, seção 3; `esteira/18-publicacao-e-manutencao.md`, seção 3.2 (o modelo e o gerador). A fonte única ficou em `base/ferramentas/politica.mjs` com `politica.json` (a forma do L1, que entrega a peça), e não em `lib/politica.mjs` com a constante `BLOCOS` | `npm test`; a política de referência igual, letra por letra, à escrita à mão de antes; a régua no estático |
| L1 | Inteiro (o Firefox e o WebKit da autoconferência não rodaram: não estão instalados na máquina; a ferramenta os roda como aviso quando estiverem) | Novos: `base/ferramentas/politica.mjs`, `base/politica.json`, `base/testes/politica.test.ts`, `qualidade/regua/pista-da-politica.mjs`, `qualidade/regua/autoconferencia-politica.mjs` e `.html`. Mudados: `base/next.config.ts` (a constante pela chamada), `base/ferramentas/htaccess.modelo` (a marca `__POLITICA__` e os `AddType` do WASM e do HLS), `base/ferramentas/gerar-htaccess.mjs` (preenche a marca; para se ela faltar), `base/ferramentas/servir.mjs` (os tipos), `qualidade/regua/regua.mjs` (a diretiva efetiva e a pista na falha), `ferramentas/portar-regua.mjs` (os três arquivos novos na lista), os README de `qualidade/regua/`, `base/`, `base/ferramentas/` e `base/testes/` | `npm test` 59 de 59 (6 da política); a autoconferência no Chrome: 7 casos × 5 sondas, conferidos (a base recusa as cinco, cada uma com a pista certa; os quatro blocos passam as cinco sem violação; cada bloco sozinho passa só a sua; o worker com o WASM pede os dois), também na cópia portada para um site; o `.htaccess` gerado e o cabeçalho do modo servidor (`SAIDA=servidor`, `curl -sI`) **iguais**, na base (a referência) e numa cópia com os quatro blocos ligados; a régua da base no estático: APROVA, 0 falha em 5 páginas, 2 avisos (os de sempre) |
| L2 | Inteiro (a página de prova de cada peça medida pela régua dos quadros é a L12, fora do lote, como o próprio item diz) | Nova pasta `tecnicas/` (README, `components/ilhas/cena-3d.tsx` e `cena-3d-tela.tsx`, `inercia.tsx`, `video-de-ambiente.tsx`, `animacao-rive.tsx`, `transicao-de-pagina.tsx`; `lib/carga.ts`, `lib/cena-presa.ts`; `app/inercia.css`; `testes/carga.test.ts`); `base/components/ilhas/controle-do-movimento.tsx` (trazido de `gestos/`, de onde saiu); `gestos/README.md`, `esteira/09-movimento.md` (seção 14, "O mecanismo"), `qualidade/regua/conferir-passivas.mjs` (o comentário) apontando para a base; `base/ferramentas/unicidade.mjs` (a fábrica: a base, os gestos e as técnicas); `esteira/13-tecnologia-e-estrutura.md`, seção 10.0 (a frase "Nenhum pacote entra na base [...]"); `esteira/09-movimento.md`, seções 15.1, 15.2, 15.3, 15.5 e 15.6 (a linha "A peça:"); `base/components/README.md` | Numa cópia da base com os pacotes instalados fora dela (three 0.187.0, R3F 9.8.2, drei 10.7.9, lenis 1.3.27, gsap 3.15.1, @gsap/react 2.1.2, @rive-app/react-canvas 4.38.1, next-transition-router 0.2.11): `npx tsc --noEmit` sem erro; `npm run build` (Next 16.4.5) sem erro; no Chrome, a cena 3D carregou no ocioso com o `data-cena-pronta`, o Lenis ligou e desligou com movimento reduzido, nenhuma violação da política, nenhum erro; o teste da parte pura, 2 de 2; `npm run unicidade` roda |
| L3 | Em parte (a receita e a peça; o pacote já estava na lista pelo lote do T2) | `esteira/09-movimento.md`, seção 15.4 ("A transição com saída", nove itens e a morfose) e seção 8 (a remissão); `esteira/13-tecnologia-e-estrutura.md`, seção 3.7, regra 4 (b) ("A peça e a receita") e seção 10.0 (a linha do pacote, com a conferência e a peça); `componentes/catalogo.md`, entrada `next-transition-router`; `tecnicas/components/ilhas/transicao-de-pagina.tsx`. As durações seguem a regra 4 (b), condição 3, do T2 (até 300 ms na mesa e 250 ms no celular), e não as do L3 (400 e 300): a regra vence a peça | Na cópia da base: a cortina cobriu a tela num quadro (`translateY(0)`), a página trocou por baixo e a cortina saiu; com movimento reduzido, a troca sem cortina; nenhum erro. O segundo clique, o teclado e o celular 4× ficam para o protocolo de risco |
| L6 | Inteiro | Novos: `base/ferramentas/assar-poster.mjs`, `base/testes/poster.test.ts`. Mudados: `base/ferramentas/README.md`, `base/testes/README.md`; `esteira/09-movimento.md`, seção 7, condição 4 (a ferramenta), e seção 15.5, item 4 (o comando e o cuidado do ANGLE); `01-roteiro-da-sessao.md`, etapa 4 (N5, item 2) e etapa 6 (N6, item 5; N7, item 2) | Numa página com WebGL servida na 3201: as quatro imagens (mesa × 1 e × 2; celular × 2 e × 3), conferidas a olho; o sinal que não chega e o elemento que não existe saem com 1; o teste acusou o arquivo da cena mudado e passou com ele igual |
| L10 | Em parte (a receita; a escolha lembrada em espera) | Novos: `base/lib/som.ts`, `base/components/ilhas/chave-do-som.tsx`, `base/testes/som.test.ts`. Mudados: `esteira/09-movimento.md`, seção **15.9** nova ("O som"; a 15.8 já era do T17, aplicado por outro lote); `esteira/14-funcionalidades/08-peca-assinatura.md`, seção 6 (a remissão); `01-roteiro-da-sessao.md`, etapa 4 (N3, item 2; N5, item 2) e etapa 6 (N6, item 5); `base/lib/README.md`, `base/components/README.md`, `base/testes/README.md` | `npm test` (4 testes do som, com um contexto de áudio de mentira: nenhum contexto nem arquivo antes do clique); a chave compilou e montou na página de prova da cópia, sem erro |
| T15 | Inteiro | `base/components/ilhas/ao-topo.tsx` (o y de cada caminho na memória da página; `restaurar={false}`); `esteira/13-tecnologia-e-estrutura.md`, seção 3.7, regra 9 (o texto, o código e a conferência); `qualidade/05-ponta-a-ponta.md`, seção 4; `base/components/README.md`, `base/app/README.md`, `base/README.md` | Na base compilada (estático, 3201), de `/` rolada até o meio: a 1440 px, saída 615, ida 0, volta 615, avanço 0, recarga 0; a 390 px, saída 1163, ida 0, volta 1163, avanço 0, recarga 0; nenhum erro. Também com a cortina do L3, na cópia: 659 e 659 |
| D7 | Inteiro | `base/lib/escala.ts` (`degrauH1`, `FAIXA_DO_CORPO`, os avisos), `base/app/escala.ts` (o comentário), `base/testes/escala.test.ts` (um teste novo), `base/ferramentas/README.md` e `base/testes/README.md`; `esteira/05-tipografia.md`, seção 6.0, item 1; `esteira/19-o-padrao-atlas.md`, seção 7; `esteira/04-direcao-de-arte.md`, seção 6, item 2, e passo 9 (a remissão) | `npm test`; `npm run escala -- --conferir` (a folha de fábrica não mudou); o teste prova dois Serenos com valores próprios, o atalho vencido por `degraus.h1` e os avisos fora da faixa |
| L8 (o código) | Em parte: a unicidade, a pedido de quem conduz; o resto do L8 é do lote 3 | `base/ferramentas/unicidade.mjs`: a fábrica inclui `componentes/glsl`, e a varredura lê o `.glsl` (contado com os componentes, como o shader escrito num `.ts`) | `npm run unicidade` roda na base sem erro |

Ao fim: `npm test` 59 de 59; `npx tsc --noEmit` sem erro; `npm run build` (estático e `SAIDA=servidor`) sem erro, com a trava; a régua do kit contra o estático na 3201, APROVA. A pasta `producao/.regua` que a régua criou foi apagada. O `.next/` da base ficou com o build do modo servidor e o `out/`, com o do estático.

**Um achado fora do lote, para quem conduz:** no kit dentro do repositório de um site, o standalone da base sai aninhado (`.next/standalone/producao/base/server.js`), porque o Next acha o `package-lock.json` da raiz do site; o `npm run servidor` da base (`node .next/standalone/server.js`) não acha o arquivo. Num site novo, que nasce na raiz, não acontece. Não mexi.

## A parte em espera

### L3 · A transição de página com saída: a receita e o pacote, medidos (a parte em espera)

- **Frente:** movimento e técnica · **Gravidade:** alta · **Natureza:** escolha do Atlas
- **Onde:** `esteira/09-movimento.md`, seção 15.4, item 7; `esteira/13-tecnologia-e-estrutura.md`, seção 3.7, regra 4 (b); `esteira/15-desempenho.md`, seção 2.4

#### Antes
"**A medida:** a régua dos quadros, gesto `navegacao`, no celular 4× e na mesa, em duas sessões [...]. **A porta da navegação com a cortina cobrindo o commit é pendente de decisão dos sócios** (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`); até lá, vale a porta de hoje: a régua dos quadros aprova a navegação, como na entrada por CSS." (`09`, seção 15.4, item 7). A cortina que fica parada sobre o commit pode contar batidas perdidas que a pessoa não vê, e a porta de hoje pode reprová-la.

#### Depois
A leitura da porta da navegação com a cortina parada sobre o commit (`15-desempenho.md`, seção 2.4): se as batidas com a tela coberta por um quadro que não muda contam, e com que limite. É a mesma decisão do T2, item 4.

- **Por que melhora:** a cortina, a assinatura que atravessa o site, deixa de depender de uma porta escrita para a entrada por CSS.
- **Referência premiada:** Tengile Malamala, Site do Dia do Awwwards, 03.10.2026, com a cortina entre páginas [V, em `esteira/19-o-padrao-atlas.md`, seção 4.1].
- **Conformidade:** o movimento reduzido e o teclado continuam com a troca imediata; nada pisca.
- **Custo e risco:** pequeno; depende de T2, item 4; mede-se a régua dos quadros na navegação, em duas sessões, contra a entrada por CSS.
- **Decisão de:** os sócios

### L10 · A receita do som (a parte em espera)

- **Frente:** movimento e técnica · **Gravidade:** baixa · **Natureza:** escolha do Atlas; a privacidade (LGPD) na escolha gravada
- **Onde:** `esteira/09-movimento.md`, seção 15.9, item 10; `base/components/ilhas/chave-do-som.tsx`; `esteira/13-tecnologia-e-estrutura.md`, seção 3.8, regra 1

#### Antes
"**A escolha lembrada** entre as visitas: pendente de decisão dos sócios e de Matheus Azevedo Abreu (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`, a regra T9). Até lá, a escolha vale só para a visita: nada se grava no aparelho (`13-tecnologia-e-estrutura.md`, seção 3.8, regra 1)." (`09`, seção 15.9, item 10). Quem liga o som liga de novo a cada visita.

#### Depois
Se a escolha "Ligar o som" pode ser lembrada entre as visitas, gravada no aparelho pela própria pessoa (a regra T9), com que base legal e que aviso no texto de privacidade. Se sim, a chave grava e lê a escolha pela regra que o T9 fixar.

- **Por que melhora:** quem quis o som não precisa pedi-lo a cada visita.
- **Referência premiada:** —
- **Conformidade:** a LGPD e o aviso de privacidade; nada de som automático na primeira visita (WCAG 1.4.2).
- **Custo e risco:** pequeno; depende de T9; mede-se a régua, bloco 5 (o que se grava no aparelho).
- **Decisão de:** os sócios e Matheus Azevedo Abreu (jurídico)
