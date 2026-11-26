// A conferência da escala tipográfica (producao/qualidade/02-regua.md, seção 15; a regra em
// producao/esteira/05-tipografia.md, seção 6.0; o esboço testado em
// producao/estudos/2026-11-08-direcao-de-arte-e-tipografia.md, seção 4.9). Coleta o font-size computado de todo texto
// que se desenha e o compara com a escala declarada nos tokens --text-<papel> do próprio site, resolvidos em px em cada
// largura (o clamp() incluído), a 1440 e a 390 px.
//
// Sai com 1 em quatro casos:
//   (a) um texto com font-size fora dos tokens (tolerância de 0,5 px, o arredondamento do clamp); desde 10.11.2026,
//       dentro de [data-papel="composicao"], também os degraus da razão (--degrau-<n>, de app/escala.css) valem; e o
//       [data-papel="display-ajuste"] confere pela conta dele: o font-size igual a --ajuste × a largura do contêiner (o
//       ancestral com container-type), preso entre --text-display-ajuste-min e -max (05-tipografia.md, seção 6.0);
//   (b) o h1 de interface muda de tamanho entre as páginas, na mesma largura (o h1 que é a abertura própria da página,
//       marcado com data-papel="display" ou "display-ajuste", fica de fora, desde 10.11.2026);
//   (c) um texto maior que o h1 fora do display, do display-ajuste e da composição;
//   (d) mais displays que os declarados em <main data-displays="N"> (sem o atributo, 1), copiado do roteiro de cenas do
//       identidade.md (desde 10.11.2026; antes, mais de um por página). O display-ajuste conta um por contêiner;
//   (g) nenhum token achado e alguma folha de estilo ilegível (a página aberta pelo file://, ou a folha de outra origem):
//       a escala existe, mas a conferência não a lê, e aprovaria sem conferir. Sirva a página por http (o caderno da
//       direção, por `npm run direcao -- --servir=<porta>`). Desde 08.11.2026 (a integração 5: o caderno pelo file://
//       dava o aviso (f) e APROVAVA).
// Avisos, que não reprovam:
//   (e) a entrelinha diferente da --text-<papel>--line-height do token em que o tamanho cai (folga de 0,03 na razão);
//   (f) a página sem nenhum token --text-*: não há escala declarada, e nada se confere;
//   (h) a palavra mais longa de um título (h1, display, display-ajuste) que não cabe a 320 px: abaixo de 1024 px de
//       janela, a largura da palavra no tamanho de agora, projetada a 320 px, contra 320 − 2 × a margem (05, seção 6.4;
//       a correção D5): hifenize à mão (&shy;) ou recomponha em mais linhas;
//   (i) mais de três displays numa página: o cartaz em série (esteira/20-repeticao-dentro-do-site.md).
// O texto decorativo (aria-hidden) conta: o número de cartaz decorativo não escapa da escala. Fica de fora o que não se
// desenha (display: none, visibility: hidden, sem caixa), o texto só para leitor de tela (a caixa de até 2 × 2 px) e o
// texto dentro de <svg>, cujo tamanho é do desenho, em unidades do viewBox (confere-se à mão).
//
// Uso, da raiz do site, com o build servido (nunca o next dev):
//   node producao/qualidade/regua/conferir-escala.mjs --base=http://localhost:3100 --pagina=/ [--pagina=/sobre ...]
//     [--larguras=1440,390] [--tolerancia=0.5] [--prefixo=--text-]
//   node producao/qualidade/regua/conferir-escala.mjs --autoteste
// Saída: o resumo no terminal e o relatório em .regua/escala.json, na pasta corrente.

