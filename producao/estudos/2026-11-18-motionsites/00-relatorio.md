---
tipo: estudo
estado: historico
atualizado: 2026-11-19
descricao: "O pedido do condutor, Matheus Castro Oliveira de Luna Garcia, em 18.11.2026: \"Quero que você dirija um estudo sobre sites dentro do motionsites.ai, cujo objetivo é compreender como eles utilizam da movimentação, 3D e derivados para…"
---

# O estudo do motionsites.ai: como o catálogo faz o movimento e o 3D, e o que o kit ganha

> **Para que serve.** O pedido do condutor, Matheus Castro Oliveira de Luna Garcia, em 18.11.2026: "Quero que você dirija um estudo sobre sites dentro do motionsites.ai, cujo objetivo é compreender como eles utilizam da movimentação, 3D e derivados para desenvolver os sites que mostram dentro de seu catálogo. Com isso, faça com que o estudo agregue ainda mais a pasta de produção dentro do Atlas, e que seja viável fornecer sites desse mesmo tipo de qualidade premium para nossos clientes."
>
> **O que mudou no kit por causa dele:** a seção 7. **O que pede decisão:** a seção 8. O registro: `../../esteira/99-rastreabilidade.md`, seção 26.
>
> **As marcas** são as da esteira: [V] verificado na fonte, nesta data; [I] inferência, com a razão; [FU] fonte única.

## 1. O que é o motionsites.ai (lido em 18.11.2026)

- **Uma biblioteca paga de *prompts* (as instruções escritas para ferramentas de IA) para gerar sites**, e não uma galeria de sites no ar. O título da página: "MotionSites AI — Official Premium AI Website Prompts" [V]. A página do MCP fala em "500+ Premium Website Design Prompts" [V].
- **Cada item é um vídeo de pré-visualização** (MP4 de 5 a 7 s, servido de um balde R2) e o botão "Copy prompt", pago [V]. A página inicial lista 204 itens; as marcações mais comuns: Portfolio (29), 3D (21), Landing Page (17), AI (12), Ecommerce (20, somadas as duas grafias), SaaS (11), Interactive (9) [V, contagem desta data]. Há ainda as seções (rodapés, preços, FAQ), os "apps", os fundos animados em vídeo, os degradês, o MCP e a "Academy", com aulas gratuitas.
- **Os planos:** 3 meses por US$ 129 (3 cópias de prompt por dia), um ano por US$ 279, vitalício por US$ 499 (US$ 299 na Black Friday desta semana), e pacotes de 2 a 10 prompts a partir de US$ 49 [V]. O serviço é de uma pessoa: "Operated by Viktor Oddy, sole trader" [V].
- **A licença** (os termos de 30.09.2026) [V]:
  - "You may copy prompt text and source code into your own projects, modify them, build with them, and publish or sell the websites and apps you create with them";
  - "Don't resell, redistribute, or share the prompt text or source code itself";
  - "Don't scrape, automate bulk access, or try to bypass paywalls or access controls";
  - o site usa o Google (análise), a Meta e o X (medição de anúncios) e o YouTube.

## 2. O método e os seus limites

