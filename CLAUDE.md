# Atlas Digital · site

Este repositório é o site do próprio Atlas Digital e, em `producao/`, a fonte do kit de produção. O site segue o kit comum desde 14.11.2026, como um site de marca do plano Completo; do que era próprio dele ficam só as constantes de `producao/esteira/19-o-padrao-atlas.md`, seção 12 (`producao/CLAUDE.md`). Este arquivo é público: nada de dado pessoal, valor de sociedade ou trecho de ata entra aqui.

## O projeto

| Campo | Valor |
|---|---|
| Cliente | O próprio Atlas Digital (site de marca do Completo) |
| Domínio | `agenciaatlasdigital.com` (o `www` redireciona para ele) |
| Onde roda | Web app Node.js na Hostinger. Build `next build --webpack` (a memória da hospedagem), saída standalone (`ferramentas/preparar-standalone.mjs`) |
| Repositório publicado | `Mtcastro07/atlas-digital`. A Hostinger implanta sozinha a cada push no ramo configurado no hPanel |
| Ramo publicado | `main`, sempre (decisão 63, item 7; no site do Atlas, substitui `producao/esteira/18-publicacao-e-manutencao.md`, seção 6.1). Build no ar em 03.12.2026: `BvelHO6KGeGdzQrK4mttu`, do commit `856fbf4` (o identificador muda a cada implantação) |
| Ramo de desenvolvimento | `devBranch` (decisão 63, item 7). O trabalho corre nele; push nele não publica. O nome `producao` fica fora de uso: no kit, é o do ramo publicado |
| Espelho privado | `gabriel-yida/atlas-digital`, ramo `branchCEO`, pastas `web/` e `producao/`; atualizado depois de cada push no público |
| Acesso ao hPanel | Os dois sócios. `SITE_NO_DOMINIO=1` ligada |
| Sócios | Gabriel Ribeiro Ota Yida: comercial, vendas, suporte e proteção de dados. Matheus Castro Oliveira de Luna Garcia: desenvolvimento (CTO) e condutor da esteira |

## Governança (decisão 62, 30.11.2026)

- **Quem decide.** Os dois sócios dão ordens, e toda ordem se toma como acordada entre os dois. Técnica, design e tecnologia: Matheus Castro Oliveira de Luna Garcia. Comercial: Gabriel Ribeiro Ota Yida, que pode opinar no site. Decisão legal: os dois.
- **Onde se pergunta.** Dúvida sobre a aparência do site: um PDF com o antes e o depois (em `direcao/`, fora do git). As outras: no chat. No site do Atlas, isso substitui "toda decisão do condutor em PDF".
- **Commit e push:** desde 02.12.2026 (decisão 88), autorização permanente do condutor para commit e push neste repositório, também na `main`, para testar no endereço publicado (a Hostinger), no lugar do túnel; o resumo do que mudou vai na resposta. Autor e committer: Matheus Castro, com o e-mail dos commits anteriores dele, por `git -c user.name=… -c user.email=… commit`. O espelho privado segue pedindo confirmação.
- **Publicação.** Push na `main` é publicação: coberto pela autorização da decisão 88, levando a ela o ramo de desenvolvimento (avanço rápido). Nenhum commit direto na `main`.
- **Homologação:** o build de produção desta máquina (`npm run build`, depois `npx next start -p 3100 -H 0.0.0.0`) por um túnel temporário (`cloudflared tunnel --no-autoupdate --url http://localhost:3100`). O endereço muda a cada túnel.
- **`producao/` congelada** até a fase de melhoria. Defeito achado no kit vai para `registros/atlas/aprendizado-do-kit.md`, sem editar o kit.
- **O plugin Ponytail fica desligado** (`producao/claude/ferramental.md`, seção 5).

## Fontes da verdade, nesta ordem