import { mkdir, writeFile } from "node:fs/promises";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const BASE = (opcao("base") ?? process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const PAGINAS = argumentos.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
const LARGURAS = (opcao("larguras") ?? "1440,390").split(",").map(Number);
const TOLERANCIA = Number(opcao("tolerancia") ?? 0.5);
const PREFIXO = opcao("prefixo") ?? "--text-";
const FOLGA_ENTRELINHA = 0.03;
const ALTURA = (largura) => (largura < 1024 ? 844 : 900);

// ---------- dentro da página ----------

/** A escala declarada, os textos em uso e o que sai dela, numa página já carregada. */
function medirNaPagina({ tolerancia, prefixo, folga }) {
  // 1. Os tokens: toda propriedade <prefixo><nome> das folhas, sem os sufixos de entrelinha, espaçamento e peso.
  const nomes = new Set();
  const todas = new Set();
  const nomesDosDegraus = new Set();
  const sufixo = /--(line-height|letter-spacing|font-weight)$/;
  const limiteDoAjuste = /display-ajuste-(min|max)$/; // os limites do papel calculado não são tamanhos da escala
  const varrer = (regras) => {
    for (const regra of regras) {
      if (regra.cssRules) varrer(regra.cssRules);
      if (regra.style) for (const p of regra.style) {
        if (p.startsWith(prefixo)) { todas.add(p); if (!sufixo.test(p) && !limiteDoAjuste.test(p)) nomes.add(p); }
        if (p.startsWith("--degrau-")) nomesDosDegraus.add(p);
      }
    }
  };
  let ilegiveis = 0;
  for (const folha of document.styleSheets) {
    try { varrer(folha.cssRules); } catch { ilegiveis++; /* a folha de outra origem, ou a do file:// */ }
  }
  // 2. Cada token em px nesta largura, por uma sonda (o clamp() e o rem resolvidos pelo navegador).
  const sonda = document.createElement("span");
  sonda.style.cssText = "position:absolute;visibility:hidden;left:-9999px;top:0";
  sonda.textContent = "x";
  document.body.append(sonda);
  const escala = {};
  for (const n of nomes) {
    sonda.style.fontSize = `var(${n})`;
    sonda.style.lineHeight = `var(${n}--line-height, normal)`;
    const cs = getComputedStyle(sonda);
    const px = parseFloat(cs.fontSize);
    if (!px) continue;
    const temEntrelinha = todas.has(`${n}--line-height`);
    const lh = cs.lineHeight === "normal" ? null : parseFloat(cs.lineHeight) / px;
    escala[n.slice(prefixo.length)] = { px: +px.toFixed(2), entrelinha: lh && temEntrelinha ? +lh.toFixed(3) : null };
  }
  const pxDe = (nome) => {
    sonda.style.fontSize = `var(${nome})`;
    if (!todas.has(nome) && !nomesDosDegraus.has(nome)) return null; // sem a propriedade, o tamanho herdado mentiria
    const v = parseFloat(getComputedStyle(sonda).fontSize);
    return v || null;
  };
  const degraus = {};
  for (const n of nomesDosDegraus) { const v = pxDe(n); if (v) degraus[n.slice(2)] = +v.toFixed(2); }
  const ajusteMin = pxDe(`${prefixo}display-ajuste-min`);
  const ajusteMax = pxDe(`${prefixo}display-ajuste-max`);
  sonda.remove();
  const valores = Object.entries(escala);
  const tokenDe = (px) => valores.find(([, t]) => Math.abs(t.px - px) <= tolerancia)?.[0] ?? null;
  const degrauDe = (px) => Object.entries(degraus).find(([, v]) => Math.abs(v - px) <= tolerancia)?.[0] ?? null;

  // O display-ajuste: o font-size é a razão (--ajuste) vezes a largura do contêiner, entre o mínimo e o máximo.
  const ajustes = new Map();
  const conferirAjuste = (el) => {
    if (ajustes.has(el)) return ajustes.get(el);
    const cs = getComputedStyle(el);
    const razao = parseFloat(cs.getPropertyValue("--ajuste"));
    let caixa = el.parentElement;
    while (caixa && getComputedStyle(caixa).containerType === "normal") caixa = caixa.parentElement;
    let r;
    if (!(razao > 0)) r = { ok: false, motivo: "sem a razão --ajuste" };
    else if (!caixa) r = { ok: false, motivo: "sem o contêiner (container-type: inline-size)" };
    else if (ajusteMin == null || ajusteMax == null) r = { ok: false, motivo: `sem ${prefixo}display-ajuste-min e -max` };
    else {
      const ccs = getComputedStyle(caixa);
      const largura = caixa.clientWidth - parseFloat(ccs.paddingLeft) - parseFloat(ccs.paddingRight);
      const esperado = Math.min(ajusteMax, Math.max(ajusteMin, razao * largura));
      const medido = parseFloat(cs.fontSize);
      r = Math.abs(esperado - medido) <= tolerancia
        ? { ok: true }
        : { ok: false, motivo: `${+medido.toFixed(2)} px, e a conta dá ${+esperado.toFixed(2)} px (--ajuste ${razao} × ${+largura.toFixed(1)} px do contêiner, entre ${ajusteMin} e ${ajusteMax})` };
    }
    r.caixa = caixa ?? el;
    ajustes.set(el, r);
    return r;
  };

  // 3. Os textos em uso: cada nó de texto com conteúdo, pelo elemento pai.
  const seletor = (el) => {
    const partes = [];
    for (let e = el; e && e !== document.body && partes.length < 3; e = e.parentElement) {
      partes.unshift(e.tagName.toLowerCase() + (e.id ? `#${e.id}` : e.classList[0] ? `.${e.classList[0]}` : ""));
    }
    return partes.join(" > ");
  };
  const usos = new Map();
  const fora = new Map();
  const foraDoAjuste = [];
  const entrelinhas = [];
  const vistos = new Set();
  const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let no = andar.nextNode(); no; no = andar.nextNode()) {
    const texto = no.textContent.trim();
    if (!texto) continue;
    const el = no.parentElement;
    if (!el || el.closest("svg, script, style, noscript, template")) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    const caixas = [...el.getClientRects()];
    if (!caixas.length) continue;
    if (caixas.every((c) => c.width <= 2 && c.height <= 2)) continue; // só para leitor de tela
    const px = +parseFloat(cs.fontSize).toFixed(2);
    const decorativo = !!el.closest("[aria-hidden=true]");
    const doAjuste = el.closest('[data-papel="display-ajuste"]');
    if (doAjuste) {
      const r = conferirAjuste(doAjuste);
      if (!r.ok && !vistos.has(doAjuste)) {
        vistos.add(doAjuste);
        foraDoAjuste.push({ px, motivo: r.motivo, exemplo: `${seletor(el)}: "${texto.slice(0, 40)}"` });
      }
      continue;
    }
    const naComposicao = !!el.closest('[data-papel="composicao"]');
    const token = tokenDe(px) ?? (naComposicao ? degrauDe(px) : null);
    const chave = naComposicao && !tokenDe(px) ? `c${px}` : px;
    const u = usos.get(chave) ?? { px, n: 0, token, exemplo: `${seletor(el)}: "${texto.slice(0, 40)}"` };
    u.n++;
    usos.set(chave, u);
    if (!u.token) {
      const f = fora.get(px) ?? { px, n: 0, decorativo, exemplo: u.exemplo };
      f.n++;
      fora.set(px, f);
    } else if (!vistos.has(el)) {
      vistos.add(el);
      const t = escala[u.token];
      if (t?.entrelinha && cs.lineHeight !== "normal") {
        const razao = parseFloat(cs.lineHeight) / px;
        if (Math.abs(razao - t.entrelinha) > folga) {
          entrelinhas.push({ token: u.token, esperada: t.entrelinha, medida: +razao.toFixed(3), exemplo: `${seletor(el)}: "${texto.slice(0, 40)}"` });
        }
      }
    }
  }

  // 4. O h1, o maior texto fora do display e os displays marcados.
  const h1 = document.querySelector("h1");
  const h1px = h1 ? +parseFloat(getComputedStyle(h1).fontSize).toFixed(2) : null;
  const DISPLAY = '[data-papel="display"], [data-papel="display-ajuste"]';
  const h1Abertura = !!h1 && (!!h1.closest(DISPLAY) || !!h1.querySelector(DISPLAY));
  // O display-ajuste conta um por contêiner (as linhas de um título são um display só).
  const caixasDoAjuste = new Set([...document.querySelectorAll('[data-papel="display-ajuste"]')].map((el) => conferirAjuste(el).caixa));
  const displays = document.querySelectorAll('[data-papel="display"]').length + caixasDoAjuste.size;
  const declarado = document.querySelector("main[data-displays]")?.getAttribute("data-displays");
  const displaysDeclarados = declarado != null && /^\d+$/.test(declarado) ? Number(declarado) : 1;
  const composicoes = document.querySelectorAll('[data-papel="composicao"]').length;

  // A palavra mais longa dos títulos, projetada a 320 px (só abaixo de 1024 px de janela).
  const palavras = [];
  if (innerWidth < 1024) {
    const tinta = document.createElement("canvas").getContext("2d");
    for (const el of document.querySelectorAll(`h1, ${DISPLAY}`)) {
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || !el.getClientRects().length) continue;
      const tamanho = parseFloat(cs.fontSize);
      tinta.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      if ("letterSpacing" in tinta) tinta.letterSpacing = cs.letterSpacing === "normal" ? "0px" : cs.letterSpacing;
      const margem = Math.max(0, el.getBoundingClientRect().left);
      const disponivel = 320 - 2 * margem;
      // No display-ajuste, o tamanho acompanha o contêiner, que perde a mesma largura que a janela.
      let projetado = tamanho;
      if (el.matches('[data-papel="display-ajuste"]')) {
        const r = conferirAjuste(el);
        const razao = parseFloat(cs.getPropertyValue("--ajuste"));
        const largura = r.caixa.clientWidth - (innerWidth - 320);
        if (razao > 0 && ajusteMin != null) projetado = Math.min(ajusteMax ?? Infinity, Math.max(ajusteMin, razao * largura));
      }
      for (const palavra of (el.textContent || "").split(/[\s\u00AD\u2010-]+/)) {
        if (palavra.length < 2) continue;
        const largura = tinta.measureText(palavra).width * (projetado / tamanho);
        if (largura > disponivel + 0.5) palavras.push({ palavra, largura: Math.round(largura), disponivel: Math.round(disponivel), exemplo: seletor(el) });
      }
    }
  }
  let maiorFora = null;
  const andar2 = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let no = andar2.nextNode(); no; no = andar2.nextNode()) {
    if (!no.textContent.trim()) continue;
    const el = no.parentElement;
    if (!el || el.closest('svg, script, style, noscript, template, [data-papel="display"], [data-papel="display-ajuste"], [data-papel="composicao"]')) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || !el.getClientRects().length) continue;
    if ([...el.getClientRects()].every((c) => c.width <= 2 && c.height <= 2)) continue;
    const px = parseFloat(cs.fontSize);
    if (!maiorFora || px > maiorFora.px) maiorFora = { px: +px.toFixed(2), exemplo: `${seletor(el)}: "${no.textContent.trim().slice(0, 40)}"` };
  }
  const corpo = escala.corpo?.px ?? parseFloat(getComputedStyle(document.body).fontSize);
  return {
    escala,
    distintos: usos.size,
    usos: [...usos.values()].sort((a, b) => b.px - a.px),
    fora: [...fora.values()].sort((a, b) => b.px - a.px),
    foraDoAjuste,
    degraus,
    entrelinhas: entrelinhas.slice(0, 12),
    h1: h1px,
    h1Abertura,
    corpo,
    displays,
    displaysDeclarados,
    composicoes,
    palavras: palavras.slice(0, 6),
    maiorFora,
    ilegiveis,
  };
}

