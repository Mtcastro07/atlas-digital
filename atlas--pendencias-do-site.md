# Pendências do site do Atlas

> Retiradas do kit de produção (`producao/esteira/99-rastreabilidade.md`) em 03.11.2026, a pedido do usuário: o kit trata dos sites de cliente e de exemplo; o que é só deste site fica aqui. Os números de seção citados são os do kit.
>
> **Revista em 30.11.2026** contra o código do `b77de38` (decisão 62, item 22): cada item da lista de 03.11 foi conferido no código, com o arquivo e a linha. Ficam abaixo só os abertos, os parciais e os que só se medem no navegador; os resolvidos estão no fim, como histórico. As demos entram no escopo da versão final (decisão 62, item 18). A navegação a 60 FPS é aviso; as animações passam na porta (item 21).

## 1. Site do Atlas

| Pendência | Onde | A regra no kit |
|---|---|---|
| A página `/privacidade` não existe (404), e Dúvidas promete "política de privacidade publicada antes de o site ir ao ar" | `conteudo/duvidas.ts:56` | `17-conformidade-e-normas.md`, seção 9; decisão 63, item 4 |
| O menu sobre o `Dialog` do Base UI, e não o `<dialog>` nativo | `components/ui/sheet.tsx:3` | auditoria de 07.10 |

**Dependem do condutor (aparência: PDF com o antes e o depois, decisão 62, item 2):**
- a linha de base anti-IA que resta no Atlas: os rótulos "01 / 06" (`components/paginas/abertura-de-pagina.tsx:84-86`), a capa centralizada (`components/secoes/capa.tsx:36-37`), as faixas de números que sobraram (`fundacao.tsx:141`, `destaques.tsx:66`) e a grade de três cartões iguais (`components/secoes/planos.tsx:39`); `11-anti-ia.md`, seção 7;
- a Página adicional mostrada no montador como linha informativa (`components/ilhas/montador.tsx:466-472`), fora da soma, × "nunca no montador": comercial.

## 2. Demos

| Pendência | Onde | A regra no kit |
|---|---|---|
| As demos carregam o `globals.css` e a Inter do Atlas: falta um layout raiz próprio | `app/layout.tsx:5`, `:47-56`, `:94`; `app/demos/layout.tsx:9-10` | auditoria de 07.10 |
| O contraste sobre mídia em movimento na capa da odontologia a 390 px é **intermitente**. Na régua do site inteiro (30.11.2026, 1919 s, máquina carregada), 4 palavras ficaram a 1:1 no quadro de 1250 ms, fora do desvio aceito (decisão 55, O1). Na segunda rodada, só a página (30.11.2026, 629 s): APROVA, 0 falha; só o "a" do desvio, a 1,7:1 em 1 de 24 quadros. Pode reprovar de novo na régua completa; a correção de raiz é nenhuma palavra cruzar a placa que gira | `app/demos/odontologia/` | `16-acessibilidade.md`; régua, contraste sobre mídia |
| Entradas de 900 a 1100 ms (acima de 600 ms) | `app/movimento.css:186`, `:196`, `:719`; `app/demos/barbearia/page.tsx:38`, `:44` | `11-anti-ia.md`, seção 7 |
| Os cantos retos do depósito e as sombras que o chanfro corta | `app/demos/deposito/deposito.css:263-268`, `:421`, `:1117`, `:1260` | `06-cor-forma-e-superficie.md`, seção 6 |
| A barbearia: "esquina" em dois títulos; o fundo `#0b0908`, o quase-preto tingido da lista | `conteudo/demos/barbearia.ts:143`, `:293`; `barbearia.css:41`, `:67`, `:721`; `layout.tsx:25` | `11-anti-ia.md` |

## 3. Texto comercial (decisões 63 e 64)

Feito em 30.11.2026, no `devBranch`, à espera da aprovação do PDF de antes e depois (`direcao/decisoes/2026-11-30-prazos-do-contrato-b.pdf`):
- **os prazos do contrato B no site inteiro:** protótipo em até 72 h após o briefing completo e a parcela inicial; até 3 rodadas; publicação em até 7 dias úteis após a aprovação. Os prazos ficam num lugar só, `conteudo/prazos.ts`, com o contrato A ao lado, para a volta no 5º contrato;
- **a condição dos cinco primeiros contratos:** 50% na criação, mensalidade isenta por até 6 meses, sem permanência mínima.

