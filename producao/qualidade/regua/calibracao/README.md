---
tipo: indice
estado: vigente
atualizado: 2026-11-10
descricao: "*Desde 10.11.2026 (a lacuna L12 de `producao/estudos/2026-11-10-limitantes-de-design/correcoes/`; decisão do condutor, Matheus Castro Oliveira de Luna Garcia)."
---

# calibracao/ · a calibração da régua dos quadros com as técnicas

*Desde 10.11.2026 (a lacuna L12 de `producao/estudos/2026-11-10-limitantes-de-design/correcoes/`; decisão do condutor, Matheus Castro Oliveira de Luna Garcia). Manutenção do kit, e não passo de um site: não vai para o cliente (o `portar-regua` não a copia).*

**Para quê.** A porta da régua dos quadros (≥ 95% em dia, p95 de 1 batida, pior de 3, no celular 4× e na mesa: `../../02-regua.md`, seção 12) nasceu em 22.10.2026, sem fonte, calibrada com o Atlas e com demos de motor próprio. Esta pasta mede se o critério separa a receita leve de cada técnica (`../../../esteira/09-movimento.md`, seção 15, seguida à letra) do erro conhecido dela. **O critério da calibração:** o limiar vale quando todas as leves passam em pelo menos 9 de 10 sessões e todas as pesadas reprovam; se nenhum valor separa as duas, a régua não discrimina aquela técnica, e o relatório o diz. A origem dos 95% passa a ser essa medida, com a data, em `../../02-regua.md`, seção 12, e em `../../../esteira/15-desempenho.md`, seção 2.4.

## O que há aqui

| Arquivo | O que é |
|---|---|
| `calibrar.mjs` | Serve `paginas/` (ou usa um site de calibração já servido, `--base`), mede cada par leve e pesada pelo `../quadros.mjs` (o gesto `rolagem`, a mediana de `--vezes`) nos perfis pedidos e diz se a porta separa as duas. Grava `calibracao.json` na pasta corrente (e o `.regua/quadros.json` da última medida, que se apaga depois) |
| `paginas/css-rolagem-leve.html` e `-pesada.html` | `animation-timeline: view()` em `transform` e `opacity`; a mesma em `top` e `height` |
| `paginas/presa-leve.html` e `-pesada.html` | A cena presa de três telas (`position: sticky`), ligada à rolagem por `animation-timeline: scroll()`, em `transform`; a mesma com `backdrop-filter` de 25 px sobre o palco |

```bash
# As páginas nativas (sem pacote), da raiz do kit, com o sandbox desligado (o Chrome):
node producao/qualidade/regua/calibracao/calibrar.mjs --perfil=celular4 --perfil=mesa --vezes=3
# As páginas com os pacotes, num site de calibração já servido (os pares em --par=<técnica>:<leve>,<pesada>):
node producao/qualidade/regua/calibracao/calibrar.mjs --base=http://localhost:3100 --par=gsap-scrub:/c/gsap-scrub,/c/gsap-scrub-pesada
```

## As técnicas que pedem pacote: o site de calibração

As páginas abaixo pedem os pacotes da lista aprovada (`../../../esteira/13-tecnologia-e-estrutura.md`, seção 10.0), que não entram na base. Elas se montam num site de teste criado pelo `novo-site` (`calibracao-quadros`), fora de todo repositório de cliente, no repositório do Atlas, cada uma em duas versões:

| Página | A leve | A pesada |
|---|---|---|
| `/c/gsap-scrub` | ScrollTrigger com `scrub` em `transform` | 300 elementos escrevendo `top` |
| `/c/gsap-presa` | A cena presa de três telas | A mesma com `backdrop-filter` de 25 px |
| `/c/lenis` | O Lenis com o ScrollTrigger (`09-movimento.md`, seção 15.3) | O Lenis com o `scroll-snap` |
| `/c/r3f` | Uma malha, o ambiente e `dpr={[1, 2]}` | O pós-processamento em três passes a densidade 3 |
| `/c/rive`, `/c/lottie` | O arquivo de referência, pausado fora da tela | O Lottie em SVG com 200 camadas |
| `/c/video` | O vídeo de ambiente de `ferramentas/preparar-video.mjs` | O vídeo de 4K sob `mix-blend-mode` |

**A rodada:** `calibrar.mjs --base=<o site> --par=...`, nos três perfis, em duas sessões, e no Android pela depuração remota (`../quadros.mjs --aparelho=android`). **Quando roda de novo:** a cada versão maior do Chrome ou de um pacote da tabela, e antes do primeiro site que usar uma técnica ainda fora dela. **No roteiro:** a N5, item 2, consulta a tabela antes do protótipo de risco: a técnica com a leve aprovada entra com a receita; a sem calibração, como risco declarado no caderno.

## A calibração de 10.11.2026 (a primeira, só as nativas)

Duas sessões, no Apple M2 de 8 núcleos, no Chrome 157.0.8103.39, com a mediana de 3 por célula, no gesto `rolagem`. A primeira sessão rodou, na célula inicial, ao lado da régua dos blocos (a máquina carregada); a segunda, sozinha. A mesma leitura nas duas:

| Técnica · perfil | A leve (sessão 1 · sessão 2) | A pesada (sessão 1 · sessão 2) | O critério da porta separa? |
|---|---|---|---|
| `css-rolagem` · celular 4× | 95,6% (aprova) · 94,5%, p95 de 2 (reprova) | 97,9% · 97,8% (aprova) | Não |
| `css-rolagem` · mesa | 93,1%, p95 de 2 (reprova) · 93,1% (reprova) | 95,9% · 95,7% (aprova) | Não: a leve reprova e a pesada aprova |
| `presa-css` · celular 4× | 99,6% · 99,6% (aprova) | 99,4% · 99,8% (aprova) | Não |
| `presa-css` · mesa | 97,0% · 97,2% (aprova) | 97,2% · 96,8% (aprova) | Não |

**A leitura.** Nas quatro células, a régua não discrimina a técnica: a animação ligada à rolagem em `top` e `height` (o erro conhecido) e o `backdrop-filter` de 25 px sobre a cena presa passam no Mac, e a leve da `css-rolagem` (`animation-timeline: view()` em 40 cartões, em `transform` e `opacity`) reprova na mesa nas duas sessões, com 93,1%. O tempo de GPU separa as duas versões em todas as células (a pesada com o dobro ou mais: de 0,39 a 0,55 ms, contra 0,17 a 0,30), mas fica muito abaixo do aviso de 8 ms. **Nenhum limite mudou:** o critério da calibração (todas as leves passam, todas as pesadas reprovam) não se cumpriu em nenhuma técnica, e nenhum valor dos 95% separa as duas; os 95% continuam o número de 22.10.2026, sem fonte, e a calibração segue com as páginas dos pacotes e com o Android (`--aparelho=android`). **A anotar para a próxima rodada:** a reprovação da leve da `css-rolagem` na mesa (o `view()` em muitos elementos ao mesmo tempo) é um falso negativo da porta ou um custo real da técnica, a separar no aparelho real antes de virar regra.