// ---------- a conferência ----------

async function conferir(navegador, base, paginas, largura, preparar) {
  const contexto = await navegador.newContext({ viewport: { width: largura, height: ALTURA(largura) }, reducedMotion: "reduce" });
  if (preparar) await preparar(contexto);
  const pagina = await contexto.newPage();
  const resultado = [];
  try {
    for (const caminho of paginas) {
      await pagina.goto(base + caminho, { waitUntil: "load" });
      await pagina.evaluate(() => document.fonts.ready);
      const r = await pagina.evaluate(medirNaPagina, { tolerancia: TOLERANCIA, prefixo: PREFIXO, folga: FOLGA_ENTRELINHA });
      const falhas = [];
      const avisos = [];
      if (!Object.keys(r.escala).length && r.ilegiveis) falhas.push({ caso: "g", motivo: `nenhum token ${PREFIXO}* legível: ${r.ilegiveis} folha(s) de estilo não se leem (a página pelo file://, ou a folha de outra origem); sirva-a por http` });
      else if (!Object.keys(r.escala).length) avisos.push({ caso: "f", motivo: `nenhum token ${PREFIXO}*: não há escala declarada para conferir` });
      else for (const f of r.fora) falhas.push({ caso: "a", motivo: `${f.px} px fora da escala, em ${f.n} texto(s)${f.decorativo ? " (decorativo)" : ""}; por exemplo, ${f.exemplo}` });
      for (const f of r.foraDoAjuste) falhas.push({ caso: "a", motivo: `o display-ajuste fora da conta: ${f.motivo}; ${f.exemplo}` });
      if (r.h1 && r.maiorFora && r.maiorFora.px > r.h1 + TOLERANCIA) {
        falhas.push({ caso: "c", motivo: `um texto de ${r.maiorFora.px} px é maior que o h1 (${r.h1} px) sem data-papel="display": ${r.maiorFora.exemplo}` });
      }
      if (r.displays > r.displaysDeclarados) falhas.push({ caso: "d", motivo: `${r.displays} displays, e a página declara ${r.displaysDeclarados} (<main data-displays="N">, do roteiro de cenas; sem ele, 1)` });
      if (r.displays > 3) avisos.push({ caso: "i", motivo: `${r.displays} displays na página: o cartaz em série (esteira/20-repeticao-dentro-do-site.md)` });
      for (const w of r.palavras) avisos.push({ caso: "h", motivo: `"${w.palavra}" projetada a 320 px tem ${w.largura} px, e cabem ${w.disponivel} (${w.exemplo}): &shy; ou mais linhas` });
      for (const e of r.entrelinhas) avisos.push({ caso: "e", motivo: `a entrelinha ${e.medida} no token ${e.token}, que declara ${e.esperada}: ${e.exemplo}` });
      const ordenada = Object.entries(r.escala).sort((a, b) => a[1].px - b[1].px);
      const saltos = ordenada.slice(1).map(([n, t], i) => `${ordenada[i][0]}→${n} ${(t.px / ordenada[i][1].px).toFixed(3)}`);
      resultado.push({
        caminho, largura,
        escala: Object.fromEntries(ordenada.map(([n, t]) => [n, t.px])),
        saltos, distintos: r.distintos, h1: r.h1,
        razaoH1Corpo: r.h1 ? +(r.h1 / r.corpo).toFixed(2) : null,
        h1Abertura: r.h1Abertura,
        displays: r.displays, displaysDeclarados: r.displaysDeclarados, composicoes: r.composicoes, degraus: r.degraus, falhas, avisos,
      });
    }
  } finally {
    await contexto.close();
  }
  // (b) o h1 entre as páginas, na mesma largura.
  const h1s = new Map(resultado.filter((p) => p.h1 && !p.h1Abertura).map((p) => [p.caminho, p.h1]));
  const tamanhos = [...new Set(h1s.values())];
  const variaH1 = tamanhos.length > 1 && Math.max(...tamanhos) - Math.min(...tamanhos) > TOLERANCIA;
  return { paginas: resultado, h1s: Object.fromEntries(h1s), variaH1 };
}