- **O que se leu:** as páginas públicas (a inicial, `/3d-websites`, `/sections`, `/apps`, `/backgrounds`, `/gradients`, `/unlimited`, `/mcp`, `/academy`, `/terms`) e as **duas aulas públicas**, que trazem o prompt inteiro de graça (`/lesson/build-animated-website-with-ai` e `/lesson/build-animated-website-with-motionsites`).
- **A amostra:** 28 itens, escolhidos pelo nome e pela marcação para cobrir as técnicas (3D, partículas, vidro, rolagem, galeria, cursor). Cada um foi aberto como visitante, sem conta, e o vídeo de pré-visualização foi fotografado da tela em três momentos (1,2 s, 3,5 s e 6,5 s). Uma passada só, sem baixar arquivo e sem copiar prompt. É o limite que os termos impõem; por isso a amostra é pequena e o estudo não tem o código dos itens.
- **Um prompt ficou visível sem pagamento:** o do "Flower Valley", dentro do vínculo público do parceiro ("Build in AI Studio"). Leu-se só o começo, que explica a construção (seção 3); os outros vínculos de parceiro não se abriram, porque colher prompts por eles contornaria o pagamento.
- **O que não se mediu:** o peso, os quadros por segundo, a acessibilidade e o código de cada item; os itens não têm demonstração no ar, só o vídeo. Tudo o que a seção 4 diz sobre a construção de um item é [I], tirado do vídeo e dos dois prompts públicos.
- **Onde está o material:** as capturas, o `fontes.md`, o plano e as seis pranchas, com o PDF, em `material/referencias/motionsites-2026-11-18/` do repositório do Atlas, fora do git (obra de terceiros; a linha `/material/` entrou no `.gitignore` dele nesta data). As pranchas saíram de `../../ferramentas/montar-pranchas.mjs`. Os scripts da amostra: `material/trabalho/motionsites/` do repositório da Andreia Meireles.
- **Um item falhou:** "Liquid Glass Agency" abriu só a miniatura; ficou de fora das pranchas.

## 3. Como os sites são feitos: o que os dois prompts públicos mostram [V]

1. **A pilha:** Vite, React, TypeScript, Tailwind CSS, Framer Motion e lucide-react. O prompt é uma especificação exaustiva: cada cor em hexadecimal, cada tamanho em px, cada curva (`[0.25, 0.1, 0.25, 1]`), cada atraso da cascata (`0.15 + i * 0.05`), o texto exato.
2. **A qualidade vem de três coisas:**
   - **um ativo forte na primeira tela:** o vídeo gerado (o endereço de um deles, `…cloudfront.net/…/hf_20260721_….mp4`, tem o prefixo de arquivo de um gerador de vídeo [I]) ou a imagem em camadas;
   - **dois ou três movimentos bem medidos:** a paralaxe de 8% ligada à rolagem (`useScroll` e `useTransform` do Framer Motion), o texto que entra desfocado em cascata (`opacity 0, y 20, blur 4px` → nítido), o menu do celular em tela cheia com a cascata;
   - **a tipografia afinada:** o título de `clamp(3rem, 14vw, 14rem)` com degradê no texto e `mix-blend-mode: lighten`; o subtítulo em `overlay`.
3. **A profundidade é montagem de camadas:** "This building image overlaps the title (higher z-index) so the text appears to sit behind the architecture" (o "Sky Estate"): o céu, o título e o prédio recortado, os dois planos de imagem com a mesma paralaxe.
4. **O vidro líquido é CSS:** `backdrop-filter: blur(18px) saturate(1.4) brightness(1.05)`, a borda por um degradê mascarado (`mask-composite: exclude`) e um brilho radial no `::after`.
5. **O vídeo de fundo é `sticky`:** um `<video autoPlay muted loop playsInline>` preso no alto, com o conteúdo rolando por cima (`-mt-[100vh]`) e um degradê no pé.
6. **Tudo vem de fora:** as imagens de `figma.site`, o vídeo de um CloudFront, as fotos do Pexels, a fonte do Google Fonts ou de `onlinewebfonts.com` (uma "Helvetica Neue Light", de licença não conferível ali).
7. **O conteúdo é de exemplo e passa por real:** um depoimento ("Working with this team felt like unlocking a cheat code…") com quatro rostos do Pexels.
8. **Nenhum dos dois prompts menciona `prefers-reduced-motion`, pausa do vídeo, foco visível ou o texto alternativo das imagens.**
9. **Nem todo 3D é refeito:** o começo do prompt do "Flower Valley" diz: "The valley is the 3D flower valley from gladeye.com, used with permission. It is not rebuilt. The page runs the original compiled engine: their webpack runtime and chunks, including three.js r154, the valley scene class, its shaders and its post-processing" [V].