Pela recomendação (decisão 65), em 01.12.2026, para Gabriel Ribeiro Ota Yida ler antes da publicação: a "avaliação gratuita" saiu de Dúvidas (sem fonte); o cartão em até 12 vezes entrou em "Como o pagamento é feito?" (contrato B, 5.2); o início antecipado da mensalidade fica só no contrato; o JSON-LD fica sem `sameAs` enquanto não houver perfis da Atlas.

Ainda depende de ratificação:

| O que falta | Onde |
|---|---|
| O texto dos planos pela tarefa de cada degrau e os prazos por plano (depende de ratificação) | `conteudo/planos.ts`; `03-planos.md`, seção 1 |

## 4. Só se mede no navegador

- O título do Atlas entre os extremos da escala (`app/globals.css:99`, de 40 a 80 px).
- O site em versão estática (cota de web apps e partida a frio; `18-publicacao-e-manutencao.md`, seção 1).
- A navegação das demos com `<ViewTransition>` no celular (só aviso; a medida de 22.10.2026 é anterior à reversão).
- A cobertura das passivas (26% a 36% em 03.11, medida por outro roteiro; a regra das animações vale: decisão 62, item 21).
- O recorte do Newsreader da nutrição (`components/demos/nutricao/fontes.ts:23`, 58 KB).
- A hidratação seletiva, bloqueada pelo erro 418 (TBT de 716 ms de mediana com CPU 20×), e o CLS intermitente de 0,1.
- O LCP das aberturas e o alvo de 44 px dos botões do simulador (resolvidos pela leitura do código; falta a medida).

## 5. Fora do código

- **Os subdomínios antigos** (`obra.`, `nutricao.`) ainda servem os sites estáticos de 28.08, sem o aviso de demonstração. Redirecionar com 301 para `/demos/deposito` e `/demos/nutricao`, no hPanel (decisão 63, item 3).
- **O acesso de escrita de Matheus Azevedo Abreu** ao repositório público, que publica na Hostinger a cada push (conferido em 30.11.2026). Só o dono remove.
- **O ramo `producao`** e a troca no hPanel (decisão 62, item 6).
- **Divergências de marca:** a tipografia do site × a ata v3.0, V, e o manual v3.1, nos detalhes. No código, o Navy Sombra tem um valor só (`#0f2a47`).

## Corrigidos em 30.11.2026 (no `devBranch`)

- O restaurante decide o dia no navegador: um script bloqueante grava o dia de Niterói no invólucro antes da primeira pintura, as páginas desenham as variantes dos sete dias e o CSS mostra a de hoje. Sem script, nenhum dia é afirmado. Sem o ISR de 10 minutos, as páginas são estáticas (`app/demos/restaurante/`; `restaurante.css`; ilhas `porta`, `salao-vivo`, `montador`; `conteudo/demos/restaurante.ts`). Conferido com o relógio fixo em segunda, sábado e domingo e com o JavaScript desligado; CLS de 0,00001.
- O estado da loja do depósito: o corte em três estados (antes da abertura, a contagem, o próximo dia útil), sem "encerrado" antes de abrir, e a hora de Niterói pelo relógio comum das demos (`formatToParts`), não por texto formatado (`components/ilhas/demos/estado-da-loja.tsx`; `conteudo/demos/deposito.ts`, `foraDeDiaUtil`).
- As setas da galeria andam uma peça e o vão real da faixa (`getComputedStyle().columnGap`), não 16 px fixos (`components/ilhas/demos/setas-da-galeria.tsx`).
- A tela de erro do petshop chama o `retry` (`app/demos/petshop/error.tsx`).
- O aviso de nova aba para o leitor de tela no "Abrir no simulador", na prévia e nos vínculos das demos que faltavam (17 lugares; `components/secoes/escada.tsx` e as demos).
- Os campos do depósito com `outline-hidden`, visível em cores forçadas (`pedido-por-mensagem.tsx`, `calculadora.tsx`).
- O `README.md` com as seis demos, e o comentário da formação dos sócios, confirmada (`conteudo/site.ts`).
- **Não eram defeitos:**
  - o `cn` do `components/ui/sheet.tsx` é o padrão de propósito, documentado no arquivo: a escala pesaria no painel do menu, e nenhum tamanho de texto passa por ele;
  - a data do mapa do site escrita à mão é a regra do kit (`21-busca-e-ias.md`, seção 3). Ela muda na publicação que mudar o conteúdo (`app/sitemap.ts`).