// ---------- o autoteste: páginas sintéticas com cada caso ----------

const FOLHA = `
  :root { --text-rotulo: 14px; --text-rotulo--line-height: 1.4; --text-corpo: 16px; --text-corpo--line-height: 1.5;
    --text-h2: 32px; --text-h2--line-height: 1.1; --text-h1: clamp(2.5rem, 1rem + 5vw, 5rem); --text-h1--line-height: 1;
    --text-display: clamp(4rem, 2rem + 8vw, 9rem); --text-display--line-height: 0.95;
    --text-display-ajuste-min: 3.5rem; --text-display-ajuste-max: 15rem; --degrau-3: 23px; }
  .t-ajuste { container-type: inline-size; width: 80%; }
  .t-ajuste [data-papel="display-ajuste"] { display: block; line-height: 1;
    font-size: clamp(var(--text-display-ajuste-min), calc(var(--ajuste) * 100cqi), var(--text-display-ajuste-max)); }
  body { margin: 0; font: var(--text-corpo)/var(--text-corpo--line-height) system-ui, sans-serif; }
  h1 { font-size: var(--text-h1); line-height: var(--text-h1--line-height); margin: 0; }
  h2 { font-size: var(--text-h2); line-height: var(--text-h2--line-height); }
  small { font-size: var(--text-rotulo); line-height: var(--text-rotulo--line-height); display: block; }
  .display { font-size: var(--text-display); line-height: var(--text-display--line-height); }
  .so-leitor { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }`;