## 4. As seis famílias de técnica (a amostra; as pranchas 1 a 6)

| # | A família | Na amostra | Como se faz [I] | No kit, antes deste estudo | O que faltava |
|---|---|---|---|---|---|
| 1 | **O ativo gerado como cena:** a imagem ou o vídeo é o site | Nature Ritual, Penthouse Rain, Glass Tree, 3D Story, Lost Little Explorer | O gerador de imagem ou de vídeo; o vídeo de ambiente `sticky`; as anotações de linha fina por cima | O vídeo de ambiente (`../../tecnicas/components/ilhas/video-de-ambiente.tsx`); a IA só como natureza-morta marcada, até a foto real (`../../esteira/08-imagem-e-fotografia.md`, seção 2.1) | Uma decisão de política (seção 8, item 1) |
| 2 | **A sequência de quadros:** a rolagem, o cursor ou o arraste percorrem um vídeo | Moss Valley (o voo), Sky Cookie (o giro com a rolagem), Living Portrait (o rosto segue o cursor), Spin Product e Shadow 3D (o giro do produto), Glass Tree (a aproximação) | O vídeo (gerado, filmado ou renderizado) cortado em quadros e desenhado num canvas pelo progresso | A regra (08, seção 9.3) e o preparo (`preparar-video.mjs --tipo=rolagem`) | **A peça que desenha os quadros.** Feita: seção 7 |
| 3 | **A profundidade em camadas:** o título entre os planos | Sky Estate, Smoothie Slider, Jellyfish Scroll, Shadow 3D, Nature Ritual | O fundo, o tipo e o recorte por cima, com paralaxes diferentes; a fruta desfocada na frente; a cor do fundo que troca com o produto | O recorte de contorno (`../../base/ferramentas/recortar-contorno.mjs`); "a sobreposição de foto e campo de cor" (`../../esteira/11-anti-ia.md`, C10) | **A receita.** Feita: `09-movimento.md`, seção 15.11 |
| 4 | **As partículas e a nuvem de pontos** | Dot Portrait, Particle Brain, Particle Self, Crystal Scroll | O `Points` do three.js, com os pontos tirados de uma imagem, de um modelo ou de um texto; a rolagem espalha e junta | As seis condições do 3D (`09-movimento.md`, seção 7) | **A receita** (15.12); a peça fica proposta (seção 8, item 5) |
| 5 | **O 3D em tempo real e as galerias no espaço** | Flower Valley, Specimen, Jelly Garden, Halo Prism, Orbit Sphere, Photo Globe, Infinite Gallery, Sphere Gallery | O three.js; a refração e a dispersão do prisma (o material de transmissão do drei) [I]; a física das frutas moles (um motor de física) [I]; as fotos em planos dispostos numa esfera ou numa parede | A ilha da cena 3D (`../../tecnicas/components/ilhas/cena-3d.tsx`), com a carga, a reserva e o pôster | Para a física, um pacote fora da lista (seção 8, item 3); as galerias, só a receita (15.12) |
| 6 | **O filtro estilizado e o cursor que pinta** | ASCII Studio, Ink Reveal, Crystal Scroll (o grão e a luz) | O pós-processamento (o efeito de caracteres sobre a cena 3D); a tinta numa textura que o cursor alimenta, revelando a cor por máscara | O `postprocessing` e o `@react-three/postprocessing` na lista; os GLSL do catálogo (`../../componentes/glsl/`) | **A receita** (15.13); as peças ficam propostas |

**A camada da interface, igual em quase todos:** a barra em pílula de vidro; o título que entra desfocado palavra por palavra; o contador de carga até 100 antes de mostrar a página (Dot Portrait, Flower Valley); as anotações de linha fina com rótulo em caixa (3D Story, Sky Cookie, Nature Ritual); a palavra gigante atrás do produto. Como o mesmo prompt é vendido a todos os assinantes, esses traços viram a assinatura do site feito por biblioteca de prompt. Por isso entraram nos sinais de movimento genérico (`09-movimento.md`, seção 9).