1. **A oferta comercial vigente:** a ata de decisões v4.0 e o contrato modelo B, de 29.11.2026, no repositório privado. São confidenciais. Só a oferta (condição, desconto, mensalidade, prazos) vai ao site; nada sobre a sociedade, tributos ou dados dos sócios.
2. **`registros/atlas/decisoes.md`** (fora do git; cópia no espelho privado): o que se decidiu, com data e razão.
3. **`producao/esteira/19-o-padrao-atlas.md`, seção 12:** as constantes do site do Atlas (a estrutura, as fontes, as marcas, a voz, a página no topo).
4. **`producao/esteira/` e `producao/qualidade/`:** como se faz e como se prova. Entre as duas, num método de medir, vale `qualidade/`.
5. **O resto do kit em `producao/`.**

Quando duas fontes divergirem, vale a de número menor, e a divergência vai para o `decisoes.md`.

## Regras de trabalho

Valem as regras do modelo `producao/esteira/modelos/claude-do-projeto.md`, seção "Regras de trabalho", com estas diferenças: não há `briefing.md` (o Atlas é o próprio cliente), e a governança acima prevalece. As que mais pesam aqui:

- **Privacidade:** nenhum pedido a outro domínio; nenhum cookie, `localStorage` ou `sessionStorage`; fontes em `.woff2` no próprio domínio.
- **Acessível por lei** (Lei 13.146/2015; WCAG 2.2 AA): funciona sem script; com movimento reduzido, cada técnica tem a versão reduzida; o que se move sozinho tem pausa.
- **Nada inventado** (CDC, art. 37): nenhum número, selo ou depoimento sem fonte.
- **Medido, não estimado:** toda afirmação de qualidade cita a medição, sempre no build de produção, nunca no `npm run dev`.
- **60 FPS** (decisão 62, item 21): as animações, passivas e por gesto, passam na régua dos quadros; a navegação e a rolagem são aviso.
- **Componentes de servidor por padrão;** `"use client"` só em `components/ilhas/` e `components/ui/`. Todo texto visível em `conteudo/`.
- **Use sempre o nome completo dos sócios:** os registros antigos citam dois Matheus (Matheus Azevedo Abreu, que saiu da sociedade em 28.11.2026, e Matheus Castro Oliveira de Luna Garcia).

## Pilha e comandos

Next.js 16.4.5 (App Router) + React 19.2.8 + TypeScript estrito + Tailwind CSS 4.3, shadcn `base-nova` sobre Base UI, Motion, Lenis e three.js. Node 22 ou mais (`.nvmrc`: 24).

```bash
npm ci                                            # instala o que está no package-lock.json
npm run dev                                       # desenvolvimento (nunca se mede aqui)
npm run build                                     # compila com webpack e prepara o standalone
npx next start -p 3100 -H 0.0.0.0                 # serve o build de produção
npm run typecheck                                 # o TypeScript, sem compilar
npm run regua -- --base=http://localhost:3100     # a régua; --pagina=/rota para uma página só
npm run anti-ia                                   # o detector do Impeccable
```

A régua leva perto de 32 minutos no site inteiro. O relatório fica em `.regua/relatorio.json`.

## A produção

- **O processo, etapa por etapa:** `producao/01-roteiro-da-sessao.md`. Os comandos do kit estão em `.claude/commands/` (`/proxima-etapa` lê o "Estado" abaixo e executa a etapa seguinte; `/conformidade`, `/publicar`, `/manutencao`, `/aprendizado` e os das outras etapas).
- **A porta da publicação:** `producao/esteira/17-conformidade-e-normas.md`, seção 9, e a conferência no endereço publicado (`producao/esteira/18-publicacao-e-manutencao.md`).
- **O relatório de cada porta** em `registros/atlas/relatorio-de-qa--<porta>--<aaaa-mm-dd>.md`.

## Não alterar sem pedido

- `ferramentas/regua/`: os limites são os do Atlas; mudar um limite é decisão registrada.
- `components/ui/` adaptados: nunca reinstalar pelo CLI do shadcn por cima.
- `<Suspense>` por seção e `content-visibility` nas seções: proibidos (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 3.1).
- `producao/`: congelada (acima).

## Estado

As etapas 3 a 6 (normas, direção de arte, conteúdo, construção) são anteriores à entrada do site no kit e não têm registro neste repositório.

