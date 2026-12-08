# O ferramental do Claude Code

> **Para que serve.** Diz quais plugins, servidores MCP, conectores e habilidades a produção usa, em que etapa e com que custo. Diz também o que fica fora de um projeto de cliente, e por quê, e o que avaliar depois. Traz os comandos de instalação.
>
> **Quando ler.** Uma vez por máquina e uma vez por projeto, antes da etapa 2. E antes de instalar qualquer ferramenta nova: esta lista se refaz pelo mesmo método.
>
> **Estado.** Levantamento de 08.10.2026, a pedido do usuário ("adicione e busque quais plugins são essenciais e coloque dentro da parte de produção, tanto para design e derivados, como mcps e etc, os que estou usando atualmente, como novos que você acha válido adicionar futuramente"). Seguiu o método da habilidade triagem-ferramental:
> - a existência de cada item foi conferida por busca nesta data;
> - o código das habilidades de terceiros foi lido antes de qualquer recomendação;
> - cada item passou pelo custo, pelo ajuste e pelo risco;
> - os custos de contexto vêm de `claude plugin details`, e as versões, do npm, em 08.10.2026.
>
> Nada foi instalado nem removido: a instalação e a poda são decisões do usuário.
>
> **Atualizado em 03.11.2026:** o MCP do Figma passou de opcional a obrigatório em todo projeto, a pedido do usuário ("adicione o mcp do figma como obrigatorio"): seção 2, com o comando; a conferência do ambiente o acusa como bloqueio (REVISTO em 08.11.2026: opcional, abaixo). O registro, em `../esteira/99-rastreabilidade.md`, seção 12. No mesmo dia, a pedido do usuário ("baixe as habilidades recomendadas e adicione isso ao kit"), quatro habilidades de Emil Kowalski entraram no kit, em `skills/` (seção 2.1), e a taste-skill e as outras doze de Kowalski ficaram fora, lidas (seções 5 e 7); o registro, na seção 13 do mesmo arquivo.
>
> **Atualizado em 08.11.2026, na reforma da esteira** (decisões do condutor, Matheus Castro Oliveira de Luna Garcia: a esteira não limita a criação; instalar programas e acrescentar dependências à lista aprovada está liberado):
> - o MCP do Figma, REVISTO em 08.11.2026, pelo condutor: de obrigatório a opcional, espelho das telas aprovadas (seção 2);
> - a lista de instalação, que o Claude Code instala com o comando mostrado (seção 1.1), com os programas da imagem;
> - o Penpot auto-hospedado, a testar (seção 4);
> - o Impeccable 4.8.0 no lugar do 4.1.0 (seção 6);
> - o plugin Ponytail, desligado durante a produção de sites (seção 5).
>
> O registro da integração, em `../estudos/2026-11-08-integracao-1-processo.md`.

---

## 1. A regra

- **Ferramenta nova** segue a regra de tecnologia (`../esteira/13-tecnologia-e-estrutura.md`, seção 9): o problema declarado, a medição, a privacidade, a licença e o registro.
- **Plugin e servidor MCP local rodam no computador**, com as permissões do usuário. Só entram de fonte verificável: a Anthropic, o fornecedor do serviço ou um repositório mantido. O nome de quem mantém o código vai junto.
- **Conector age com as credenciais do usuário:** o que a conta vê, a ferramenta vê.
- **Versão fixa**, publicada há mais de 7 dias (`13`, seção 10). Nunca `@latest`, que roda na máquina cada publicação nova sem conferência.
- **Nunca entram:**
  - ferramenta que gere imagem por IA para o site fora da exceção marcada, ou que sirva foto de banco de outro domínio: o banco entra por download, como repertório, com a licença registrada (`../esteira/08-imagem-e-fotografia.md`, seções 2.1 e 2.2);
  - ferramenta que intercepte o tráfego do agente;
  - assinatura recorrente sem pedido do usuário;
  - serviço que mande dado do visitante a terceiro.
- **O contexto custa.** Cada plugin soma texto fixo a toda sessão; um gancho de início soma ainda o texto que injeta. O que não serve a uma etapa da produção fica fora do projeto.

### 1.1 · A lista de instalação (DECIDIDO em 08.11.2026, pelo condutor)

**Regra.** O Claude Code instala os programas desta lista, quando a etapa os pede, com o comando mostrado antes ao usuário e registrado no "Estado" do `CLAUDE.md` (no projeto vazio, no relatório, até o `CLAUDE.md` existir). O que pede conta, compra ou senha, o usuário instala, pelo comando que o Claude Code dá, com `!` na frente (a saída fica na conversa). Programa fora da lista entra pela regra da seção 1 e, depois de aprovado, entra na lista.

**Objetivo.** Até 08.11.2026, o Claude Code nunca instalava programa na máquina, e cada ferramenta da direção de arte esperava o usuário. A diretriz de 08.11.2026 liberou a instalação ("instalar programas e acrescentar dependências à lista aprovada está liberado"); o comando mostrado e o registro mantêm a máquina auditável.