## 5. O que entra em choque com as regras do Atlas

| O que o catálogo faz | A regra do Atlas | Onde |
|---|---|---|
| A imagem, o vídeo e a fonte servidos de outros domínios; a análise do Google | Nenhum pedido a outro domínio; a fonte em `.woff2` no próprio domínio | `../../esteira/13-tecnologia-e-estrutura.md`, seção 5; o `CLAUDE.md` de cada site |
| A fonte de `onlinewebfonts.com` | A licença de web conferida e guardada | `../../esteira/05-tipografia.md`, seção 3 |
| O depoimento de exemplo com rostos do Pexels | Nenhum depoimento sem fonte; nenhuma foto de banco como prova (CDC, art. 37) | `../../esteira/10-texto-e-conteudo.md`; 08, seção 2.2 |
| A pessoa gerada (Penthouse Rain), o produto gerado apresentado como o real | Nenhuma pessoa gerada; a IA como criação marcada, nunca como prova (desde 19.11.2026; antes, só a natureza-morta marcada); na nutrição, a CFN 856/2026, art. 69 | 08, seção 2.1; `../../esteira/nichos/` |
| O retrato em pontos de uma pessoa, a cabeça de partículas | O corpo em 3D na nutrição (CFN 599/2018, art. 58) e na medicina (CFM 2.336/2023); a imagem de pessoa | `09-movimento.md`, seção 7; 15.8 |
| O contador até 100 que segura a página | O conteúdo legível no primeiro quadro; o título e o lide não partem de opacidade 0 | `09-movimento.md`, seção 5, item 11 |
| Nenhuma versão reduzida, nenhuma pausa no vídeo em laço | Cada técnica com a versão reduzida; o que se move sozinho por mais de 5 s tem pausa (WCAG 2.2.2) | `09-movimento.md`, 15.7; `../../esteira/16-acessibilidade.md` |
| O mesmo prompt para todos os assinantes | Nenhum site se copia; a unicidade (`npm run unicidade`); o júri pune o molde | `../../esteira/19-o-padrao-atlas.md`; `../../esteira/12-inspiracao-e-referencias.md`, seção 3.3 |
| O motor compilado de outro estúdio, "used with permission" | A permissão é de quem a recebeu e não passa adiante; a peça de terceiro só pelo catálogo, com a licença | `../../componentes/README.md` |

**A conclusão sobre comprar o acesso:** a licença permite usar o prompt em site de cliente, mas o resultado sai do prompt com os ativos de fora, sem a versão reduzida e igual ao de outros compradores. Para usá-lo, o Atlas teria de refazer o ativo, a fonte, o conteúdo e a acessibilidade, e ainda assim entregaria a composição de outro. O que o Atlas aproveita é o vocabulário das técnicas, que este estudo traz sem o prompt. A compra fica para os sócios (seção 8, item 4).

## 6. A viabilidade: o mesmo nível para os clientes do Atlas

**A tese** [I, tirada da amostra e dos dois prompts]: o que se percebe como premium no catálogo é **um ativo forte na primeira tela, um movimento de assinatura ligado a ele e a tipografia afinada**, quase sempre num herói só. O Atlas já tem o terceiro (a escala da direção, a tipografia por marca) e quase todo o segundo (a cena presa, a inércia, a rolagem ligada, a cena 3D). Faltava a peça da técnica mais usada, a sequência de quadros, e faltam o ativo e as receitas das outras famílias.