| Data | Etapa | Resultado | Fonte |
|---|---|---|---|
| 05.10.2026 | — | Primeiro commit; build com webpack para caber na memória da Hostinger | `7f1a360`, `e566a6b` |
| 01.11.2026 | — | O kit de produção versionado em `producao/` | `7761c21` |
| 14.11.2026 | 2 · entrada no kit | O site passa ao kit comum, como site de marca do Completo; acessibilidade: 0 falha nas oito páginas | `producao/CLAUDE.md`; `conteudo/acessibilidade.ts` |
| 26 a 28.11.2026 | 7 · verificação, rodadas 4 e 5 | Decisões 45 a 61: a fluidez em três níveis, a viagem até os Destaques, o orçamento numa leitura só, dois sócios, o desvio O1 da odontologia, a navegação como aviso; a revisão do Impeccable 4.8.0 | `b77de38`; `producao/esteira/99-rastreabilidade.md` |
| PENDENTE | 9 · checagens | Feitas por Matheus Castro Oliveira de Luna Garcia e Gabriel Ribeiro Ota Yida, no papel de cliente. Datas PENDENTES | resposta do condutor, 30.11.2026 |
| 28.11.2026 | 10 · conformidade (em curso) | "O site do Atlas até a etapa 10" no ar. Itens da porta conferidos até aqui pelo condutor; quais, PENDENTE | `b77de38` |
| 30.11.2026 | 10 · conformidade (em curso) | `npm ci` e build sem erro (59 páginas). Régua: 0 falha nas 8 páginas do Atlas; 4 falhas em `/demos/odontologia` (contraste sobre mídia a 390 px, quadro de 1250 ms); 219 avisos. Na segunda rodada, só a odontologia: APROVA, 0 falha, só o desvio aceito (falha intermitente, com a máquina carregada). O site no ar é o `b77de38`. Governança fixada (decisões 62 e 63) | régua de 30.11.2026 |
| 30.11.2026 | 10 · conformidade (em curso) | Correções no `devBranch`: o dia do restaurante no navegador (sem ISR), o corte do depósito, as setas da galeria, o `retry` do petshop, o aviso de nova aba (17 lugares), os campos em cores forçadas. Régua completa: APROVA, 0 falha em 51 páginas, 215 avisos (1910 s) | régua de 30.11.2026 |
| 01.12.2026 | 10 · conformidade (em curso) | Os prazos do contrato B no site inteiro (72 h, 3 rodadas, até 7 dias úteis; `conteudo/prazos.ts`) e a condição dos cinco primeiros contratos (50% na criação, mensalidade isenta por até 6 meses, sem permanência mínima): decisões 63 e 64. PDF de antes e depois aprovado pelo condutor. Régua nas 6 páginas tocadas: APROVA, 0 falha | `direcao/decisoes/2026-11-30-prazos-do-contrato-b.pdf` |
| 01.12.2026 | 10 · conformidade (em curso) | Lote A, sem mudança visual (decisão 65): o cache das imagens de `public/` (uma hora e o ETag), o cartão de compartilhamento em JPEG (83 KB), o código morto, o `shadcn.css` no projeto, a luz do cursor no ócio, os tons do cabeçalho por `IntersectionObserver`, o movimento reduzido reativo, os recuos laterais nas seis demos, o esqueleto das demos que para. Dúvidas sem a "avaliação gratuita" e com o cartão em 12 vezes. Régua completa: APROVA, 0 falha em 51 páginas, 213 avisos (1913 s) | régua de 01.12.2026 |
| 01.12.2026 | 10 · conformidade (em curso) | Lote C (decisão 68): sem o contador das aberturas; a sombra da ficha do depósito; o título de Onde da barbearia; a capa da odontologia sem palavra sobre a placa até 1023 px, e a exceção de contraste fora da régua; as entradas da barbearia em até 600 ms. A página `/privacidade` (decisão 67). O lote B fica para depois (decisão 66). Régua completa: 0 falha em 51 das 52 páginas; `/privacidade` reprovou só pelo cartão gerado depois de o servidor subir, e na segunda rodada passou (0 falha, 0 aviso) | régua de 01.12.2026 |
| 01.12.2026 | 10 · conformidade (em curso) | PDF do lote C aprovado (`a82c263`). Decisão 69: sem o contador do menu do celular; o anel de foco dos botões chanfrados do depósito por fora, seguindo o chanfro (`corner-shape`), e por dentro e inteiro onde não há `corner-shape`. Régua nas 15 páginas tocadas (as 9 do Atlas e as 6 do depósito): APROVA, 0 falha, 131 avisos (286 s) | régua de 01.12.2026 |
| 01.12.2026 | 10 · conformidade (em curso) | A viagem do globo ao balcão: o pouso da câmera na rua (decisão 70); mais leve, sem mudança visual (grupo A, decisão 71: o descarte por ladrilhos, as calotas do globo, a costa leve, os níveis no celular, o monitor do teto de 30 Hz) e com ela (grupo B, decisões 72 e 73: a profundidade sem o logaritmo, a densidade 1,5 no celular). Na descida, de 4,8 para 1,7 milhão de vértices por quadro na mesa; na rua, de 8,8–9,0 para 4,0–4,5 ms de GPU. Régua no início e em O Atlas: APROVA, 0 falha | `direcao/decisoes/2026-12-01-viagem-mais-leve-grupo-b.pdf` |
| 01.12.2026 | 11 · publicação (por pedido, antes da porta da 10) | O `devBranch` na `main` (`b77de38..87e627b`), com a data do sitemap; implantado em 105 s, build `EUnurEBaL3zCD9e-X49GQ`. No ar: cabeçalhos, HTTP e `www`, 404, certificado, cartões, sitemap, robôs e `llms.txt` certos; o texto para robôs sai com 1 (palavras coladas em 5 páginas, defeito que já estava no `b77de38`) | `registros/atlas/relatorio-de-qa--publicacao--2026-12-01.md` |
| 01.12.2026 | 10 · conformidade (porta) | 12 itens marcados, 3 não se aplicam, 5 pendentes: o CNPJ e a identificação (advogado), a autorização de imagem dos sócios, as licenças (o PDF do Pexels e o do Copernicus; o registro aberto), o mês de referência dos preços, a leitura de Gabriel Ribeiro Ota Yida. A régua no ar: 0 falha nas 52 páginas | `registros/atlas/relatorio-de-qa--conformidade--2026-12-01.md` |
| 01.12.2026 | 11 · publicação (por pedido) | A viagem sem o balcão parado na carga (decisão 74) e o globo mais leve (76) no ar: `87e627b..e1ce983`, build `Qoo06OLCOCDEMbo8VDU11`, implantado em 138 s. Régua no ar no início e em O Atlas: APROVA, 0 falha | `registros/atlas/decisoes.md`, decisão 77 |
| 01.12.2026 | 11 · publicação (por pedido) | A viagem em etapas, as curvas compactadas (o download de 2,55 MB para 1,37 MB) e o globo seguro no celular (decisões 78 e 79): `e1ce983..5eddeb7`, build `uOdjHZk71kOcAvoRT0tc7`. No ar, a viagem pronta e inteira, sem erro; os tempos medidos no build local (4G emulado: pronta aos 2,2 s na mesa e aos 2,7 s no celular) | `registros/atlas/decisoes.md`, decisão 80 |
| 02.12.2026 | 11 · publicação (autorização permanente, decisão 88) | A viagem em quadros gravados (decisões 83 a 87): o motor 3D sai do aparelho e grava 260 quadros por conjunto (o celular, 780 × 1688, 5,78 MB; a mesa, 2304 × 1296, 10,64 MB); o site mostra a imagem mais perto, alinhada à câmera, num canvas 2D, aberta num worker. O globo da capa parado; o ponto de Niterói contínuo; o palco em `100lvh`; o voo do celular pela rolagem nativa (o trilho e a animação ligada à rolagem). Com a GPU mais fraca possível, a rolagem inteira no celular de 35 para 197 quadros, sem atraso. Régua no início e em O Atlas: APROVA, 0 falha. `440ed6e..5220f3f`, build `hzPkcqjgWHrR4r8dhzYTE`, implantado em 65 s; no ar, sem erro. À espera do teste no iPhone | `registros/atlas/decisoes.md`, decisões 83 a 88 |
| 02.12.2026 | 11 · publicação (decisão 88) | Sem as paradas da viagem (o globo, a porta e o balcão, que no iPhone se liam como a rolagem travada) e a altura dela pela tela grande (100lvh: a barra do Safari não muda mais a página): decisão 89. A viagem de 3,75 para 2,75 telas | `registros/atlas/decisoes.md`, decisão 89 |
| 02.12.2026 | 11 · publicação (decisão 88) | A entrada e as micro travadas (decisão 90): o globo da capa é o primeiro quadro da viagem desde o alto, com a noite da visita e, na mesa, a máscara do título (a carta não o desenha mais com a viagem pronta: a troca dos dois desenhos na passagem se via); as imagens abrem em até 3 workers, na ordem que a velocidade da rolagem pede; os quadros em AVIF 4:2:0 (5,42 e 9,97 MB). Com 30 ms por imagem (o tempo do iPhone), a 1500 px/s no celular, a imagem à vista de 7,0 para 0,5 quadro atrás da rolagem; a 3000 px/s, de 12,8 para 1,0. Régua no início e em O Atlas: APROVA, 0 falha. `1e02556..1f86ddd`, build `Ez1H7wAH4W00RRCRpRViC`, implantado em 70 s; no ar, sem erro. PDF de antes e depois: `direcao/decisoes/2026-12-02-entrada-com-um-globo-so.pdf` | `registros/atlas/decisoes.md`, decisão 90 |
| 03.12.2026 | 11 · publicação (decisão 88) | Na viagem, a rolagem para com o gesto (decisão 91): no celular, o arraste vertical sai do navegador (`touch-action: pan-x pinch-zoom` na jornada viva) e o motor rola um para um com o dedo, sem a inércia do sistema; na mesa, o Lenis assenta em ~0,1 s na viagem (lerp 0,5). Fora da viagem, nada muda. No build local e no ar: 400 px de dedo levam 400 px e nada depois de soltar; na mesa, depois do último dente da roda, de 984 ms para 165 ms. Régua no início e em O Atlas: APROVA, 0 falha; quadros da rolagem do início: celular 4× 96,3% em dia, mesa 100%. `7aef4cb..5f53981`, build `QbxjxM84jPlhcIyBBd6Wf`, implantado em 60 s; no ar, sem erro | `registros/atlas/decisoes.md`, decisão 91 |
| 03.12.2026 | 11 · publicação (decisão 88) | A troca de quadro sem pulo (decisão 92): cada quadro leva a profundidade numa grade e a câmera (`ferramentas/viagem/gravar-profundidade.mjs`; 0,38 MB no celular, 0,59 MB na mesa), e a GPU leva a imagem à câmera exata do momento (`components/ilhas/viagem-reprojecao.ts`), com a malha rasgada onde a profundidade salta e a outra vizinha por baixo; sem WebGL, o canvas 2D. Cruzando cada troca por 1 px, o que a troca soma além do passo: no celular, de 3,1% para 0,15% dos pixels; na mesa, de 2,8% para 0,15%; a faixa lisa que piscava na borda, de 12 em 16 trocas para nenhuma. Quadros da rolagem: celular 4× 96,0% em dia, mesa 100%. Régua no início e em O Atlas: APROVA, 0 falha. `f5162e9..6c0b0e9`, build `L5zArYIljTLFfhJ-Z_Eqs`, implantado em 54 s; no ar, sem erro, "gpu, profundidade" | `registros/atlas/decisoes.md`, decisão 92 |
| 03.12.2026 | 13 · manutenção (decisão 88) | O trabalho sem a foto de banco da Visita (decisão 93, a pedido do condutor): a foto do Pexels, a legenda "Imagem ilustrativa" e o duotom saem; os arquivos, guardados fora do repositório; a licença do Pexels deixa de ser pendência da porta. Régua em `/o-trabalho`: APROVA, 0 falha, 0 aviso. `8ea60fe`, build `dVIHpUGAQuo5dnrEHzxge`, implantado em 67 s | `registros/atlas/decisoes.md`, decisão 93 |
| 03.12.2026 | 13 · manutenção (decisão 88) | O rodapé simétrico (decisão 94): o estudo de referências (oito rodapés premiados no Awwwards; `material/referencias/estudo-rodape-2026-12-03/`) e as opções; o condutor escolheu a Q3 (o miúdo em células iguais e a marca na base), construída sobre a grade de colunas iguais: quatro colunas com filetes (Páginas, Contato, "Este site"; duas por duas de 1024 a 1279 px), a faixa de três células para os créditos e o plano, a linha de três pontos e o nome "Atlas Digital" de ponta a ponta, cortado no pé. Régua nas nove páginas do Atlas: APROVA, 0 falha, os avisos de antes. `534cc5b`, build `H_eE_V1XYDbCjCSsLUQOY`, implantado em 65 s; no ar, sem erro, de 390 a 1920 px | `registros/atlas/decisoes.md`, decisão 94; `direcao/decisoes/2026-12-03-rodape-opcoes.pdf` |
| 03.12.2026 | 13 · manutenção (decisão 88) | A troca de página (decisão 95): o cabeçalho volta à vista na página nova (no celular, depois de uma página rolada, ela abria sem a barra e sem o Menu até a pessoa rolar) e, durante a entrada, o fundo atrás dela é o tom da primeira seção (as páginas claras acendiam do marinho). Régua em quatro páginas: APROVA, 0 falha; quadros da navegação dentro do ruído. `a1a3f13`, build `8_aj6F50XEV_Giyx9MrZg`, implantado em 57 s; no ar, gravado quadro a quadro, sem erro | `registros/atlas/decisoes.md`, decisão 95 |
| 03.12.2026 | 13 · manutenção (decisão 88) | De volta ao início, o celular volta ao balcão (decisão 96, apontado pelo sócio): o motor da viagem guardado só religava no ocioso (no Safari, um atraso fixo de 2,5 s), e quem voltava rolando descia sem a viagem, com o celular apagado no balcão; agora religa no primeiro gesto. No WebKit e no Chrome, na mesa e no celular, voltando pelo logotipo, pelo voltar e depois de duas trocas, o celular acende no balcão como na primeira visita. Régua no início e em O Atlas: APROVA, 0 falha. `64a75fb`, build `8L9_UyaczOjxvGTHpqI6v`, implantado em 96 s; no ar, o mesmo teste no WebKit | `registros/atlas/decisoes.md`, decisão 96 |
| 03.12.2026 | 13 · manutenção | O estudo da animação 3D na rolagem (decisão 97), depois do teste do condutor no Firefox (Windows): nove premiados do Awwwards medidos na mesa e no celular; os padrões (a cena ao vivo leve ou o quadro mostrado como foi gravado, nenhum deformado; o celular com o próprio jogo; carregar antes de mostrar); os rasgos das prints são da reprojeção (decisão 92), e o corte reto do mapa, dos quadros gravados. Propostas P1 (tirar a reprojeção), P2 (a imagem amortecida na viagem), P3 (mais quadros perto da porta), P7 (o mapa sem o corte). Nada aplicado | `direcao/decisoes/2026-12-03-rolagem-3d-estudo.pdf`; `material/referencias/estudo-rolagem-3d-2026-12-03/` |
| 03.12.2026 | 13 · manutenção (decisão 88) | O quadro como foi gravado e a imagem amortecida (decisão 98; P1 e P2 do estudo, depois das telas do condutor no Firefox): sai a reprojeção pela GPU da decisão 92 (os rasgos nos prédios, na faixa, no batente e nas luminárias), e o desenho volta ao canvas 2D; a imagem segue a rolagem amortecida (75 ms), com a página ainda parando com o gesto. A roda a um dente por 250 ms: a imagem parada no gesto, de 950 ms para 0; o maior pulo, de 8,4 para 1,9 quadro. Quadros da rolagem: celular 4× 97,2% em dia, mesa 100%. Régua no início e em O Atlas: APROVA, 0 falha. `03dcb67`, build `Za4NZDablu4mnsxFjHo8o`, implantado em ~14 min; no ar, sem erro. P7 na decisão 99; P3 depois | `registros/atlas/decisoes.md`, decisão 98; `direcao/decisoes/2026-12-03-viagem-sem-reprojecao.pdf` |
| 03.12.2026 | 13 · manutenção (decisão 88) | O mapa sem o corte reto (decisão 99; P7 do estudo, com o download autorizado): o relevo terminava na borda do ladrilho do Copernicus em 23° S; com dois ladrilhos novos (1,15 MB, fora do git), a grade, a máscara da costa e as curvas vão até 23,086° S (`ferramentas/viagem/estender-relevo.mjs`, pelas regras medidas nos dados de antes), e só os quadros do mapa se regravam (`gravar-quadros.mjs --refazer`: mesa 82 a 108, celular 80 a 96). E o desenho 2D cobre a tela depois de F1: a faixa lisa na borda, de 83 para 8 em 166 passos (os 8 no fundo do próprio quadro). Régua no início e em O Atlas: APROVA, 0 falha; quadros da rolagem: celular 4× 97,0% em dia, mesa 100%. `856fbf4`, build `BvelHO6KGeGdzQrK4mttu`, implantado em 75 s; no ar, sem erro | `registros/atlas/decisoes.md`, decisão 99; `direcao/decisoes/2026-12-03-mapa-sem-corte.pdf` |
| 03.12.2026 | 13 · manutenção (à espera da escolha) | O que falta para o padrão alto da viagem (decisão 100): o pulo na troca de quadro medido por trecho. Na descida, a escala do foco gravada com 3 casas decimais vale 0 do quadro 60 ao 78 (a imagem salta inteira); com a exata, o pulo mediano cai de 6,7% para 3,9% na mesa e de 8,8% para 3,6% no celular. Na porta, a paralaxe: três quadros a mais cortam o pulo à metade (celular, de 29,5% para 14,7%). Propostas: C1 (a escala com precisão, só o cabeçalho) e P3 dirigido (~+1,7 MB em cada jogo); P8 se o Firefox atrasar; fora, D1 a D4. Nada aplicado | `direcao/decisoes/2026-12-03-padrao-da-viagem.pdf`; `registros/atlas/decisoes.md`, decisão 100 |

