import localFont from "next/font/local";

// As fontes da Nutrição Icaraí (a identidade da N4, rota B, D6; direcao/demos/nutricao/fontes.css), carregadas só pelo
// layout deste site (app/demos/nutricao/layout.tsx). Só o acervo do repositório (../fontes/, SIL Open Font License 1.1:
// OFL-fraunces.txt e OFL-newsreader.txt), sem serviço de fontes: o .woff2 sai do próprio domínio.
// - A Fraunces de pé, no eixo óptico de cartaz (144), peso 400: o h1 e o h2. A itálica dela fica fora (D6, condição 4).
// - A Newsreader de texto, de 400 a 600: o h3, o lide, o corpo e o rótulo; a itálica, só na legenda da prancha.
// As variáveis têm o nome desta demo: o CSS (nutricao.css) as lê em --font-titulo e --font-texto, sob [data-demo].

export const tituloDaNutricao = localFont({
  src: [{ path: "../fontes/fraunces-144-400.woff2", weight: "400", style: "normal" }],
  variable: "--fonte-nutricao-titulo",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

export const textoDaNutricao = localFont({
  src: [
    { path: "../fontes/newsreader-texto.woff2", weight: "400 600", style: "normal" },
    { path: "../fontes/newsreader-texto-italico.woff2", weight: "400", style: "italic" },
  ],
  variable: "--fonte-nutricao-texto",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});