const SEM_DISPLAY = `<h1>O título da página</h1><p>O corpo do texto.</p><h2>Uma cena</h2><small>Um rótulo</small>`;
const CERTA = `${SEM_DISPLAY}
  <div class="display" data-papel="display">60</div>`;
const CASOS = {
  certa: { corpo: CERTA, espera: [] },
  fora: { corpo: CERTA + `<p style="font-size:21px">Um tamanho à mão</p>`, espera: ["a"] },
  "maior-que-h1": { corpo: CERTA.replace(' data-papel="display"', ""), espera: ["c"] },
  "dois-displays": { corpo: CERTA + `<div class="display" data-papel="display">32</div>`, espera: ["d"] },
  decorativo: { corpo: CERTA + `<span aria-hidden="true" style="font-size:200px;display:block">7</span>`, espera: ["a", "c"] },
  "svg-e-oculto": { corpo: CERTA + `<svg width="300" height="120"><text x="0" y="100" font-size="90">Mapa</text></svg><span class="so-leitor" style="font-size:9px">só para o leitor</span>`, espera: [] },
  entrelinha: { corpo: CERTA + `<p style="line-height:1.2">A entrelinha fora do token.</p>`, espera: ["e"] },
  "sem-escala": { corpo: `<h1>Sem tokens</h1><p>Texto.</p>`, folha: "body{font-size:16px}", espera: ["f"] },
  "h1-menor": { corpo: `<h1 style="font-size:var(--text-h2);line-height:var(--text-h2--line-height)">Outro h1</h1><p>Texto.</p>`, espera: [] },
  // A folha com os tokens vem de outra origem: o navegador a aplica, mas não deixa a página ler as regras (como no file://).
  "folha-ilegivel": { corpo: CERTA, folha: "", folhaDeFora: true, espera: ["g"] },
  // Desde 10.11.2026 (T14, D5 e D6): o display-ajuste, os displays declarados, a composição e a palavra longa.
  "ajuste-certo": { corpo: SEM_DISPLAY + `<div class="t-ajuste"><span data-papel="display-ajuste" style="--ajuste:0.2">Livre</span></div>`, espera: [] },
  "ajuste-errado": { corpo: SEM_DISPLAY + `<div class="t-ajuste"><span data-papel="display-ajuste" style="--ajuste:0.2;font-size:clamp(var(--text-display-ajuste-min), calc(0.26 * 100cqi), var(--text-display-ajuste-max))">Livre</span></div>`, espera: ["a"] },
  abertura: { corpo: `<h1 data-papel="display" class="display">A abertura</h1><p>O corpo.</p>`, espera: [] },
  "dois-declarados": { corpo: `<main data-displays="2">${CERTA}<div class="display" data-papel="display">32</div></main>`, espera: [] },
  "tres-com-dois": { corpo: `<main data-displays="2">${CERTA}<div class="display" data-papel="display">32</div><div class="display" data-papel="display">7</div></main>`, espera: ["d"] },
  "quatro-declarados": { corpo: `<main data-displays="4">${CERTA}${'<div class="display" data-papel="display">9</div>'.repeat(3)}</main>`, espera: ["i"] },
  "composicao-certa": { corpo: CERTA + `<div data-papel="composicao"><span style="font-size:var(--degrau-3)">três</span></div>`, espera: [] },
  "degrau-fora-da-composicao": { corpo: CERTA + `<p style="font-size:var(--degrau-3)">fora da peça</p>`, espera: ["a"] },
  "composicao-fora-da-razao": { corpo: CERTA + `<div data-papel="composicao"><span style="font-size:25px">solto</span></div>`, espera: ["a"] },
  "palavra-longa": { corpo: `<h1>Otorrinolaringologista</h1><p>O corpo.</p>`, espera: { 1440: [], 390: ["h"] } },
};