| Para quê | O comando | Quem instala |
|---|---|---|
| O servidor de linguagem do `typescript-lsp` | `npm install -g typescript-language-server@6.0.1 typescript@5.9.3` | O Claude Code |
| A leitura de PDF de mais de dez páginas (as normas) | `brew install poppler` | O Claude Code |
| A conferência das fotos recebidas e os formatos à mão (`ferramentas/conferir-fotos.mjs`; `../esteira/08-imagem-e-fotografia.md`, seções 6.2 e 8) | `brew install exiftool vips libavif webp` | O Claude Code |
| O 3D: modelar, renderizar e exportar o `.glb` | `brew install --cask blender` | O Claude Code |
| A ampliação de material de repertório, nunca da foto do cliente, da pessoa nem do lugar dele como prova (`../esteira/08-imagem-e-fotografia.md`, seção 8.1). Opcional | `brew install --cask upscayl` | O Claude Code |
| A ampliação de repertório pela linha de comando, a padrão da esteira (`../esteira/08-imagem-e-fotografia.md`, seção 8.1): o **Real-ESRGAN** (`realesrgan-ncnn-vulkan`, MIT; os modelos, BSD-3-Clause). Nunca a foto do cliente, a pessoa nem o lugar dele como prova | `mkdir -p ~/Ferramentas/realesrgan && cd ~/Ferramentas/realesrgan && curl -LO https://github.com/xinntao/Real-ESRGAN/releases/download/v0.2.5.0/realesrgan-ncnn-vulkan-20220424-macos.zip && shasum -a 256 realesrgan-ncnn-vulkan-20220424-macos.zip && unzip -o realesrgan-ncnn-vulkan-20220424-macos.zip && chmod u+x realesrgan-ncnn-vulkan` (o SHA-256 tem de ser `e0ad05580abfeb25f8d8fb55aaf7bedf552c375b5b4d9bd3c8d59764d2cc333a`). Uso: `~/Ferramentas/realesrgan/realesrgan-ncnn-vulkan -i <entrada> -o <saída>.png -n realesrgan-x4plus` | O Claude Code |
| A qualidade medida do preparo das fotos (`../base/ferramentas/preparar-fotos.mjs`; `../esteira/08-imagem-e-fotografia.md`, seção 8): o **SSIMULACRA 2** (BSD-3-Clause), que vem nas ferramentas do libjxl | `brew install jpeg-xl` (o binário `ssimulacra2`) | O Claude Code |
| O recorte de contorno da foto do cliente, pelo Vision do macOS 14 ou mais (`ferramentas/recortar-contorno.mjs`, motor padrão; `../esteira/08-imagem-e-fotografia.md`, seção 5.1): o `swiftc` das ferramentas de linha de comando da Apple, que compila o `mascara-vision.swift` uma vez. Sem modelo a baixar: o Vision é do sistema (desde 10.11.2026, pelo condutor) | `xcode-select --install` (abre a janela da Apple; já instalado onde o `swift --version` responde) | O Claude Code, com o comando mostrado |
| O recorte de contorno pelo BiRefNet local, a alternativa para o cabelo e a borda fina, ou fora do macOS (`ferramentas/recortar-contorno.mjs --motor=birefnet`): o **rembg** (MIT; programa de Python, fora do `package.json`). Opcional. Os pesos do `birefnet-portrait` têm licença própria, relida na página do modelo no dia (MIT, a conferir); o modelo padrão do rembg, o `bria-rmbg`, pede licença paga para uso comercial e fica fora (a ferramenta o recusa). A ferramenta não instala o programa nem baixa o modelo: o modelo se baixa à parte, uma vez, com a rede liberada (desde 10.11.2026, pelo condutor) | `pipx install "rembg[cpu,cli]"` (o README do rembg, lido em 10.11.2026: `pip install "rembg[cpu,cli]"`); depois, o modelo: `rembg d birefnet-portrait` (a sintaxe do `d` se confere em `rembg d --help`; o modelo vai a `~/.rembg/models/`) | O Claude Code, com o comando mostrado e a licença dos pesos relida no dia |
| Os vídeos das capturas (`ferramentas/fotografar.mjs --video`; `../qualidade/11-design-e-anti-ia.md`, seção 11.3): o ffmpeg do Playwright, que o `recordVideo` pede | `npx playwright install ffmpeg`, na raiz do site, depois do `npm ci` (vai para o cache do Playwright, fora do projeto) | O Claude Code |
| O navegador do júri (`ferramentas/fotografar.mjs --navegador=webkit\|firefox`; `../qualidade/14-ciclo-de-qa.md`, seção 4, item 10; desde 10.11.2026): o WebKit e o Firefox do Playwright, de ~300 MiB cada, no cache do Playwright. O WebKit do Playwright não é o Safari: a conferência no Safari do Mac continua de pessoa. Medido em 10.11.2026, no macOS 27.2: o WebKit 2370 abre e captura; o Firefox 157.0 (Playwright 1.64.0) não abre nem num script mínimo ("Could not find profile folder"), e, até a correção, o Firefox se confere por pessoa | `npx playwright install webkit firefox`, na raiz do site, depois do `npm ci` | O Claude Code |
| O preparo do vídeo do site (`../esteira/08-imagem-e-fotografia.md`, seção 9, "O preparo"; desde 10.11.2026, pelo condutor): o **ffmpeg** completo, com o SVT-AV1 e o x264 (o do Playwright não codifica AV1 nem H.264). O programa é GPL-3.0 e roda na máquina; só o arquivo que ele grava vai ao site | `brew install ffmpeg` (a fórmula 9.0.2, conferida em 10.11.2026, depende do `svt-av1` e do `x264`) | O Claude Code |
| A animação interativa (Rive), a cena 3D de estudo (Spline), o protótipo de interação (Principle), o Substance 3D (Creative Cloud) e o Keyshape | `brew install --cask rive`; `brew install --cask spline`; `brew install --cask principle`; `brew install --cask adobe-creative-cloud`; o Keyshape, pela Mac App Store | **O usuário:** pedem conta ou compra |

No Linux, os pacotes da imagem (`libimage-exiftool-perl`, `libavif-bin`, `webp`) não foram conferidos [NV]. A lista cresce pela regra da seção 1, e as dependências do site seguem outra lista, a de `../esteira/13-tecnologia-e-estrutura.md`, seção 10.0.

