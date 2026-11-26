---
tipo: indice
estado: vigente
atualizado: 2026-11-10
descricao: "O ruído, o grão, as misturas, a dissolução e a conversão para o OKLab, prontos para o fragmento de um shader, com a licença lida na fonte."
---

# componentes/glsl/ · os trechos de shader com a licença conferida

> **O que é.** O ruído, o grão, as misturas, a dissolução e a conversão para o OKLab, prontos para o fragmento de um shader, com a licença lida na fonte. É a matéria de quase todo fundo vivo, passagem e pós-processamento dos premiados, sem o risco de herdar a CC BY-NC-SA do Shadertoy, a Prosperity da LYGIA ou a vedação do The Book of Shaders (`../README.md`, seção 4, itens 1 e 1.1).
>
> **Origem.** DECIDIDO em 10.11.2026, pelo condutor, Matheus Castro Oliveira de Luna Garcia (`../../estudos/2026-11-10-limitantes-de-design/correcoes/04-L5-L12-LD1-LD8-lacunas.md`, L8). As licenças foram lidas na fonte em 10.11.2026, no commit copiado, e **se releem no dia do uso** (`../README.md`, seção 3.2).
>
> **Estado.** Os trechos compilam em WebGL 1 (GLSL ES 1.00) e em WebGL 2 (GLSL ES 3.00), sozinhos e todos juntos, e as contas com valor conhecido saem certas: `node producao/ferramentas/conferir-glsl.mjs`, 30 de 30 em 10.11.2026, no Chrome sem janela (o SwiftShader). A conferência é de correção; o custo de cada efeito se mede no site, pela régua dos quadros (`../../esteira/09-movimento.md`, seção 15.5, item 6).

## 1. Os trechos

| Arquivo | O que faz | Origem | Licença | Pede antes |
|---|---|---|---|---|
| `comum.glsl` | As funções auxiliares dos ruídos (`mod289`, `mod7`, `permute`, `taylorInvSqrt`, `fade`), uma vez cada, com guarda (`ATLAS_GLSL_COMUM`): incluir duas vezes não quebra | `stegu/webgl-noise@22434e0`, reunidas dos sete arquivos de ruído (iguais nos sete) | MIT [V: o LICENSE] | — |
| `ruido-simplex.glsl` | O ruído simplex 2D, 3D e 4D, sem textura: `snoise(vec2)`, `snoise(vec3)`, `snoise(vec4)`, de -1 a 1 | `stegu/webgl-noise@22434e0` (o clone mantido do `ashima/webgl-noise`), © 2011 Ashima Arts | MIT [V: o LICENSE] | `comum` |
| `ruido-classico.glsl` | O Perlin clássico 2D e 3D e a variante periódica: `cnoise`, `pnoise` | `stegu/webgl-noise@22434e0`, © 2011-2016 Stefan Gustavson | MIT [V: o LICENSE] | `comum` |
| `ruido-celular.glsl` | O ruído celular (Worley) 2D e 3D: `cellular(vec2)`, `cellular(vec3)`, com F1 e F2 | `stegu/webgl-noise@22434e0`, © Stefan Gustavson | MIT [V: o LICENSE] | `comum` |
| `ruido-psrd.glsl` | O ruído simplex periódico e girável de 2022, com a derivada: `psrdnoise(vec2 …)` e `psrdnoise(vec3 …)` | `stegu/psrdnoise@419175a`, © 2021 Stefan Gustavson e Ian McEwan | MIT no cabeçalho de cada arquivo e no README. **O repositório não tem arquivo LICENSE** (conferido em 10.11.2026): **a reconferir antes do primeiro uso** [NV quanto ao arquivo] | — |
| `grao-de-filme.glsl` | O grão de filme pelo ruído 3D, que se move melhor que o *hash*: `grain(texCoord, resolution[, frame[, q]])` | `mattdesl/glsl-film-grain@4eea024`, © 2015 Matt DesLauriers | MIT [V: o LICENSE.md]. O README diz "Inspired by Martins Upitis": **a origem do algoritmo se confere antes do primeiro uso** (`../README.md`, seção 4); sem a conferência, vale o `grao-da-casa.glsl` | `comum`, `ruido-simplex`, `ruido-classico` |
| `grao-da-casa.glsl` | O grão da casa: o simplex acima, quantizado a 24 quadros por segundo, com a amplitude de 0,03 a 0,06 pesada pela luminância: `grao(pixel, tempo, escala)`, `aplicarGrao(cor, pixel, tempo)` | Escrito pela casa | A do kit | `comum`, `ruido-simplex` |
| `misturas.glsl` | A multiplicação, a tela, a sobreposição, a luz dura e a luz suave, sem desvio por componente | Escrito pela casa a partir das fórmulas da Compositing and Blending Level 1 do W3C, seção 10.1 (10.1.2, 10.1.3, 10.1.4, 10.1.9 e 10.1.10), lidas em 10.11.2026 | A do kit. O `jamieowen/glsl-blend` (MIT [V]) serviu só de conferência: o README diz que as fórmulas vêm de um artigo de blog, origem não conferida | — |
| `dissolucao.glsl` | A passagem por limiar de ruído, com a borda suave (`smoothstep(t − 0,05, t + 0,05, n)`) e a cor da borda por token; e a forma dura, para a foto de pessoa | Escrito pela casa | A do kit | — (o ruído vem de quem chama) |
| `cor-oklab.glsl` | sRGB, linear e OKLab, ida e volta, e a mistura pelo OKLab, para o degradê e a correção de cor na GPU | Escrito pela casa a partir da conversão publicada na CSS Color 4 (as matrizes do código de exemplo, `conversions.js`, lido em 10.11.2026) | A do kit. **A licença dos trechos de código do W3C se confere antes do primeiro uso** [NV] | — |

