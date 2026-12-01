# Pendências do site do Atlas

> Retiradas do kit de produção (`producao/esteira/99-rastreabilidade.md`) em 03.11.2026, a pedido do usuário: o kit trata dos sites de cliente e de exemplo; o que é só deste site fica aqui. Os números de seção citados são os do kit.
>
> **Revista em 30.11.2026** contra o código do `b77de38` (decisão 62, item 22): cada item da lista de 03.11 foi conferido no código, com o arquivo e a linha. Ficam abaixo só os abertos, os parciais e os que só se medem no navegador; os resolvidos estão no fim, como histórico. As demos entram no escopo da versão final (decisão 62, item 18). A navegação a 60 FPS é aviso; as animações passam na porta (item 21).

## 1. Site do Atlas

| Pendência | Onde | A regra no kit |
|---|---|---|
| O menu sobre o `Dialog` do Base UI, e não o `<dialog>` nativo | `components/ui/sheet.tsx:3` | auditoria de 07.10 |

**A linha de base anti-IA e a página adicional:** resolvidas no lote C (abaixo; decisão 68).

## 2. Demos

| Pendência | Onde | A regra no kit |
|---|---|---|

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

## Lote C (01.12.2026, aprovado; decisões 68 e 69)

Feito e aprovado no PDF: sem o contador "04 / 06" das aberturas; a sombra da ficha do depósito; o título de Onde da barbearia; a capa da odontologia sem palavra sobre a placa até 1023 px, e a exceção de contraste fora da régua; as entradas da barbearia em até 600 ms. Ficam como estão, por recomendação: a capa do Atlas centralizada, a grade de três cartões dos planos, a página adicional informativa no montador.

Depois do PDF (decisão 69): sem o contador "01 / 06" do menu do celular (o do "A seguir" já tinha saído em 16.10); o anel de foco dos botões chanfrados do depósito por fora, seguindo o chanfro (`corner-shape`), e, sem `corner-shape`, por dentro e inteiro.

## O pouso da câmera na viagem (01.12.2026; decisões 70 e 73)

Na rua da viagem do globo ao balcão, a câmera mergulhava até 5 cm do asfalto depois da faixa de pedestres. Corrigido no `devBranch` (`components/ilhas/viagem-motor.ts`, `alturaNaRua`; PDF `direcao/decisoes/2026-12-01-pouso-da-camera.pdf`).

## A viagem mais leve (01.12.2026; decisões 71 a 73)

Grupo A, sem mudança visual, no `devBranch`: o descarte por ladrilhos (relevo, curvas, cidade), as calotas do globo atrás do horizonte, a costa leve do globo, os níveis de qualidade que tiram pixels no celular e o monitor que reconhece o teto de 30 Hz. Na descida, de 4,8 para 1,7 milhão de vértices por quadro na mesa. Grupo B (decisões 72 e 73), aprovado no PDF `direcao/decisoes/2026-12-01-viagem-mais-leve-grupo-b.pdf`, no `devBranch`: a profundidade sem o logaritmo e a densidade 1,5 no celular; descartados pela medida o celular sem antisserrilhado, o vidro sem refração e as curvas finas pela altitude. Falta: a conferência no iPhone 16e em economia de bateria e num PC médio; a decisão sobre a rede de segurança (o balcão parado quando o aparelho segue atrasando no nível 0).

## O começo da viagem no celular (01.12.2026; decisão 82)

No celular, o globo da capa fica no lugar e gira até as ações da capa saírem da tela, e só então a viagem o amplia (como na mesa); o giro de volta aos 60 quadros na qualidade cheia. Aprovado (PDF `direcao/decisoes/2026-12-01-comeco-da-viagem-no-celular.pdf`) e publicado em 01.12.2026.

## O globo seguro no celular e a viagem mais rápida (01.12.2026; decisões 78 e 79)

No celular, enquanto a viagem carrega, o globo da capa fica no lugar e gira (decisão 78). A viagem em etapas (o globo primeiro) e as curvas compactadas: o download de 2,55 MB para 1,37 MB, e a viagem pronta aos 2,2 s na mesa e aos 2,7 s no celular, em 4G (decisão 79). Publicados em 01.12.2026.

## O globo mais leve (01.12.2026; decisão 76)

O giro da capa a 30 quadros por segundo e a costa do globo da viagem em cinco níveis (o desenho igual). Publicado em 01.12.2026. Para decidir: o giro parar depois de uma volta sem interação.

## A viagem sem o balcão parado na carga (01.12.2026; decisões 74 e 75)

No ar, até o motor carregar (cerca de 5 s no 4G), a reserva (o balcão parado embaixo da capa) aparecia, o globo da capa se desdobrava por cima dela, e a rolagem saltava para o fim da viagem quando ela ficava pronta. Corrigido, aprovado (PDF `direcao/decisoes/2026-12-01-viagem-sem-reserva-na-carga.pdf`) e publicado em 01.12.2026. Falta: a conferência no iPhone em economia de bateria.

## O texto para robôs com palavras coladas (achado na publicação de 01.12.2026)

`node producao/base/ferramentas/texto-do-robo.mjs https://agenciaatlasdigital.com` sai com 1: palavras coladas no texto que os robôs e as IAs leem, em `/` (56, como "Visita e briefing|Visita e briefing" e "Rascunho|Rascunho" nos Passos), `/para-quem` (4), `/planos` (1), `/orcamento` (81, como "Essencial|R$ 900" no montador) e `/demos/barbearia` (51). O defeito já estava no build de `b77de38` (as mesmas 5 páginas). A causa provável: elementos vizinhos sem espaço entre eles no HTML, e textos repetidos para o desenho (o rótulo duplicado dos Passos). Corrigir e rodar o script de novo até sair com 0 (`producao/esteira/18-publicacao-e-manutencao.md`, seção 5, item 18).

## Melhorias para depois da versão final

- **O layout raiz próprio das demos** (decisão 66): as três Archivo do Atlas (cerca de 43 KB) pré-carregadas em toda página de demo, sem uso; a Inter e o CSS global as demos usam. Separar os layouts raiz mexe na 404, nas telas de erro e na navegação entre o Atlas e as demos.

## Corrigidos em 01.12.2026 (no `devBranch`)

- A página `/privacidade` (decisão 67): o que o site trata (o registro do servidor; a mensagem do orçamento pelo WhatsApp), as bases legais, os prazos de guarda, com quem os dados ficam e o canal do titular; vínculo no rodapé, ao lado da acessibilidade. Gabriel Ribeiro Ota Yida lê antes da publicação.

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
