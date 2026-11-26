import { createCn } from "cn/config"

// O cn (clsx + tailwind-merge) com a escala tipográfica do Atlas, desde
// 03/10 (app/globals.css: de text-rotulo a text-display). Sem ela, o cn
// tomaria `text-destaque` por cor de texto e o descartaria ao lado de
// `text-muted-foreground`: o lide ficaria sem tamanho. Só no servidor: o
// que vai ao navegador (ilhas/, ui/) não usa o cn.
export const cn = createCn({
  extend: { theme: { text: ["rotulo", "nota", "corpo", "destaque", "numero", "titulo", "display",
    // os degraus da mesa (parte S, 19.11.2026)
    "pequeno", "interface", "controle", "corpo-mesa", "etapa", "lide", "dado", "citacao", "aspas", "exibicao-frase", "numero-grande", "exibicao"],
    // o espaçamento, o raio e as sombras da mesa (R9, etapa 7: sem eles, o cn guardava os dois de um par, como em
    // "rounded-caixa rounded-xl"); teste em .regua/I/cn-teste.mjs
    tracking: ["lide"],
    radius: ["caixa"],
    shadow: ["perto", "cartao", "cartao-escuro", "barra-clara", "quadro"] } },
})