async function autoteste(navegador) {
  const ORIGEM = "http://autoteste.escala";
  const DE_FORA = "http://outra-origem.escala/folha.css";
  const preparar = async (ctx) => {
    await ctx.route(DE_FORA, (rota) => rota.fulfill({ contentType: "text/css", body: FOLHA }));
    await ctx.route(`${ORIGEM}/**`, (rota) => {
      const caso = CASOS[new URL(rota.request().url()).pathname.slice(1)];
      const vinculo = caso.folhaDeFora ? `<link rel="stylesheet" href="${DE_FORA}">` : "";
      return rota.fulfill({ contentType: "text/html", body: `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">${vinculo}<style>${caso.folha ?? FOLHA}</style></head><body>${caso.corpo}</body></html>` });
    });
  };
  let erros = 0;
  for (const largura of [1440, 390]) {
    for (const [nome, caso] of Object.entries(CASOS)) {
      const { paginas } = await conferir(navegador, ORIGEM, [`/${nome}`], largura, preparar);
      const achados = [...new Set([...paginas[0].falhas, ...paginas[0].avisos].map((f) => f.caso))].sort();
      const espera = Array.isArray(caso.espera) ? caso.espera : caso.espera[largura];
      const certo = JSON.stringify(achados) === JSON.stringify(espera);
      if (!certo) erros++;
      console.log(`${certo ? "ok" : "ERRO"} · ${largura} px · ${nome}: esperava [${espera.join(", ")}], deu [${achados.join(", ")}]${certo ? "" : " — " + [...paginas[0].falhas, ...paginas[0].avisos].map((f) => f.motivo).join("; ")}`);
    }
    // (b) sem o h1 de abertura: a página com o h1 marcado como display não entra na comparação.
    const { variaH1: comAbertura } = await conferir(navegador, ORIGEM, ["/certa", "/abertura"], largura, preparar);
    if (comAbertura) erros++;
    console.log(`${!comAbertura ? "ok" : "ERRO"} · ${largura} px · o h1 de abertura diferente entre páginas: esperava [], deu [${comAbertura ? "b" : ""}]`);
    // (b): a página certa e a do h1 menor, juntas, na mesma largura.
    const { variaH1, h1s } = await conferir(navegador, ORIGEM, ["/certa", "/h1-menor"], largura, preparar);
    if (!variaH1) erros++;
    console.log(`${variaH1 ? "ok" : "ERRO"} · ${largura} px · h1 entre páginas: esperava [b], deu [${variaH1 ? "b" : ""}] (${JSON.stringify(h1s)})`);
    const { variaH1: igual } = await conferir(navegador, ORIGEM, ["/certa", "/fora"], largura, preparar);
    if (igual) erros++;
    console.log(`${!igual ? "ok" : "ERRO"} · ${largura} px · h1 igual entre páginas: esperava [], deu [${igual ? "b" : ""}]`);
  }
  const total = 2 * (Object.keys(CASOS).length + 3);
  console.log(erros ? `autoteste: ${erros} de ${total} caso(s) errado(s)` : `autoteste: os ${total} casos conferem`);
  process.exitCode = erros ? 1 : 0;
}