**O ativo, nas regras de hoje:**
- **O vídeo real é mais forte que o gerado, e é permitido onde o gerado não é:** o voo pela sala, a volta em torno do produto no prato giratório, o ofício em câmera lenta, filmados com o celular a 4K e tripé, viram a sequência de quadros (`preparar-video.mjs --tipo=rolagem`) sem o problema do lugar falso (08, seção 2.1). É o "Moss Valley" com o lugar verdadeiro do cliente.
- **A camada com a foto do cliente:** o título entre a foto e o recorte dela pede o recorte de contorno, que no site da Andreia Meireles só entrou com a autorização escrita citando o recorte; com a cena gerada e marcada (seção 8, item 1), a camada pode ser gerada.
- **A natureza-morta e o objeto gerados, marcados,** já cabem na exceção (o "Sky Cookie" e o "Nature Ritual" são objeto e natureza; a marca "Imagem ilustrativa" fica nos pixels).
- **O que não cabe:** a pessoa, o lugar e o resultado gerados. O ativo gerado que fica depois de a foto real chegar, que não cabia em 18.11.2026, cabe desde a decisão de 19.11.2026 (seção 8, item 1).

**O calendário** (`../../esteira/01-processo.md`, seção 3); as horas são [I], estimadas pela amostra, a medir no primeiro site:

| Técnica | Quando cabe | O que pede |
|---|---|---|
| A profundidade em camadas; o vidro em CSS; a cascata do título | No MVP (D+1) | O recorte autorizado ou a natureza-morta marcada; meia tarde [I] |
| A sequência de quadros com vídeo que já existe | No MVP (D+1), se o vídeo chega com o briefing | A peça (feita) e o preparo; de uma a duas horas [I] |
| A sequência de quadros com vídeo filmado para o site | Na mesa da primeira checagem (D+3 a D+5) | A filmagem pelo cliente ou pela sessão; meio dia de preparo e direção [I] |
| As partículas, a galeria no espaço, o filtro de caracteres, o cursor que pinta | Entre a primeira e a segunda checagem (D+5 a D+9) | A peça de cada uma (propostas, seção 8, item 5); um a dois dias cada, até existir a peça [I] |
| O 3D com modelo próprio | Entre as checagens, com o protótipo de risco | O modelo (a licença ou a produção) e a ilha da cena 3D; dois a três dias [I] |

## 7. O que mudou no kit (18.11.2026)

1. **A peça da sequência de quadros,** nos três modos (a rolagem, o ponteiro, o arraste), com a carga pelos quatro casos, a ordem que cobre a sequência cedo, o desenho só quando o quadro muda, a resolução até 2×, a sequência do celular, a reserva sem script, com a economia de dados e no reduzido, e o controle de teclado do arraste: `../../tecnicas/components/ilhas/sequencia-de-quadros.tsx`, `../../tecnicas/lib/sequencia.ts` e `../../tecnicas/testes/sequencia.test.ts`.
2. **O `quadros.json`** do `preparar-video.mjs --tipo=rolagem` grava também a altura do quadro (`../../base/ferramentas/preparar-video.mjs`).
3. **As receitas** novas, na `../../esteira/09-movimento.md`: 15.10 (a sequência de quadros), 15.11 (a profundidade em camadas), 15.12 (as partículas, a nuvem de pontos e a galeria no espaço) e 15.13 (o filtro estilizado e o cursor que pinta); e os sinais da biblioteca de prompts na seção 9.
4. **O repertório:** o motionsites.ai na `../../esteira/22-repertorio.md`, seção 9, como fonte de estudo das técnicas, com a licença e o limite dos termos.
5. **A pasta das capturas do Atlas fora do git** (`/material/` no `.gitignore` da raiz).