**Próximo passo:** a escolha das opções do PDF de 03.12.2026 sobre o padrão alto da viagem (C1, P3 dirigido, P8; D1 a D4), e a viagem no Firefox, no Windows (`?diagnostico`: o painel diz "2d, amortecida"; o número de "atrás" decide a P8); o teste da viagem em quadros no iPhone (com a troca de aba do navegador e a volta ao início, a decisão 96), com e sem a economia de bateria (decisões 83 a 92: a rolagem que para com o dedo e a troca de quadro sem pulo, pela GPU; `?diagnostico` mostra o passo e os workers), e o PDF de antes e depois dela, refeito; fechar a porta da etapa 10 (o advogado, a autorização de imagem dos sócios, as licenças, o mês de referência e a leitura de Gabriel Ribeiro Ota Yida; o relatório da conformidade de 01.12.2026); o que sobrou da publicação: o aparelho real, a régua da imagem no ar, as palavras coladas do texto para robôs, o IndexNow, o Search Console e o Bing, e o espelho privado; o fecho do aprendizado do kit (etapa 14) e a proposta da sequência de quadros para a esteira (`registros/atlas/aprendizado-do-kit.md`, decisão 84); as medidas no navegador (`atlas--pendencias-do-site.md`, seção 4).

**Gatilho:** no 5º contrato assinado, o texto do site volta à condição e aos prazos do contrato A (decisão 63).
