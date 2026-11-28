// A conferência do zoom dos títulos (producao/qualidade/02-regua.md, seção 16; a regra em
// producao/esteira/05-tipografia.md, seção 6.4; a correção D5 de producao/estudos/2026-11-10-limitantes-de-design/).
// Desde 10.11.2026. O WCAG 1.4.4 pede o texto a 200% sem perda; a razão de 2,5 entre o máximo e o mínimo de um clamp()
// é a forma de cumpri-lo sem medir (Barvian, Smashing Magazine, 07.11.2023), e vale também para o degrau por consulta de
// mídia. Esta ferramenta mede a exceção: uma faixa maior só entra com ela sem falha.
//
// Como mede. Para cada h1, [data-papel="display"] e [data-papel="display-ajuste"] da página, em cada largura de janela W
// (320, 390, 768, 1024, 1440 e 1920 px), o tamanho computado f(W); o zoom Z do navegador se simula pela janela de W ÷ Z
// px CSS, nos degraus do Chrome (1,1 a 5). Aprova quando, em toda largura, algum Z até 5 dá Z × f(W ÷ Z) ≥ 2 × f(W).
// Repete com a fonte padrão do navegador a 32 px (o rem dobrado, Page.setFontSizes do CDP), a pessoa que aumenta o texto
// do sistema. A simulação é inferência [I]: um caso por site se confere no zoom real do Chrome (Cmd +).
//
// Uso, da raiz do site, com o build servido (nunca o next dev):
//   node producao/qualidade/regua/conferir-zoom.mjs --base=http://localhost:3100 --pagina=/ [--pagina=/sobre ...]
//     [--larguras=320,390,768,1024,1440,1920] [--seletor='h1, [data-papel="display"]']
//   node producao/qualidade/regua/conferir-zoom.mjs --autoteste
// Saída: o resumo no terminal e .regua/zoom.json na pasta corrente; sai com 1 se algum título não chegar a 200%.