**A prova da peça** (18.11.2026, num site de exemplo descartável do `novo-site`, com o Next 16.4.5, no build estático; os quadros de um vídeo de teste de 4 s, 90 na mesa e 60 no celular):
- `npm test` 66 de 66 (os 7 testes novos da `sequencia.test.ts` entre eles); `tsc` sem erro; o build sem erro;
- no navegador, 13 de 13 (`material/trabalho/motionsites/provar-sequencia.mjs`, no repositório da Andreia Meireles): o primeiro quadro depois do `load`; o quadro 0, 45 e 89 nas posições 0, 1/2 e 1 da cena presa, e o 22 na volta; o canvas com imagem; a resolução de 1440 × 900 na mesa a dpr 1; o ponteiro de 0 a 89; o teclado (End vai a 90 de 90, a seta dá a volta a 1) e o arraste de meia largura (46); nenhum pedido a outro domínio; no reduzido, sem canvas e só os dois pôsteres baixados; no celular, a sequência do celular;
- a régua dos quadros na página de prova: a rolagem **em dia 95,5% no celular 4×** (p95 17 ms, pior 50 ms) e **99,5% na mesa** (pior 33 ms), aprova na porta; no celular 6×, o menu da base em aviso (66,7%), fora da peça;
- **dois defeitos que a prova pegou e corrigiu:** a função `textoDoValor` não passava do servidor para a ilha (virou o texto `modeloDoValor`, com `{n}` e `{total}`); o arrastar nativo da imagem do pôster cancelava o gesto depois de poucos px (agora o `dragstart` é barrado no modo de arraste, com `user-select: none`).
- **Não medido:** a economia de dados (o Chrome não a emula pelo Playwright); o Safari; o aparelho real.

## 8. As decisões (19.11.2026)

O condutor, em 19.11.2026: "Perfeito, sugiro que a criação com IA seja permitida, para criação e melhor formulação dos sites para os clientes. De resto, mantenha suas decisões."

1. **O ativo gerado como cena da marca, e não como prova: DECIDIDO, permitido.** A regra de 12.09.2026 e a exceção de 04.11.2026 foram revistas em `../../esteira/08-imagem-e-fotografia.md`, seção 2.1: a imagem e o vídeo gerados entram como criação da direção de arte (a cena, a paisagem, a atmosfera, a matéria, o objeto), marcados nos pixels e ficando depois da foto real; nunca a pessoa, o lugar do cliente, o produto real como sendo o dele nem o resultado. A família 1 passa a caber no kit pelas condições de lá.
2. **O gerador de vídeo: fica como estava.** A escolha é do condutor, no primeiro site que o pedir, com a licença comercial do que ele gera conferida no dia; pede conta e compra, e o usuário o instala (`../../claude/ferramental.md`, seção 1.1). Nenhuma foto do cliente vai a ele.
3. **O motor de física** das frutas moles: **fica fora.** O pacote não está na lista aprovada (`../../esteira/13-tecnologia-e-estrutura.md`, seção 9), e nada entra sem a autorização e a avaliação da licença.
4. **A compra do acesso ao motionsites.ai: não se compra** (seção 5).
5. **As próximas peças, nesta ordem:**
   - a nuvem de pontos (a partir do monograma, do objeto ou da imagem; não de pessoa na saúde), com a reserva e a versão reduzida;
   - a galeria no espaço (as fotos do cliente numa esfera ou numa parede que se arrasta), com a lista em HTML por baixo;
   - o filtro de caracteres e o cursor que pinta, sobre a ilha da cena 3D.

   A ordem fica decidida; a construção de cada peça, com o pedido do condutor.

## 9. Fontes (todas lidas em 18.11.2026)

- https://motionsites.ai/ (o catálogo: 204 itens na página inicial), /3d-websites, /sections, /apps, /backgrounds, /gradients, /unlimited, /mcp, /academy [V].
- https://motionsites.ai/terms ("Last updated: September 30, 2026") [V].
- https://motionsites.ai/lesson/build-animated-website-with-ai e https://motionsites.ai/lesson/build-animated-website-with-motionsites (os dois prompts públicos) [V].
- O começo do prompt do "Flower Valley", no vínculo público do parceiro, na janela do item (`/?prompt=fernhollow`) [V, FU].
- A amostra de 28 itens: `material/referencias/motionsites-2026-11-18/fontes.md` e as pranchas, fora do git.