**Os três de 08.11.2026, conferidos na fonte e instalados nesta máquina** (o macOS 27.2 num Apple M2, Homebrew 7.0.10; `../estudos/2026-11-08-integracao-5-codigo.md`) [V]:
- **O Real-ESRGAN:** o arquivo é o da versão 0.2.5.0 do repositório oficial (https://github.com/xinntao/Real-ESRGAN/releases/tag/v0.2.5.0; 51.817.124 bytes; o GitHub não publica o resumo, e o SHA-256 acima é o desta descarga). O binário é universal (arm64 e x86_64, pelo `file`), com os modelos `realesrgan-x4plus`, `realesrgan-x4plus-anime` e `realesr-animevideov3` ao lado. Ampliou a imagem de exemplo do próprio zip de 220 para 880 px em 4,2 s, pela GPU (Metal, pelo Vulkan). A licença: o `Real-ESRGAN-ncnn-vulkan` é MIT ("Copyright (c) 2021 Xintao Wang"), e o `Real-ESRGAN`, dos modelos, BSD-3-Clause, lidas em 08.11.2026. **Nunca desligue o Gatekeeper** (o `sudo spctl --master-disable` que o `README_macos.md` do zip sugere): se o macOS recusar o binário, Ajustes do Sistema → Privacidade e Segurança → "Abrir mesmo assim", só para ele. Nenhum pacote do Homebrew o traz (`brew search` em 08.11.2026).
- **O SSIMULACRA 2:** não há fórmula própria no Homebrew (`brew info ssimulacra2`: "No available formula", 08.11.2026). A fórmula `jpeg-xl` (0.12.0) compila o libjxl com `-DJPEGXL_ENABLE_DEVTOOLS=ON` e instala o `ssimulacra2` em `/opt/homebrew/bin` (lido na fórmula, https://github.com/Homebrew/homebrew-core/blob/HEAD/Formula/j/jpeg-xl.rb). Conferido: a imagem contra ela mesma dá 100; contra a cópia em JPEG de qualidade 20, 60,8. O `preparar-fotos` o acha pelo nome e passa a escolher a qualidade pela medida. A compilação do repositório da Cloudinary (https://github.com/cloudinary/ssimulacra2, com o `cmake` e o `ninja`) fica como reserva, sem teste.
- **O ffmpeg do Playwright:** 1,4 MiB, em `~/Library/Caches/ms-playwright/ffmpeg-1013`, pelo Playwright 1.64.0 do site; com ele, o `fotografar --video` gravou a rolagem do Início a 1440 px (2,3 MB em WebM).

---

## 2. O conjunto da produção: instalar em todo projeto

| Item | O que faz na produção | Etapas | Custo fixo por sessão | Código de |
|---|---|---|---|---|
| **Playwright MCP** (`@playwright/mcp` 0.0.83, configurado direto) | O navegador do agente: abre o site, clica, preenche, captura, lê o console e a rede. Serve à exploração e ao ataque a falhas (`../qualidade/12-ataque-a-falhas.md`); a régua e as capturas para aprovar usam a biblioteca do Playwright, pelas ferramentas do site | 4, 6, 7, 11 | ~0 (as ferramentas carregam sob demanda) | Microsoft |
| **context7** (plugin) | A documentação atual das bibliotecas: Tailwind 4, Motion, shadcn, React 19, Playwright. No Next, vale antes a documentação que vem no pacote, da versão instalada (`node_modules/next/dist/docs/`) | 6 | ~0 | Upstash. Servidor remoto: as perguntas vão ao serviço da Upstash, o código não |
| **frontend-design** (plugin) | A direção visual contra o padrão de IA: o tema do ramo, a tipografia com propósito, a contenção. Complementa `../esteira/04-direcao-de-arte.md` e `../esteira/11-anti-ia.md`; não os substitui, e o briefing vence | 4, 6 | ~80 tokens | Anthropic |
| **security-guidance** (plugin) | Três camadas:<br>- o aviso imediato, ao editar, de cerca de 25 padrões perigosos, como o segredo no código e o `innerHTML` cru;<br>- a revisão do diff por um modelo ao fim de cada turno;<br>- a revisão do commit.<br><br>Serve sobretudo aos módulos (o formulário, a Agenda e o painel) | 6, 7 | 0 (ganchos) | Anthropic. As revisões por modelo gastam uso da conta a cada turno; `ENABLE_STOP_REVIEW=0` desliga a do fim de turno |
| **typescript-lsp** (plugin) | O erro de tipo e a navegação pelo código enquanto se edita | 6 | 0 | Anthropic. **Exige o `typescript-language-server`** na máquina: sem ele, o plugin não faz nada, e a conferência do ambiente o acusa |
| **MCP do Figma** (servidor remoto oficial, `https://mcp.figma.com/mcp`, configurado direto). **Opcional desde 08.11.2026** (REVISTO em 08.11.2026, pelo condutor; era obrigatório desde 03.11.2026): no plano Starter, "3 total Figma Design and Figma Sites files" (https://help.figma.com/hc/en-us/articles/13838684089751) e "20 tool calls / month" no MCP (https://www.figma.com/pricing/) | O espelho das telas-chave já aprovadas (etapa 4), para o condutor comentar, se ele quiser; e a leitura de um desenho que o cliente traga (`../01-roteiro-da-sessao.md`). As telas-chave e o caderno da direção se fazem em HTML e CSS no Chrome, com os tokens do site (`../esteira/04-direcao-de-arte.md`, passo 6.1), e o Penpot auto-hospedado é o apoio do desenho livre (seção 4). O Figma nunca recebe a página da base repintada | 4 | ~0 (as ferramentas carregam sob demanda) | Figma. Servidor remoto: age com a conta do Figma de quem autenticou e lê todo arquivo que ela vê; as fotos levadas a ele vão a um servidor de terceiro. Remoto, não tem versão a fixar |

**O Playwright MCP vai configurado direto, e não pelo plugin.** O plugin `playwright` inicia `npx @playwright/mcp@latest`, sem versão fixa. Configurado direto, a versão fica fixa, e entram duas opções:
- **`--headless`:** a janela visível deixava o mouse físico de quem está na máquina entrar nos testes de hover (achado de 03.10.2026);
- **`--isolated`:** cada sessão abre sem o perfil da anterior.

**Antes, a conferência:** `node producao/ferramentas/conferir-ambiente.mjs`, na raiz do projeto, diz o que falta nesta máquina e neste projeto, com o comando de cada item. O que é da máquina e está na lista de instalação (o `typescript-language-server`, o `poppler`, os programas da imagem), o Claude Code instala, com o comando mostrado e registrado (seção 1.1); o resto, o usuário instala, no próprio Claude Code, com `!` na frente do comando, para a saída ficar na conversa.

**Comandos.** Use uma linha por comando: funcionam no zsh, no bash e no fish.

```bash
# Uma vez por máquina: o servidor de linguagem do typescript-lsp e a leitura de PDF de mais de dez páginas (as normas)
npm install -g typescript-language-server@6.0.1 typescript@5.9.3
brew install poppler
# A imagem (desde 08.11.2026): a conferência do recebimento e os formatos à mão
brew install exiftool vips libavif webp
# Opcional, para ampliar material de repertório (nunca a foto do cliente): o Upscayl, com janela
brew install --cask upscayl

# Uma vez por projeto, na raiz do site. Gravam em .claude/settings.json e em .mcp.json, que vão para o git
claude plugin install context7@claude-plugins-official --scope project
claude plugin install frontend-design@claude-plugins-official --scope project
claude plugin install security-guidance@claude-plugins-official --scope project
claude plugin install typescript-lsp@claude-plugins-official --scope project
claude mcp add --scope project playwright -- npx -y @playwright/mcp@0.0.83 --headless --isolated --output-dir .playwright-mcp
# Opcional (o espelho das telas aprovadas, se o condutor quiser comentar no Figma)
claude mcp add --scope project --transport http figma https://mcp.figma.com/mcp
```

**Nenhum item desta seção bloqueia a direção de arte** (REVISTO em 08.11.2026, pelo condutor): o Figma e o Penpot são espelhos opcionais, e o que a direção exige (o Chrome e o Playwright) já está na conferência do ambiente. A conferência do ambiente (`../ferramentas/conferir-ambiente.mjs`) o mostra como opcional e não sai com código 1 sem ele (corrigida em 08.11.2026, na integração 5). Se o condutor quiser o espelho, depois de gravado, na sessão seguinte: `/mcp`, escolher `figma`, **Authenticate** e aprovar no navegador; a conferência não vê a autenticação, só a configuração. O comando e o endereço são os da documentação do Figma (https://developers.figma.com/docs/figma-mcp-server/remote-server-installation, consultada em 03.11.2026). Se a conta já tiver o Figma por um plugin de escopo de usuário (por exemplo, `plugin:design:figma`), as ferramentas aparecem em dobro: desabilite uma das cópias. Antes de usar as ferramentas de escrita no Figma (`use_figma`, `generate_figma_design`), carregue as habilidades que o próprio servidor indica (`/figma-use`, `/figma-generate-design`, `/figma-design-to-code`).

O exiftool e o `vips` servem à conferência dos originais no dia em que chegam (`ferramentas/conferir-fotos.mjs`), e o `avifenc` e o `cwebp`, à comparação dos formatos à mão; nenhum vai ao site publicado. O TypeScript global acompanha a versão da base (`../base/package.json`). O `poppler` é o que o Read do Claude Code usa para abrir um PDF por páginas: sem ele, o Código de Ética Odontológica, de mais de dez páginas, não abriu no teste de 08.10.2026; a conferência do ambiente o acusa (`commands/normas.md`). Depois, abra a sessão de novo, ou use `/reload-plugins`, e aprove o servidor do `.mcp.json` quando o Claude Code perguntar. O mercado `claude-plugins-official` é o oficial da Anthropic e não precisa de registro. As capturas automáticas do MCP ficam em `.playwright-mcp/`, fora do git (`../base/.gitignore`).

### 2.1 · As habilidades da produção (desde 03.11.2026)

Ficam em `skills/` e o `novo-site` as copia para `.claude/skills/` do site; não se instalam por `npx skills@latest` (versão fixa, seção 1). São a cópia fiel do commit `f1090be` (02.11.2026) de `github.com/emilkowalski/skill` (MIT, Emil Kowalski; a licença, `LICENCA-emilkowalski.txt`, ao lado de cada uma), lida inteira em 03.11.2026, sem gancho, script nem chamada de rede. A única mudança é **uma nota de precedência** logo depois do cabeçalho: em conflito, vence o kit (`../esteira/09-movimento.md`, `15-desempenho.md`, `16-acessibilidade.md`; as bibliotecas de movimento da lista aprovada, `../esteira/13-tecnologia-e-estrutura.md`, seção 10.0; nenhuma dependência fora dela sem pedido). A nota foi revista em 08.11.2026, com a lista aprovada.

| Habilidade | O que faz na produção | Etapas | Dispara | Custo fixo por sessão |
|---|---|---|---|---|
| **animation-performance** | Acha a causa quando a régua dos quadros reprova: a propriedade que pinta, o estilo escrito a cada quadro, a variável herdada, o desfoque, o `will-change` | 6, 7 | Sozinha, pela descrição | ~200 tokens (800 caracteres) |
| **break-ui** | Testa cada tela com o pior caso dos dados do cliente (o nome longo, o preço, o horário partido, a lista vazia, 320 px, zoom de 200%) e relata antes de corrigir | 6, 7 | Sozinha, pela descrição | ~130 tokens (517 caracteres) |
| **review-animations** | A segunda opinião sobre o movimento, depois da régua e do `/verificar` | 7 | Só pelo nome (`/review-animations`) | ~0 (`disable-model-invocation`) |
| **prototype** | De três a cinco variantes divergentes de uma peça, atrás de um seletor, numa rota descartável, antes do caderno da direção aprovado: serve às rotas, aos style tiles e ao protótipo de movimento da etapa 4. Na direção, o momento segue a duração do roteiro, e não os 300 ms da interface, e a variante usa os tokens da rota, nunca o "restrained default look" (a nota de precedência, desde 10.11.2026) | 4 | Pelo nome (`/prototype`) ou lido como procedimento pelo `/direcao-de-arte`, na N3 e na N5 (desde 10.11.2026, F5 e G14) | ~0 (`disable-model-invocation`) |

Os custos são estimativa pela contagem de caracteres da descrição (cerca de quatro por token), não medida pelo `/context`. **Na atualização:** relê-se o repositório, copia-se o commit novo à mão, conserva-se a nota de precedência e registra-se aqui.

**Na atualização:** a versão do Playwright MCP sobe como dependência, pela regra de `13`, seção 10, e a desta tabela muda junto. Os plugins se atualizam pelo próprio Claude Code.

---

## 3. As permissões

**O que a sessão pede, e por quê.** Diga ao usuário logo no começo (`novo-site.md`, "Antes de tudo"):
- **rodar fora do sandbox** o que usa a rede (o `npm ci`, as fontes, o mapa do bairro, a instalação dos programas da seção 1.1) e o que abre o Chrome (a régua, as capturas, as fotos, a exportação do caderno da direção): com o sandbox ligado, o Chrome não abre e a rede falha;
- **no repositório do Atlas,** escrever na pasta nova do site, fora do repositório;
- **na primeira sessão depois do ferramental,** aprovar o `.claude/settings.json` (os plugins) e o `.mcp.json` (o Playwright MCP), que o Claude Code mostra ao abrir o projeto.

**A lista de rotina, opcional.** Para o Claude Code não perguntar a cada build, o usuário pode autorizar de uma vez os comandos de rotina do site. Ofereça-a; grave-a só com o sim dele, acrescentada ao que o arquivo já tiver: em `.claude/settings.json`, para valer para os sócios, ou em `.claude/settings.local.json`, só nesta máquina, fora do git.

```json
{
  "permissions": {
    "allow": [
      "Bash(npm test *)",
      "Bash(npm run build *)",
      "Bash(npm run regua *)",
      "Bash(npm run pronto *)",
      "Bash(npm run termos *)",
      "Bash(npm run paleta *)",
      "Bash(node ferramentas/exportar-direcao.mjs *)",
      "Bash(node producao/qualidade/regua/conferir-escala.mjs *)",
      "Bash(node producao/ferramentas/conferir-ambiente.mjs *)"
    ]
  }
}
```

- **A sintaxe:** `Bash(npm run build *)` vale para `npm run build` e para as variações dele; o `*` no fim, depois de um espaço, também cobre o comando sozinho. É a regra da documentação do Claude Code (https://code.claude.com/docs/en/permissions, "Wildcard patterns").
- **Fica de fora, de propósito:**
  - o `npm ci` e o `npm install`, que instalam;
  - o `git commit` e o `git push`;
  - a publicação;
  - o `rm`.

  Cada um continua perguntando.
- **A lista não desliga o sandbox:** ela tira a pergunta do comando, e o que precisa de rede ou do Chrome ainda roda fora dele.

---

## 4. Opcional, por etapa

| Item | Quando | Por que não está na seção 2 |
|---|---|---|
| **chrome-devtools-mcp** (plugin; Google, 1.9.0, versão fixa) | Quando a régua acusa o travamento (ou, no site do Atlas, uma regressão de desempenho) e é preciso achar a causa: o rastro de carregamento com o diagnóstico do LCP, do CLS e da interação | Custa ~806 tokens em toda sessão. O Lighthouse do método segue pela linha de comando (`../qualidade/08-desempenho.md`, seção 3): o deste plugin roda noutra versão e noutra configuração, e o número dele não se compara aos do método |
| **Conector do Google Drive** (claude.ai) | O cliente compartilhou fotos ou logotipo por uma pasta do Drive; o material vai para `material/`, fora do git | Lê todo o Drive da conta |
| **Conector do GitHits** (claude.ai) | Antes de uma dependência entrar ou subir de versão: as vulnerabilidades, as mudanças entre versões e a revisão da atualização (`13`, seção 10; a atualização em ondas, `../esteira/18-publicacao-e-manutencao.md`) | Só nessas horas |
| **Habilidade verificacao-fontes** (da conta) | Etapa 3 e a conformidade: a norma na fonte primária (`../esteira/17-conformidade-e-normas.md`) | Já está na conta; não se instala no projeto |
| **Habilidade deep-research** (da conta) | O nicho novo (`../00-do-pedido-ao-site.md`, seção 3), a inspiração e o quadro de referências da direção (`../esteira/12-inspiracao-e-referencias.md`; `../esteira/22-repertorio.md`) | Idem |
| **Habilidade triagem-ferramental** (da conta) | Antes de qualquer ferramenta nova, e para refazer esta lista | Idem |
| **Penpot auto-hospedado** (licença "Mozilla Public License, v. 2.0", https://github.com/penpot/penpot; pelo `docker compose` da documentação oficial, https://help.penpot.app/technical-guide/getting-started/docker/). **A testar** (08.11.2026) | Na direção de arte (etapa 4), quando a rota pede desenho livre (uma colagem, um recorte de foto, a peça-assinatura) ou o condutor quer mexer à mão: exporta em PNG, SVG e PDF, e tem um MCP oficial e gratuito (https://penpot.app/penpot-mcp-server) | **A testar pelo protocolo abaixo** (desde 10.11.2026, pelo condutor; G7 e F1); o resultado de cada passo vem para cá, com a data. Local, sem conta de terceiro: as fotos do cliente não saem da máquina. Até o veredito, a prancha livre da N3 se faz em SVG livre, sem programa novo, e a anotação do condutor, no PDF do caderno anotado (`../esteira/04-direcao-de-arte.md`, passos 6.1 e 6.4). A via das telas-chave continua o HTML e o CSS no Chrome, com os tokens do site |
| **Figma, as ferramentas de movimento, de shader e de imagem** (servidor remoto oficial; lidas na documentação em 10.11.2026, https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/). **A testar** (desde 10.11.2026, pelo condutor; F2), com material sem o rosto, o corpo nem o lugar do cliente | `get_motion_context`: devolve os quadros-chave de um nó animado no Figma, com as curvas, e o trecho em `@keyframes` e em Motion; serve quando o condutor anima à mão um momento e quer o roteiro de movimento lido sem retradução (o valor entra em `app/movimento.css` pelos tokens, nunca a curva escrita no componente: `../qualidade/11-design-e-anti-ia.md`, seção 12, item 15). `create_shader`, `update_shader` e `get_shader`: o shader de preenchimento ou de efeito na conta, com a habilidade `figma-shaders` e o `planKey` do `whoami`; serve à exploração da luz, do grão e da matéria na N3. O "runtime de shader" que o `get_design_context` devolve é código de terceiro: não entra no site sem a licença lida e o registro do catálogo (`../componentes/README.md`); o shader do site se escreve no motor próprio, pela receita de `../esteira/09-movimento.md`. `export_video` (na lista de ferramentas do servidor nesta máquina, em 10.11.2026; a página lida não o descreve [NV]): a exportação de um protótipo em vídeo para o caderno, a conferir no teste. `generate_image`: gera imagem por IA e gasta os créditos de IA do plano; **fica fora** do site (`../esteira/08-imagem-e-fotografia.md`, seção 2.1) e do caderno, e nunca leva foto do cliente | **O teste:** um arquivo de rascunho, com o repertório de banco e as texturas de `material/repertorio/`; um momento animado à mão e lido por `get_motion_context`; um shader de luz recriado no motor próprio; o tempo e as chamadas gastas, contra o limite do plano Starter (seção 2). **O resultado vem para cá, com a data.** As fotos do cliente não vão ao Figma sem a autorização dele (servidor de terceiro). O plano pago: pendente de decisão dos sócios (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`); até lá, o Starter, e nenhuma assinatura recorrente sem pedido do usuário (seção 1) |
| **Refcat** (refcat.app; servidor MCP remoto, `https://mcp.refcat.app/mcp`, com chave de API; lido em 10.11.2026) [V] | Os fluxos do ofício (agendar, confirmar, o estado vazio, o e-mail de confirmação) e as referências de detalhe de `../esteira/12-inspiracao-e-referencias.md`, seção 6.1, item 2, a partir de telas, fluxos e e-mails de produtos reais, com o aplicativo, o fluxo e a data da captura em cada resultado (desde 10.11.2026, pelo condutor; G5). Não é catálogo de premiados. Cita-se o aplicativo, o fluxo e a data | **Em espera: pede conta** (a chave de API, mesmo no plano Free: uma chave, 30 pedidos por minuto, 2.000 itens por dia) e, no Pro, assinatura (US$ 10 por mês). Pendente de decisão dos sócios (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`); até lá, os fluxos se estudam pelo repertório (`../esteira/22-repertorio.md`, seção 9) e pela ferramenta de estudo (`../ferramentas/estudar-referencia.mjs`). Se entrar: a chave só com `catalog:read`, **nunca `generation:write`** (o `generate_screen` gera imagem por IA e gasta cota paga), e a pergunta sem dado do cliente |
| **Exa** (servidor MCP de busca) | A pesquisa de referências e de fontes, em subagente, como no estudo de percepção premium (`../estudos/2026-11-10-percepcao-premium/`; desde 10.11.2026, G5) | **Em espera: pede conta** (a chave de API). Pendente de decisão dos sócios (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`), depois da triagem (a conta, o custo, os termos); até lá, a pesquisa pelas buscas do próprio Claude Code e pela habilidade deep-research. Se entrar: a pergunta sem dado do cliente |

**O protocolo de teste do Penpot** (desde 10.11.2026, pelo condutor; G7). O resultado de cada passo se registra aqui, com a data; não executado até 10.11.2026:
1. **Subir local:** o `docker compose` da documentação oficial (https://help.penpot.app/technical-guide/getting-started/docker/), na versão fixa do dia, publicada há mais de 7 dias (seção 1). A conferência do ambiente o mostra como opcional, pelo endereço 127.0.0.1:9001 (`../ferramentas/conferir-ambiente.mjs`).
2. **O MCP local:** `npx @penpot/mcp@<versão fixa, a mesma do Penpot>` (a documentação usa `@stable` e `@latest`, que o kit não aceita: seção 1), o plugin por `http://localhost:4400/manifest.json` e o cliente MCP em `http://localhost:4401/mcp` (https://help.penpot.app/mcp/, lido em 10.11.2026) [V]. As ferramentas descritas: `execute_code`, `high_level_overview`, `penpot_api_info`, `export_shape` (PNG e SVG) e `import_image` [V].
3. **A prova, sem foto do cliente:** importar três imagens do repertório licenciado; compor uma prancha de 1440 × 900 fora da grade (`../esteira/04-direcao-de-arte.md`, passo 6.1); o agente lê a prancha (`high_level_overview`), cria um quadro com as cores do `app/identidade.css` (`execute_code`) e exporta em PNG e SVG (`export_shape`); o SVG entra no caderno HTML.
4. **O comentário:** o condutor comenta a prancha no Penpot; confere-se se o agente lê o comentário pela API dos plugins [NV: não conferido na documentação].
5. **O veredito:** "adotado" (a prancha livre passa por ele), "adotado sem o MCP" ou "recusado", com o motivo. Recusado, a prancha fica em SVG livre; o espelho de design pago (o Figma) é pendente de decisão dos sócios (`../estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`).

---

## 5. Fora do projeto de cliente

| Item | Por que fica fora |
|---|---|
| **superpowers** (plugin; código de `obra/superpowers`; ~840 tokens, mais o texto que o gancho de início injeta) | O processo dele (uma habilidade antes de qualquer resposta, o brainstorm, o plano) concorre com o roteiro do kit, que manda seguir os documentos e não improvisar processo (`novo-site.md`) |
| **code-review** (plugin; Anthropic; ~22 tokens) | Revisa um *pull request* do GitHub, pelo `gh pr`; a produção não usa *pull request*. A revisão de segurança fica com o security-guidance, e a de qualidade, com o `/verificar` |
| **feature-dev** (~240 tokens) e **code-simplifier** (~66) | Repetem o roteiro e as receitas de `../04-construcao.md` |
| **skill-creator** (~114) e **claude-md-management** (~177) | Servem à manutenção do kit e dos `CLAUDE.md` do Atlas, não a um site |
| **ponytail** (~641 tokens, mais ganchos) | **DESLIGADO durante a produção de sites** (DECIDIDO em 08.11.2026, pelo condutor; abaixo). Liga-se só em trabalho de código puro |
| **Servidor MCP `magicui`** (`.mcp.json` do Atlas: `npx -y @magicuidesign/mcp@latest`) | Não tem versão fixa: cada publicação nova roda na máquina. E é um catálogo de componentes animados, o "enfeite de catálogo" que `../esteira/09-movimento.md`, seção 6, veda. |
| **liquid-glass** (`stormaref-skills`, MIT, de Aref Azizian; lida em 08.10.2026) | É a receita do vidro, com diretiva em Angular, e pede ao fundo "brilhos radiais em violeta, rosa e ciano": a marca C6 de `../esteira/11-anti-ia.md`. Serve ao vidro do site do Atlas (decisão de 01.10.2026), não a cliente |
| **apple-design-skill** (`apple-design-skill-marketplace`) | Está habilitada no `.claude/settings.json` do Atlas, mas sem instalação nem mercado registrado, e a busca de 08.10.2026 não achou pacote com esse nome. Sem leitura, não entra |
| **As outras doze habilidades de Emil Kowalski** (`emilkowalski/skill`, commit `f1090be`, lidas em 03.11.2026) | **remove-animations** apaga as passivas, o ambiente e a contagem que `../esteira/09-movimento.md`, seções 13 e 14, exigem, e edita o código; **emil-design-eng** e **animate** repetem a `09` com outros valores e importam do `framer-motion`, fora da lista aprovada (`../esteira/13-tecnologia-e-estrutura.md`, seção 10.0); **pick-ui-library** e **ask-sonner** levam a Sonner, cmdk, input-otp e next-themes, vedados (`../componentes/README.md`); **improve-animations** tem planos e subagentes próprios, que concorrem com o roteiro; **apple-design** recomenda a fonte do sistema como voz e o vidro de 20 px (T4, T11 e C10 de `../esteira/11-anti-ia.md`), e a Apple deixou de ser referência dos sites de cliente em 08.11.2026: fica como leitura de estudo; **find-animation-opportunities** puxa para menos movimento, contra as seções 13 e 14; **mobile-native** e **animation-vocabulary** custam contexto sem ganho sobre o kit; **animate-expo** e **write-swift** são de React Native e Swift |
| **taste-skill** (`Leonxlnx/taste-skill`, MIT, commit `12af471`, lida em 03.11.2026) | Veda o kit em pontos que bloqueiam: aceita imagem gerada por IA e foto de banco servida por `picsum.photos` (contra `../esteira/08-imagem-e-fotografia.md`); impõe dez passos próprios ("Adopt it. Do not blend it"), que concorrem com o roteiro e com o `identidade.md`; sorteia a direção, a paleta e as seções de um catálogo (contra `04`, "a identidade sai do assunto", e `20`); proíbe degradê, brilho e vidro (contra as camadas de `00-principios.md`); manda entrada animada em toda seção (contra `09`, seção 5, item 13); carrega fontes e scripts de CDN. Os arquivos não se copiam: a lista de marcas do kit já cobre quase toda a deles, e o resto a contraria (os filetes, o degradê, o vidro, a palavra destacada). Duas marcas que faltavam e não conflitam entraram em `../esteira/11-anti-ia.md`: K7 e K8 (03.11.2026) |
| **Conectores Gmail e Google Calendar** | Agem para fora, em nome do usuário. Nenhuma etapa manda mensagem nem marca compromisso pelo agente |
| **Conectores Canva, Notion, Claude Docs, PubMed, Spotify e Strava** | Nenhuma etapa os usa: o site leva foto real e desenho em código, e os documentos moram no repositório |

**O Ponytail, desligado durante a produção de sites** (DECIDIDO em 08.11.2026, pelo condutor, Matheus Castro Oliveira de Luna Garcia; desligado nesta sessão, no mesmo dia, a pedido dele).
- **Regra.** O plugin Ponytail (o modo "lazy senior dev", com regras como "The best code is the code never written" e "Deletion beats addition") fica **desligado** em toda sessão de produção de site: a direção de arte, a construção, o polimento, a avaliação, as rodadas e a manutenção. Liga-se só em trabalho de código puro, sem direção de arte: uma ferramenta do kit, um teste, o conserto de um defeito.
- **Objetivo.** As regras dele empurram para a retirada, e a diretriz de 08.11.2026 diz o contrário: a esteira não limita a criação, e não basta retirar; o que se retira é substituído por algo que eleve o que fica (`../esteira/00-principios.md`, seção 7.1). O site da Andreia Meireles saiu "liso, enxuto, sem atrativo" (`../estudos/2026-11-08-por-que-o-site-saiu-simples.md`).
- **Como fazer.** Pelo gerenciador de plugins do Claude Code (`/plugin`): desabilite o Ponytail antes da sessão de produção e, se quiser, habilite-o só na sessão de código puro. Ele foi instalado pelo usuário em 08.10.2026 e não entra no `.claude/settings.json` do projeto.
- **Como conferir.** No começo da sessão de produção, o `/plugin` mostra o Ponytail desabilitado; a sessão de código puro em que ele foi ligado fica registrada no "Estado".

**No repositório do Atlas**, a poda é decisão dos sócios, porque o `.claude/settings.json` e o `.mcp.json` são compartilhados. Em 08.10.2026, havia:
- **quatro plugins habilitados em dobro**, pelos dois mercados: `frontend-design`, `skill-creator`, `playwright` e `code-simplifier`, cada um em `@claude-plugins-official` e em `@anthropic-plugin-directory`. Só uma das cópias está instalada; a outra gera o aviso de "habilitado e não instalado";
- **o `typescript-lsp` sem o `typescript-language-server`;**
- **o `chrome-devtools-mcp` instalado com um aviso:** os pacotes que ele lista não foram instalados, porque o `package.json` dele usa `overrides`;
- **o `.claude/launch.json` apontando para o site legado** de 23.08 (`python3 -m http.server 8899 site`).

---

## 6. Para avaliar depois

No máximo três. Nenhum bloqueia a produção hoje.

```
FERRAMENTA: next-devtools-mcp 0.4.0
O QUE É: o servidor MCP da Vercel que liga o agente ao `next dev` em execução (Next 16 em diante),
         pelo endereço /_next/mcp que o próprio Next abre: os erros de compilação e de execução,
         as rotas, os registros e as Server Actions.
POR QUE AQUI: na construção (etapa 6), o agente leria o erro direto do servidor, sem depender da
         saída do terminal nem da tela de erro.
CUSTO: gratuito (MIT).
RISCO: código de terceiro (Vercel; publicado pelo vercel-release-bot). Manda telemetria anônima por
         padrão: os nomes das ferramentas, as mensagens de erro, o sistema e a versão do Node.
         Desliga-se com NEXT_TELEMETRY_DISABLED=1.
ONDE OBTER: https://github.com/vercel/next-devtools-mcp
         claude mcp add --scope project next-devtools -e NEXT_TELEMETRY_DISABLED=1 -- npx -y next-devtools-mcp@0.4.0
         (o nome antes do -e: a opção -e aceita vários valores e engolia o nome; conferido na instalação de 08.10.2026)
```
Veredito: **guardar para depois.**

```
FERRAMENTA: o detector do Impeccable (pacote impeccable 4.1.0, só a linha de comando)
O QUE É: regras determinísticas de padrão de IA em interface (59 na versão do repositório lida em
         08.10.2026: 31 de "slop" e 28 de qualidade), sem modelo e sem chave: npx impeccable@4.1.0 detect <pasta | arquivo | endereço> --json
POR QUE AQUI: é a "segunda opinião automática" da avaliação anti-IA, já prevista e não adotada
         (../esteira/11-anti-ia.md, seção 4, passo 2). As regras dele já estão no texto da esteira;
         o detector as conferiria sem depender da leitura do agente.
CUSTO: gratuito (Apache-2.0).
RISCO: código de terceiro (Paul Bakaus; npm: paulbakaus). Na primeira execução, baixa um binário
         dos lançamentos do GitHub, conferido por SHA-256: sem a conferência, recusa rodar.
         Só o detector entra. A habilidade completa (24 comandos, PRODUCT.md e DESIGN.md, um
         gancho a cada edição, o princípio de "ir com tudo") concorre com o roteiro e com o
         identidade.md do kit.
ONDE OBTER: https://github.com/pbakaus/impeccable
```
Veredito de 08.10.2026: **guardar para depois.** **Atualizado em 14.10.2026: ADOTADO**, a pedido do usuário ("verifique se o impeccable está instalado… caso não esteja, instale e comece a utilizar imediatamente"):
- o detector `impeccable@4.1.0`, travado em devDependencies, com o binário `@impeccable/cli-darwin-arm64@0.1.5`;
- a habilidade em `.claude/skills/impeccable/`, instalada com `--no-hooks` (o gancho a cada edição fica de fora).

**Em 16.10.2026,** o Impeccable virou a última porta de cada site, a 100%, com o mapa de convergência contra o kit anti-IA e o relatório no chat (`../qualidade/15-revisao-do-impeccable.md`). Continuam fora o `init`, o `document` e o `extract`: escrevem o PRODUCT.md e o DESIGN.md, que concorrem com o `identidade.md`. Entram só com o pedido expresso do aprovador.

**Atualizado em 08.11.2026: a versão em vigor no kit é a 4.8.0** (`../estudos/2026-11-08-anti-ia-e-criticos.md`, seção 6.5):
- o detector `impeccable@4.8.0` (de 14.10 a 08.11.2026, a 4.1.0), travado em devDependencies, com o motor `@impeccable/cli-darwin-arm64@0.1.18`;
- a habilidade da 4.8.0 em `.claude/skills/impeccable/`, instalada do pacote conferido e com `--no-hooks` (o gancho a cada edição fica de fora).

Os projetos que têm a 4.1.0 atualizam por estes comandos, num terminal, na raiz do projeto:

```bash
mkdir -p /tmp/impeccable-4.8.0 && cd /tmp/impeccable-4.8.0
curl -fsSLO https://github.com/pbakaus/impeccable/releases/download/skill-v4.8.0/universal.zip
echo "82e6f6ff3a2b18f46f0f2fc388c1ab7abf3ccc52bbfc522456396d13011d6706  universal.zip" | shasum -a 256 -c -
cd <raiz do projeto>
IMPECCABLE_BUNDLE_PATH=/tmp/impeccable-4.8.0/universal.zip npx --yes impeccable@4.8.0 install -y --providers=claude --scope=project --no-hooks
npm install --save-dev --save-exact impeccable@4.8.0
```

Sem o `IMPECCABLE_BUNDLE_PATH`, o instalador traz a habilidade mais nova publicada, que pode ter menos de 7 dias (seção 1). A 4.8.1 se reavalia a partir de 15.11.2026. Entram agora, além da revisão, o `new-work` na direção de arte e o `bolder`, o `delight`, o `overdrive`, o `generate` e o `live` na troca das marcas (`../qualidade/15-revisao-do-impeccable.md`, seção 2); continuam fora o `init`, o `document` e o `extract`. A conferência do SHA-256 é a do estudo de 08.11.2026: se o `shasum` recusar, não instale, e registre.

```
FERRAMENTA: Hostinger API MCP (pacote hostinger-api-mcp 2.4.0)
O QUE É: o servidor MCP oficial da Hostinger: domínios e DNS, hospedagem, VPS e cobrança, com um
         executável por área (hostinger-dns-mcp, hostinger-hosting-mcp e outros).
POR QUE AQUI: a publicação (etapas 8 e 11): o subdomínio do rascunho e a virada do domínio sem o hPanel.
CUSTO: gratuito; usa o plano já contratado.
RISCO: age com as credenciais da conta. O token da API se cria no hPanel, e a documentação não
         mostra escopo: ele vale para a conta inteira (domínios, DNS, sites e cobrança). O pacote
         sai quase todo dia (da 2.4.0 à 2.9.1, de 29.09 a 08.10.2026). A virada do domínio e a
         mudança de DNS continuam só com pedido explícito do usuário (cada implementação
         vai ao ar pelo git, seção 6.4 da 18).
ONDE OBTER: https://github.com/hostinger/api-mcp-server (MIT; npm: devs_hostinger);
         guia: https://www.hostinger.com/support/11079316-hostinger-api-mcp-server/
```
Veredito: **guardar para depois.** Se entrar, só o executável do DNS ou o da hospedagem, com o token numa variável de ambiente fora do projeto.

---

## 7. Conclusões negativas (08.10.2026)

Registradas para não se pesquisar de novo. A cópia local da triagem-ferramental não tem o `references/fontes.md` que ela cita, e por isso o registro fica aqui.

- **MCP do shadcn** (`shadcn mcp`): repete a CLI, que já tem `search`, `view`, `docs` e `add`. Na produção, a CLI, e nunca `shadcn apply` nem `init --preset`.
- **axe MCP Server**, da Deque: repete o que o kit já faz, o axe-core nos testes (`@axe-core/playwright`, `../qualidade/06-acessibilidade.md`) e o Lighthouse pela linha de comando. E pede conta na Deque (chave ou token de acesso), roda em Docker e, por padrão, manda a análise à instância da Deque nos EUA. Faz parte do axe DevTools for Web; o preço, a busca não mostrou.
- **Plugin `figma`** do mercado oficial: repete o MCP do Figma, opcional desde 08.11.2026 (seção 2).
- **Plugin `github`:** repete o `gh`.
- **Plugins `vercel` e `sentry`:** a hospedagem é a Hostinger, e o site não manda dado a serviço de terceiro.
- **`apple-design-skill`:** não achada com esse nome.
- **A habilidade completa do Impeccable e a `liquid-glass`:** lidas e fora do kit (seções 5 e 6).