import { mkdir, writeFile } from "node:fs/promises";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const BASE = (opcao("base") ?? process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const PAGINAS = argumentos.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
const LARGURAS = (opcao("larguras") ?? "320,390,768,1024,1440,1920").split(",").map(Number);
const SELETOR = opcao("seletor") ?? 'h1, [data-papel="display"], [data-papel="display-ajuste"]';
const ZOOMS = [1.1, 1.25, 1.5, 1.75, 2, 2.5, 3, 4, 5]; // os degraus do zoom do Chrome, até 500%
const ALTURA = 900;

const tamanhos = (seletor) =>
  [...document.querySelectorAll(seletor)].map((el, i) => ({
    i,
    nome: `${el.tagName.toLowerCase()}${el.dataset.papel ? `[${el.dataset.papel}]` : ""}: "${(el.textContent || "").trim().slice(0, 32)}"`,
    px: parseFloat(getComputedStyle(el).fontSize),
  }));

async function medirPagina(pagina, url, fonte) {
  const cdp = await pagina.context().newCDPSession(pagina);
  await cdp.send("Page.setFontSizes", { fontSizes: { standard: fonte, fixed: Math.round(fonte * 0.8125) } });
  const porLargura = new Map();
  const ler = async (w) => {
    if (porLargura.has(w)) return porLargura.get(w);
    await pagina.setViewportSize({ width: Math.max(1, Math.round(w)), height: ALTURA });
    await pagina.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const t = await pagina.evaluate(tamanhos, SELETOR);
    porLargura.set(w, t);
    return t;
  };
  await pagina.setViewportSize({ width: LARGURAS[0], height: ALTURA });
  await pagina.goto(url, { waitUntil: "load" });
  await pagina.evaluate(() => document.fonts.ready);
  const titulos = [];
  for (const w of LARGURAS) {
    const base = await ler(w);
    for (const t of base) {
      let chega = null;
      for (const z of ZOOMS) {
        const v = (await ler(w / z)).find((x) => x.i === t.i);
        if (v && z * v.px >= 2 * t.px - 0.5) {
          chega = { zoom: z, px: +(z * v.px).toFixed(1) };
          break;
        }
      }
      titulos.push({ largura: w, nome: t.nome, px: +t.px.toFixed(2), chega });
    }
  }
  await cdp.detach();
  return titulos;
}

async function conferir(navegador, base, paginas, preparar) {
  const relatorio = [];
  for (const caminho of paginas) {
    for (const fonte of [16, 32]) {
      const contexto = await navegador.newContext({ viewport: { width: LARGURAS[0], height: ALTURA }, reducedMotion: "reduce" });
      if (preparar) await preparar(contexto);
      const pagina = await contexto.newPage();
      try {
        const titulos = await medirPagina(pagina, base + caminho, fonte);
        const falhas = titulos.filter((t) => !t.chega);
        relatorio.push({ caminho, fonte, titulos, falhas: falhas.map((t) => `${t.largura} px, ${t.nome}: ${t.px} px não chega a ${+(2 * t.px).toFixed(1)} px com zoom até 500%`) });
      } finally {
        await contexto.close();
      }
    }
  }
  return relatorio;
}

// ---------- o autoteste ----------

const CASOS = {
  // A faixa de 2× (40 a 80 px): a 1440, o zoom de 400% chega ao dobro pelo mínimo.
  "faixa-de-2": { estilo: "h1{font-size:clamp(2.5rem, 1rem + 5vw, 5rem)}", espera: true },
  // A faixa de 6× (32 a 192 px): a 1440 (131 px), nem o zoom de 500% dá 262 px.
  "faixa-de-6": { estilo: "h1{font-size:clamp(2rem, 1rem + 8vw, 12rem)}", espera: false },
  // Só vw: o zoom não aumenta nada.
  "so-vw": { estilo: "h1{font-size:10vw}", espera: false },
  // O tamanho fixo em px: o zoom de 200% basta.
  fixo: { estilo: "h1{font-size:100px}", espera: true },
  // O degrau por consulta de mídia de 3,2× (40 px no celular, 128 px na mesa): a regra dos 2,5 vale também aqui.
  "degrau-de-midia": { estilo: "h1{font-size:2.5rem}@media (min-width:1024px){h1{font-size:8rem}}", espera: false },
};

async function autoteste(navegador) {
  const ORIGEM = "http://autoteste.zoom";
  const preparar = (ctx) =>
    ctx.route(`${ORIGEM}/**`, (rota) => {
      const caso = CASOS[new URL(rota.request().url()).pathname.slice(1)];
      return rota.fulfill({ contentType: "text/html", body: `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>body{margin:0}${caso.estilo}</style></head><body><h1>Título</h1></body></html>` });
    });
  let erros = 0;
  for (const [nome, caso] of Object.entries(CASOS)) {
    const r = await conferir(navegador, ORIGEM, [`/${nome}`], preparar);
    const aprova = r.every((p) => !p.falhas.length);
    const certo = aprova === caso.espera;
    if (!certo) erros++;
    console.log(`${certo ? "ok" : "ERRO"} · ${nome}: esperava ${caso.espera ? "aprova" : "reprova"}, deu ${aprova ? "aprova" : "reprova"}${aprova ? "" : ` (${r.flatMap((p) => p.falhas)[0]})`}`);
  }
  console.log(erros ? `autoteste: ${erros} de ${Object.keys(CASOS).length} caso(s) errado(s)` : `autoteste: os ${Object.keys(CASOS).length} casos conferem`);
  process.exitCode = erros ? 1 : 0;
}

// ---------- a rodada ----------

const { chromium } = await import("playwright");
const navegador = await chromium.launch({ channel: "chrome" });
try {
  if (argumentos.includes("--autoteste")) {
    await autoteste(navegador);
  } else {
    if (!PAGINAS.length) throw new Error("Diga as páginas: --pagina=/ --pagina=/sobre");
    const paginas = await conferir(navegador, BASE, PAGINAS);
    let falhas = 0;
    for (const p of paginas) {
      falhas += p.falhas.length;
      const zooms = p.titulos.filter((t) => t.chega).map((t) => t.chega.zoom);
      console.log(`${p.caminho} · fonte padrão ${p.fonte} px: ${p.titulos.length} medida(s), o zoom que chega ao dobro de ${zooms.length ? Math.min(...zooms) : "—"} a ${zooms.length ? Math.max(...zooms) : "—"} — ${p.falhas.length ? `REPROVA (${p.falhas.length})` : "aprova"}`);
      for (const f of p.falhas) console.log(`  ${f}`);
    }
    await mkdir(".regua", { recursive: true });
    await writeFile(".regua/zoom.json", JSON.stringify({ quando: new Date().toISOString(), base: BASE, larguras: LARGURAS, zooms: ZOOMS, paginas }, null, 2));
    console.log(falhas ? `REPROVA: ${falhas} título(s) sem chegar a 200% com o zoom até 500%` : "APROVA: todo título chega a 200% (WCAG 1.4.4), com a fonte padrão a 16 e a 32 px");
    process.exitCode = falhas ? 1 : 0;
  }
} finally {
  await navegador.close();
}
