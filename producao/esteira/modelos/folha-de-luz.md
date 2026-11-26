<!--
  MODELO · A folha de luz de um plano fotográfico (desde 10.11.2026, pelo condutor; correções D8 e LD8 de
  producao/estudos/2026-11-10-limitantes-de-design/correcoes/). Copie para o repositório do cliente, uma por plano que
  falta fotografar, em direcao/folhas-de-luz/<tela>-<plano>.md (com o git: não leva foto), preencha a partir da
  tela-chave na N4 (producao/01-roteiro-da-sessao.md, etapa 4) e anexe ao pedido ao fotógrafo
  (producao/esteira/08-imagem-e-fotografia.md, seção 7, item 3) ou ao roteiro da sessão guiada pelo sócio. Na N6,
  item 4, as fotos recebidas se conferem contra ela. Apague este comentário.
-->

# A folha de luz · [a tela-chave] · [o plano, numa palavra]

*A luz, o ângulo e a distância saem da tela-chave aprovada (`producao/esteira/08-imagem-e-fotografia.md`, seção 5). O padrão (a altura dos olhos, as verticais retas, a luz de janela lateral de dia, sem flash direto) vale quando a tela não pede outra coisa e sempre no protocolo do celular (seção 6). Na sessão dirigida (a guiada do Profissional, a ampliada do Completo, o fotógrafo da seção 7), a tela pode pedir a luz construída, o contraluz, a zenital, o ângulo baixo ou alto e o flash direto como linguagem editorial. Cada conjunto continua com **uma fonte de luz e um balanço de branco**.*

| Campo | O que se escreve | Neste plano |
|---|---|---|
| **A tela e a moldura** | A tela-chave (o PNG em `material/direcao/`), a moldura em px CSS e o lado mínimo do arquivo (2 × a maior moldura; 4.000 px ou mais no lado maior: `08-imagem-e-fotografia.md`, seções 3 e 7) | |
| **O corte** | A proporção (16:9, 4:5, 1:1...), o espaço do texto marcado (o lado e a fração da largura) e a margem de recorte; se a direção pede o recorte de contorno, o fundo liso e contrastado atrás da borda (o cabelo, as mãos) e a folga em volta (`08-imagem-e-fotografia.md`, seção 5.1) | |
| **A luz** | O tipo (a janela lateral, o contraluz, a luz dura de um ponto, a zenital difusa, o disco de luz atrás do perfil); a direção, em horas do relógio vista de cima (o assunto no centro, a câmera às 6 h); a dureza (dura, recortada; ou difusa, pelo rebatedor ou pela janela com cortina); a razão entre a luz principal e o preenchimento (2:1, 4:1, 8:1) | |
| **A cor da luz** | A temperatura (por exemplo, 5.600 K, a luz do dia) e o balanço de branco fixo do conjunto, o mesmo em todos os planos da sessão; nenhuma luz de cor sobre a pele, que muda o tom (`19-o-padrao-atlas.md`, seção 4.2) | |
| **O ângulo e a lente** | A altura dos olhos, o 3/4, o perfil, o zenital a 90°, o baixo ou o alto; a lente equivalente (35, 50 ou 85 mm; no celular, a 1× ou a 2× óptica, nunca o zoom digital) e a distância ao assunto | |
| **O fundo** | O lugar real (qual), ou o papel de fundo no tom de um token da paleta (o nome do token e o OKLCH). É captação, e não montagem: o fundo existiu na sessão | |
| **O que não pode** | O que a norma do nicho veda (`nichos/<nicho>.md`; na nutrição, nenhum corpo nem prato "ideal" ou de resultado, também na zenital: CFN 599/2018, art. 58); o que a pessoa não autorizou; a luz de cor na pele; o flash que apaga a textura da pele num retrato de prova | |
| **A referência** | O premiado e o princípio que se toma dele (a luz, e não a cena: `12-inspiracao-e-referencias.md`, seção 7), com o endereço e a data | |
| **A pessoa** | O nome e a autorização de imagem assinada (`modelos/autorizacao-de-imagem.md`), com os canais; se há recorte de contorno, a autorização que o cite | |
| **O diagrama** | A planta de luz vista de cima, no SVG abaixo, com a posição da câmera, do assunto, de cada fonte, do rebatedor e do fundo | |

## A planta de luz (vista de cima)

Edite as posições no SVG (o assunto no centro; o relógio em volta). Apague as peças que o plano não usa.

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480" width="480" height="480" font-family="system-ui, sans-serif" font-size="13">
  <title>A planta de luz, vista de cima</title>
  <rect width="480" height="480" fill="#ffffff"/>
  <!-- O relógio: 12 h no alto (atrás do assunto), 6 h embaixo (a câmera). -->
  <circle cx="240" cy="240" r="180" fill="none" stroke="#bbbbbb" stroke-dasharray="4 6"/>
  <text x="240" y="48" text-anchor="middle" fill="#666666">12 h</text>
  <text x="440" y="244" text-anchor="middle" fill="#666666">3 h</text>
  <text x="300" y="400" text-anchor="middle" fill="#666666">6 h</text>
  <text x="40" y="244" text-anchor="middle" fill="#666666">9 h</text>
  <!-- O fundo (o lugar real ou o papel no tom do token). -->
  <rect x="140" y="70" width="200" height="12" fill="#d9d2c3"/>
  <text x="240" y="100" text-anchor="middle">o fundo</text>
  <!-- O assunto. -->
  <circle cx="240" cy="240" r="22" fill="#4a4a4a"/>
  <text x="240" y="282" text-anchor="middle">o assunto</text>
  <!-- A câmera, às 6 h: a lente aponta para o assunto. -->
  <rect x="222" y="386" width="36" height="24" rx="4" fill="#1a1a1a"/>
  <polygon points="232,386 248,386 240,372" fill="#1a1a1a"/>
  <text x="240" y="428" text-anchor="middle">a câmera · [mm]</text>
  <!-- A luz principal (aqui, às 10 h), com o cone apontando para o assunto. -->
  <polygon points="96,128 128,104 220,226" fill="#f2c94c" opacity="0.35"/>
  <rect x="88" y="100" width="40" height="28" rx="3" fill="#f2c94c" stroke="#8a6d00"/>
  <text x="108" y="90" text-anchor="middle">a principal · [tipo · dureza]</text>
  <!-- O preenchimento ou o rebatedor (aqui, às 2 h): apague se não houver. -->
  <rect x="356" y="132" width="10" height="56" fill="#cfd8dc" stroke="#607d8b" transform="rotate(-30 361 160)"/>
  <text x="392" y="126" text-anchor="middle">o rebatedor · [razão]</text>
  <!-- O contraluz ou o disco atrás do perfil (às 12 h): apague se não houver. -->
  <circle cx="290" cy="150" r="10" fill="#fff3c4" stroke="#8a6d00"/>
  <text x="312" y="146">o contraluz</text>
</svg>
```

## A conferência das fotos recebidas (N6, item 4)

| Foto recebida | A luz e o ângulo batem com a folha? | O balanço de branco é o do conjunto? | O lado maior e a moldura (`conferir-fotos`) | O que volta à sessão |
|---|---|---|---|---|
| | | | | |

*A foto recebida não se corrige para "chegar" à folha: o que não bate se refaz na sessão, ou a tela se ajusta à foto, com o registro no `decisoes.md` (`08-imagem-e-fotografia.md`, seção 5.1).*
