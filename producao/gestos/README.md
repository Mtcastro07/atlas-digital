---
tipo: indice
estado: vigente
atualizado: 2026-11-10
descricao: "Os gestos do Spell UI na adaptação do Atlas (`web/components/ui/spell/`), trazidos para o kit em 08.10.2026, para que um site de cliente não dependa do repositório do Atlas."
---

# gestos/

Os gestos do Spell UI na adaptação do Atlas (`web/components/ui/spell/`), trazidos para o kit em 08.10.2026, para que um site de cliente não dependa do repositório do Atlas. Com eles vêm:
- a ilha de pausa do ambiente;
- o CSS;
- o `components.json`, para trazer outros componentes do shadcn.

A regra de uso está em `producao/esteira/09-movimento.md`, seção 6: o gesto entra como o gesto da marca, nunca como enfeite de catálogo; com motivo, no ponto de decisão, nunca em série, e no título só quando a palavra é o conceito da marca. **Desde 08.11.2026, o gesto não tem plano** (`producao/esteira/09-movimento.md`, seções 4 e 6.1, regra 3; decisão do condutor, Matheus Castro Oliveira de Luna Garcia, na reforma da esteira): a coluna "Plano" abaixo é a de 08.10.2026, e fica como registro. Os de utilidade (copiar, espera) acompanham a funcionalidade que os pede.

| Arquivo | Gesto | Plano em 08.10.2026 (desde 08.11.2026, todos) | Servidor ou ilha |
|---|---|---|---|
| `components/ui/spell/highlighted-text.tsx` | O marca-texto (`marcador`) e a tarja | [E] | Servidor, só CSS |
| `components/ui/spell/copy-button.tsx` | Copiar, que só confirma se copiou; ícones em SVG próprio, sem o `lucide-react` | [P] | Ilha |
| `components/ui/spell/bars-spinner.tsx` | A espera (doze barras) | [P] | Servidor, só CSS |
| `components/ui/spell/gradient-wave-text.tsx` | A onda de cor, uma vez | [C] | Servidor, só CSS |
| `components/ui/spell/shimmer-text.tsx` | O brilho, ambiente contínuo (a cada 3 s) | [C] | Servidor, só CSS; precisa da ilha de pausa |
| `components/ui/spell/tilt-card.tsx` | A inclinação sob o ponteiro | [C] | Ilha |
| `../base/components/ilhas/controle-do-movimento.tsx` (na base desde 10.11.2026: toda peça de `../tecnicas/` o pede, e o site já o tem ao nascer) | O botão de pausa do ambiente, o observador que liga o ambiente só na tela e, com `comReduzir`, o "Reduzir movimento" da visita (desde 08.11.2026), com `prefereMenosMovimento` e `aoMudarOMovimento` para o script das técnicas | Todo site em que algo se move sozinho por mais de 5 s (o brilho, as passivas, o laço do 3D, o Rive, o Lottie, o vídeo); o "Reduzir movimento", no site com a rolagem com inércia ou a cena presa | Ilha |
| `app/gestos.css` | O desenho de todos, com as curvas da esteira e a pausa | — | — |
| `components/ui/spell/LICENCA-spell-ui.txt` | A licença MIT do Spell UI ("Copyright (c) 2025 Spell UI"), que vai junto de toda cópia (desde 13.10.2026; `../componentes/README.md`, seção 3) | — | — |
| `components.json` | A configuração do shadcn do Atlas (estilo `base-nova`, registro `@spell`) | — | — |

**A base já tem o marca-texto mais simples** (`.marca-texto`, em `app/globals.css` do site; no kit, `../base/app/globals.css`), que basta no Essencial. O `highlighted-text` serve quando a identidade pede a tarja, ou o marca-texto que passa ao entrar na tela.

## Como instalar num site

1. **Copie** só os que a direção escolheu:
   - `components/ui/spell/<gesto>.tsx` para `components/ui/spell/` do site;
   - sempre, o `components/ui/spell/LICENCA-spell-ui.txt` junto: a licença MIT pede o aviso em toda cópia;
   - com qualquer coisa que se mova sozinha por mais de 5 s, o `components/ilhas/controle-do-movimento.tsx`, que o site já traz da base desde 10.11.2026 (até então, copiado daqui), posto no cabeçalho (a pausa é lei: WCAG 2.2.2; NBR 17225, 5.15.1).