Cada arquivo traz no alto a linha de origem (o repositório, o commit, a licença, o que se adaptou e a data) e mantém o aviso de direito autoral do autor; o texto de cada licença está ao lado: `LICENCA-webgl-noise.txt`, `LICENCA-psrdnoise.txt`, `LICENCA-glsl-film-grain.txt`.

**As adaptações** (todas registradas na linha de origem): as funções auxiliares saíram dos ruídos para `comum.glsl`; a linha `#version` saiu (quem monta o shader põe a sua); no `ruido-celular.glsl`, os `#undef` depois de cada função, para as duas caberem no mesmo programa; no `ruido-psrd.glsl`, o `permute` do 3D virou `psrd_permute` (é outro polinômio); no `grao-de-filme.glsl`, sem o glslify (os `#pragma` saíram e as funções são as de `ruido-simplex` e `ruido-classico`).

**Continuam vetados, sem mudança:** o Shadertoy, a LYGIA, o The Book of Shaders, os orbes não comerciais do XorDev e os *ports* sem autor (`../README.md`, seções 4 e 6).

## 2. Como usar no site

1. **Na N5** (o protótipo de risco: `../../01-roteiro-da-sessao.md`, etapa 4), o efeito entra já com estes trechos.
2. **Na N6, item 5,** a cópia vai a `lib/glsl/` do site, com o `LICENCA-<origem>.txt` de cada origem ao lado, a linha de origem no alto de cada arquivo, como veio, e a linha no `decisoes.md` (o trecho, a origem com o commit, a licença relida no dia). Releia a licença no repositório no dia; se mudou, o trecho volta à regra da seção 3 de `../README.md`.
3. **A forma no código:** sem dependência nova, cada trecho vira um módulo de texto, `lib/glsl/<nome>.ts`, com o conteúdo do `.glsl` como veio, cabeçalho incluído: `export const ruidoSimplex = /* glsl */ \`…\`;` (os trechos não têm `` ` `` nem `${`). O carregador de texto do Turbopack (`raw-loader`) é dependência fora da lista (`../../esteira/13-tecnologia-e-estrutura.md`, seção 9).
4. **A montagem:** o fragmento é a concatenação, nesta ordem: a linha `#version` e a `precision`, depois `comum`, os ruídos, os efeitos (`grao-*`, `misturas`, `dissolucao`, `cor-oklab`) e, por último, o `main` do site. Só o que o efeito usa: o compilador do navegador não tira do texto o que não se chama, e cada trecho a mais é tempo de compilação na carga.
5. **A medida:** a régua dos quadros com e sem o efeito, no celular 4× e na mesa, e o pós-processamento pela receita de `../../esteira/09-movimento.md`, seção 15.5, item 6 (um passe só, a densidade limitada, o grão parado com movimento reduzido). Depois de copiar, `node producao/ferramentas/conferir-glsl.mjs --pasta=<a pasta dos .glsl>` confere a cópia, se ela ficou também em `.glsl`.
6. **A pessoa da foto do cliente** nunca recebe o grão, a mistura nem a dissolução com borda: só a forma dura da máscara, na passagem (`../../esteira/09-movimento.md`, seção 15.8).

**A unicidade.** O trecho comum não conta como cópia entre dois sites; a forma do efeito, sim (`../../esteira/19-o-padrao-atlas.md`, seção 7). **Ainda falta** a pasta na fábrica do `npm run unicidade` (`../../base/ferramentas/unicidade.mjs` lê a base, os gestos e as técnicas, e só os `.css`, `.ts` e `.tsx`): até a mudança, o site que guarda os trechos em `lib/glsl/*.ts` pode ver as linhas deles na lista do que é igual a outro site, e a leitura do relatório as desconta à mão.

## 3. Como manter

- **Trecho novo:** só de licença permissiva lida no arquivo do repositório, no commit copiado, ou escrito pela casa sem consulta a código vetado; a linha de origem, a licença ao lado, a linha nesta tabela e um caso em `../../ferramentas/conferir-glsl.mjs`.
- **A conferência:** `node producao/ferramentas/conferir-glsl.mjs` depois de mexer em qualquer trecho (sai com 1 se um não compila ou se uma conta sai fora de 1,5/255).