// ---------- a régua ----------

const { chromium } = await import("playwright");
const navegador = await chromium.launch({ channel: "chrome" });
try {
  if (argumentos.includes("--autoteste")) {
    await autoteste(navegador);
  } else {
    if (!PAGINAS.length) throw new Error("Diga as páginas: --pagina=/ --pagina=/sobre");
    const relatorio = { quando: new Date().toISOString(), base: BASE, tolerancia: TOLERANCIA, prefixo: PREFIXO, larguras: [] };
    let falhas = 0;
    for (const largura of LARGURAS) {
      const r = await conferir(navegador, BASE, PAGINAS, largura);
      relatorio.larguras.push({ largura, ...r });
      for (const p of r.paginas) {
        falhas += p.falhas.length;
        console.log(`${p.caminho} · ${largura} px: ${Object.keys(p.escala).length} tokens, ${p.distintos} tamanhos em uso; h1 ${p.h1 ?? "—"} px (${p.razaoH1Corpo ?? "—"}× o corpo); ${p.displays} display — ${p.falhas.length ? `REPROVA (${p.falhas.length})` : "aprova"}`);
        console.log(`  a escala: ${Object.entries(p.escala).map(([n, v]) => `${n} ${String(v).replace(".", ",")}`).join(" · ")}`);
        for (const f of p.falhas) console.log(`  (${f.caso}) ${f.motivo}`);
        for (const a of p.avisos) console.log(`  aviso (${a.caso}) ${a.motivo}`);
      }
      if (r.variaH1) {
        falhas++;
        console.log(`(b) a ${largura} px, o h1 muda entre as páginas: ${Object.entries(r.h1s).map(([c, v]) => `${c} ${v} px`).join(", ")}`);
      }
    }
    await mkdir(".regua", { recursive: true });
    await writeFile(".regua/escala.json", JSON.stringify(relatorio, null, 2));
    console.log(falhas ? `REPROVA: ${falhas} ocorrência(s) fora da escala, do h1 único ou do display` : "APROVA: todo texto na escala; o mesmo h1 em todas as páginas");
    process.exitCode = falhas ? 1 : 0;
  }
} finally {
  await navegador.close();
}