2. **Copie** `app/gestos.css` para `app/` e importe-o em `app/globals.css`, depois da identidade: `@import "./gestos.css";`. Apague do arquivo os blocos dos gestos que o site não usa.
3. **O ambiente** (o brilho, as passivas e todo laço, em todo plano):
   - ponha o `<ControleDoMovimento />` no cabeçalho, ao lado do menu;
   - toda peça de ambiente nova entra na lista de pausa, no fim do `gestos.css`;
   - as passivas usam as classes `.mov-passiva` e `.mov-constante`, que já param pelas três regras do fim do `gestos.css`, e se conferem com `conferir-passivas` (`producao/esteira/09-movimento.md`, seção 14). Elas valem em todo plano, só onde um objeto do ofício as pede, sem cota (desde 03.11.2026): havendo uma, a ilha de pausa e esse bloco entram também no Essencial e no Profissional;
   - o `ShimmerText` já leva `.mov-constante`: o brilho não conta como passiva, e a conferência não o acusa;
   - **o laço do 3D, do Rive e do Lottie** também para pela ilha: a cena lê a classe `ambiente-pausado` da `<html>` e o `data-fora` do seu `[data-ambiente]` (`producao/esteira/09-movimento.md`, seções 15.5 e 15.6). Quando o site tem a rolagem com inércia ou a cena presa, a ilha oferece também "Reduzir movimento", que vale só para a visita, sem gravar nada no aparelho (`producao/esteira/09-movimento.md`, seção 15.3, item 7): `<ControleDoMovimento comReduzir />`. Ligado, ele põe `movimento-reduzido` e `ambiente-pausado` na `<html>` (o bloco do fim do `gestos.css` leva toda animação e transição do CSS ao estado final) e dispara o evento `movimento-reduzido` na janela; o script de cada técnica (o Lenis, a cena presa do GSAP, o 3D) ouve pela `aoMudarOMovimento`, exportada da mesma ilha, que junta a preferência do sistema e a do controle (desde 08.11.2026; o teste está em `producao/estudos/2026-11-08-integracao-5-codigo.md`).
4. **As cores** vêm dos tokens da identidade:
   - a tarja: `--primary` e `--primary-foreground`;
   - o marca-texto: `--marcador`;
   - a onda: `--primary`, `--accent` e `--muted-foreground`.

   Nenhum hexadecimal.
5. **Confira:**
   - `npm run build`;
   - a régua da página. Onde há cópia sobre o texto, ela avisa "conferir à mão", e é para conferir;
   - o script inicial, antes e depois (bloco 5);
   - a passagem do gesto: uma vez; ao recarregar; com movimento reduzido; no toque; fora da tela; pausado (`producao/esteira/09-movimento.md`, seção 6.1, regra 8).

**Verificado em 08.10.2026:**
- os sete componentes e o CSS compilam com a base (TypeScript estrito);
- numa página com os seis gestos e a pausa, a régua não acusou geometria, política de conteúdo nem contraste. Avisou o esperado: a pausa ausente no celular com movimento reduzido; as cópias decorativas a conferir à mão.

## Outros componentes do shadcn

**Peças de outros registros e bibliotecas** (Tactile UI, Motion Primitives, Cult UI e as demais, com a licença conferida): o catálogo de `../componentes/` e as regras dele. Esta pasta guarda só o que já foi adaptado e verificado; uma peça do catálogo só entra aqui se for LIBERADA (nunca CONDICIONAL) e depois de adaptada e medida (`../componentes/README.md`, seção 3.3).

shadcn/ui, Base UI e Motion são da pilha aprovada (ata v3.0, V; `producao/esteira/13-tecnologia-e-estrutura.md`, seção 1), e os pacotes de movimento e de 3D, da lista aprovada (seção 10.0 do mesmo documento). Entram quando a direção pede, sem autorização nova, pela receita de `producao/esteira/09-movimento.md`, seção 6.3:
1. **Copie** `components.json` para a raiz do site.
2. **Rode o CLI** na versão do Atlas, sem instalá-lo: `npx shadcn@4.21.0 add <nome> --dry-run`, e depois sem o `--dry-run`. O CLI pede o `lib/utils.ts` (`cn`) para os componentes dele; o `cn` fica só no servidor (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 3.4).
3. **Toda dependência que o componente puxar** (Base UI, `class-variance-authority`, `lucide-react`) entra no `package.json` e se registra no `decisoes.md`; a que não está na pilha nem na lista aprovada pede autorização.
4. **Nunca** rode `shadcn init --preset` nem `shadcn apply`: os dois reescrevem as cores e os componentes.