## Corrigidos em 01.12.2026 (no `devBranch`, sem mudança visual)

- O código morto saiu (o histórico do git o guarda): a esfera de arame (`components/marca/esfera.tsx`, `components/ilhas/esfera-viva.tsx` e as classes `mov-esfera-*` de `app/movimento.css`), `components/paginas/costa-da-baia.ts`, `lib/contar.ts` e a dependência `perfect-freehand`; a variante `vidro` de `button.tsx` e o componente `Toggle` (fica o `toggleVariants`, do `toggle-group.tsx`; decisão 65).
- O cartão de compartilhamento geral é `public/compartilhar.jpg` (1200 × 630, JPEG, `ferramentas/capturar-compartilhamento.mjs` pelo Playwright), no lugar do PNG de 356 KB.
- O cache das imagens de `public/`: uma hora e a revalidação pelo ETag, só nas pastas de imagens (`next.config.ts`); nada de `immutable`, pelo caso real de 03.10 (`15-desempenho.md`, seção 5.13).
- O `shadcn/tailwind.css` vendorizado em `app/shadcn.css` (pacote `shadcn` 4.21.0, MIT).
- Os `eslint-disable` sem ESLint saíram de `palco-3d.tsx` e de `palco-da-arcada.tsx`.
- A luz do cursor liga no ócio (`quandoOcioso`).
- Os tons do cabeçalho: um `IntersectionObserver` na faixa da linha média da barra dispara a leitura, e a rolagem deixa de lê-los a cada 80 ms (`components/ilhas/cabecalho-retratil.tsx`).
- O movimento reduzido reativo (`useMenosMovimento`) onde a leitura liga algo que dura: `tilt-card`, `revelacao`, `cena-de-rolagem`, `palco-3d`, `palco-da-arcada`, `luz-da-folha`, `salao-vivo`, `consultorio-vivo`, `balcao` (a revelação) e `previa-dos-capitulos`. As leituras no instante de uma ação (`setas-da-galeria`, `calculadora`, `tira`) ficam como estão.
- Os recuos laterais do aparelho (`env(safe-area-inset-left/right)`) nas seis demos, com o maior entre a margem e o recuo: medido com recuos de 47 px a 844 px de largura, nenhum texto nem barra fixa dentro deles (no restaurante eram 176).
- O esqueleto das demos faz uma pulsada de 1,1 s e para (`app/demos/demos.css`).

## Resolvidos (histórico, conferido em 30.11.2026)

- **Tabela A:**
  - a tarja no título e a onda no "24h";
  - a ordem dos planos (do Essencial ao Completo);
  - a formação dos sócios, confirmada;
  - as fotos dos sócios, em `.webp`, sem os JPEG;
  - a fusão do `branchCEO`, obsoleta: o trabalho está na `main`.
- **Seções 9 e 10:** a regra da navegação no Atlas, obsoleta pela decisão 62, item 21. A entrada de página é por CSS, de 400 ms.
- **Tabela B:**
  - a ação da barbearia abaixo de 640 px;
  - o 3D pausado, que agora repousa;
  - os recuos laterais no Atlas;
  - o `.ja-aberto`;
  - um mecanismo de pausa só;
  - o `decodeURIComponent` com `try/catch`;
  - o painel do menu sem `conteudo/site.ts`;
  - o pedido do depósito sem script;
  - o `scroll-padding-top`;
  - o `aria-label` num `<p>`;
  - os nomes das etapas no celular;
  - os botões do simulador com alvo de 44 px;
  - o lide sem opacidade 0;
  - os detalhes do navegador;
  - o simulador sem consulta periódica;
  - o "costumam";
  - a licença do Spell UI;
  - as telas de erro do Atlas com `retry`.
- **C:**
  - a esfera da capa, que saiu;
  - `engines` e `.nvmrc`;
  - o `package.json`.
