<!--
  MODELO (08.11.2026, na reforma da esteira; producao/estudos/2026-11-08-imagem-e-qualidade.md, M33; revisto na
  integração 5, producao/estudos/2026-11-08-integracao-5-codigo.md). O novo-site o copia para registros/licencas-de-imagem.md,
  sem este comentário; num site anterior a 08.11.2026, copie-o à mão no dia em que entra o primeiro material de terceiros.
  Uma linha por arquivo publicado que não é do cliente nem do Atlas, preenchida no dia do download, nunca depois: a licença
  que não se registra no dia não se prova depois, e três das dez licenças de banco lidas em 08.11.2026 tinham mudado no ano.
  A página da licença, em PDF do dia do download, vai em material/licencas/ (fora do git: é obra de terceiros).
  O banco e o material de terceiros são repertório da direção de arte, nunca prova do cliente: nada aqui se passa pelo
  lugar, pela equipe, pelo paciente, pelo trabalho ou pelo resultado do cliente (producao/esteira/08-imagem-e-fotografia.md,
  seção 2.2; producao/esteira/22-repertorio.md, seções 1.5 a 1.9).
-->

# As licenças do material de terceiros · [Nome de fachada]

O registro de cada recurso de terceiro que vai ao site: a foto e o vídeo de banco, a textura, a ilustração e o ícone de biblioteca, o modelo 3D, a animação do Rive ou do Lottie, o mockup da apresentação, o modelo de ampliação por IA. Uma linha por arquivo, no dia do download, com a página da licença guardada em PDF em `material/licencas/` (fora do git). É a prova do direito de uso no dia (`producao/esteira/08-imagem-e-fotografia.md`, seção 2.2; `producao/esteira/22-repertorio.md`, seção 1.5; `producao/esteira/17-conformidade-e-normas.md`, seção 3.6).

**Ficam fora deste registro**, com o registro próprio: a fonte (a licença ao lado do `.woff2`, em `app/fontes/`, e a linha no `identidade.md`); o código ou o desenho copiado de uma peça (o `<path>` de um ícone, o CSS de um efeito: o `LICENCA-<origem>.txt` ao lado e a linha de origem no alto do arquivo, `producao/componentes/README.md`, seção 3.2); o pacote do npm (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0). Se a licença de algum deles exige crédito, ele entra também na seção 3, para a página de créditos.

## 1. O registro

| # | Arquivo (em `public/`, ou onde aparece) | Tipo | Fonte: o banco, a biblioteca ou o autor, e a URL do item | Licença: o nome e a URL lida no dia | Lida e baixada em | PDF da licença | Atribuição exigida (o texto, como a licença pede) | Onde a atribuição aparece |
|---|---|---|---|---|---|---|---|---|
| 1 | [ex.: `public/fotos/textura-linho-1440.avif`] | [foto · vídeo · textura · ilustração · ícone · modelo 3D · animação · mockup · modelo de IA] | [ex.: Unsplash, Fulana de Tal, https://unsplash.com/photos/…] | [ex.: Unsplash License, https://unsplash.com/license] | [dia.mês.ano] | [`material/licencas/1-unsplash-2026-11-08.pdf`] | [não exige · ex.: "Ilustração de Fulana de Tal, CC BY 4.0"] | [nenhum lugar · a página de créditos (`/creditos`) · junto do material, como a licença manda] |
| | | | | | | | | |

## 2. A conferência de cada arquivo

| # | Alterado? (o que mudou: recorte, cor, ampliação) | Pessoa reconhecível? Termo do modelo conferido? | Marca de terceiro visível? | Ampliado por IA? (a ferramenta, a versão, o modelo, o fator) | Hospedado no próprio domínio? | O que a norma do conselho veda, conferido? |
|---|---|---|---|---|---|---|
| 1 | [ex.: recorte 3:2, cor na paleta, grão] | [não] | [não] | [não · ex.: realesrgan-ncnn-vulkan 20220424, realesrgan-x4plus, 2×] | [sim] | [sim: nenhum corpo, nenhum prato de "resultado" (`producao/esteira/nichos/<nicho>.md`)] |
| | | | | | | |

## 3. A página de créditos

Uma linha por item cuja licença exige crédito (a CC BY, o grátis do Noun Project, o modelo de ampliação CC BY, o aviso do GSAP, a fonte que o pede). O texto vai a `conteudo/legal.ts`, na página de créditos ligada no rodapé (`producao/esteira/14-funcionalidades/01-base-de-todo-site.md`, seção 20), com o que a CC BY 4.0, seção 3(a)(1), pede (`producao/esteira/22-repertorio.md`, seção 1.6):

| # | A obra (o título ou a descrição) | O autor, como ele pede ser creditado | O vínculo do item | A licença, com o vínculo dela | Adaptado? |
|---|---|---|---|---|---|
| [1] | [ex.: "Folhagem ao vento"] | [Fulana de Tal] | [https://…] | [CC BY 4.0, https://creativecommons.org/licenses/by/4.0/] | [sim: recorte e cor] |
| | | | | | |

Quando a licença diz onde o crédito fica (o vínculo "wherever Licensed Material is used", da Icons8; o "© colaboradores do OpenStreetMap" na legenda do mapa), vale o que ela diz, e a página de créditos não o substitui.

## Como preencher

- **A licença se lê no dia,** na página do próprio banco ou da biblioteca, e não de memória nem de lista antiga. A URL da coluna "Licença" é a da página lida; o PDF guarda o texto daquele dia.
- **O que o crédito não resolve fica fora do site:** o uso não comercial (NC), o sem derivados (ND), a proibição de alterar, a marca d'água e a tela de abertura dos planos gratuitos, o "não ser o elemento principal" (`producao/esteira/22-repertorio.md`, seção 1.6).
- **Pessoa reconhecível:** só com o termo do modelo conferido, e nunca na saúde, nem como cliente, equipe ou paciente.
- **A ampliação por IA** só vale para o material de repertório, nunca para a foto do cliente (`producao/esteira/08-imagem-e-fotografia.md`, seção 8.1), e se registra aqui e no `decisoes.md`.
- **A licença de quem baixa ou compra** (Unsplash+, Freepik/Magnific, Fab, Pangram Pangram, Fontshare): a cópia se obtém em nome do cliente, ou a transferência fica conferida no texto da licença (`producao/esteira/22-repertorio.md`, seção 1.7).
- **Nada se carrega de outro domínio:** o arquivo se baixa e se hospeda no site; o vínculo da página de créditos é só um vínculo.

**Conferido por:** [nome completo], na porta de conformidade (`producao/esteira/17-conformidade-e-normas.md`, seção 9), em [dia.mês.ano].
