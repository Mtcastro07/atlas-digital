// ferramentas/comparar-com-a-tela.mjs — o comparador da construção: o site contra a tela quieta aprovada
// (registros/atlas/construcao-2026-11-19/contrato.md, seções 5.4, 5.6, 5.7 e 6.1). A fidelidade do kit
// (producao/base/ferramentas/conferir-fidelidade.mjs) só reprova a caixa, a família e o tamanho; a passada quieta (o
// raio, a cor, o filete, a sombra, o versalete, o tracking) se prova aqui. Só o Playwright e um servidor em 127.0.0.1.
//
// Para cada tela, a partir da cópia derivada (.regua/telas/<tela>.html, de ferramentas/telas-da-fidelidade.mjs):
//   1. as capturas: a tela e a janela do site, alinhada pela âncora de origem, a dpr 2, com movimento reduzido; em
//      <capturas>/<tela>/: tela.png, site.png, lado-a-lado.png e sobreposta.png (o site sobre a tela, a 50%);
//   2. os estilos computados, por âncora, no elemento e no primeiro elemento com texto: os quatro raios (o efetivo,
//      limitado à metade da caixa), o fundo (a cor e a presença de imagem), a cor, as bordas (a cor só onde há largura),
//      as sombras (sem as transparentes e as nulas), o tracking, o espaço entre palavras, o peso, a caixa, a opacidade e
//      a transformação efetiva (transform, translate, rotate e scale juntos); 0,5 px nos comprimentos, 2 por canal e
//      0,02 no alfa nas cores, 0,5 px nos números das sombras, 0,01 na escala da matriz;
//   3. os pixels, por âncora: as duas caixas alinhadas (cada captura recortada na própria caixa, no tamanho da maior); o
//      pixel diferente é o de algum canal a mais de 24; falha acima do limite (--limite, a fração da área; o padrão,
//      0,03, calibrado nas telas em 19.11.2026); os canvas não entram;
//   4. o texto: o innerText de cada âncora, com os espaços normalizados, sem o texto visualmente oculto (o sr-only, o
//      elemento com 2 px ou menos num eixo, o recortado por clip ou clip-path).
// A âncora que falta no site é falha do eixo "caixa". A falha que bate com uma entrada de desvios.json (a tela, a âncora
// e o eixo; no texto, também os dois valores) vira aviso, com a decisão. Na fidelidade do kit, a família e o tamanho só
// se registram com o campo "condutor" na entrada (a decisão dele; decisão 41, 26.11.2026). A entrada com "movimento": true
// só vale na rodada com --movimento (a fase de uma passiva infinita, provada com o giro congelado; a parte BN). Nos estados (--estados), a
// entrada é por propriedade: tela "11-estados", a âncora do par, eixo "estilo", tela_valor começando pela propriedade.
//
// Uso, da raiz, com o build servido (npm start -- -p 3100) e a trava tomada:
//   node ferramentas/comparar-com-a-tela.mjs [--tela=<nome>]... [--base=http://localhost:3100] [--largura=1440]
//     [--limite=0.03] [--capturas=<pasta>] [--desvios=<arquivo>]
//   --movimento            o site sem movimento reduzido, 4 s depois de chegar à origem; a porta é a dos pixels
//   --largura=1280|1920    só as capturas e o relatório, sem porta (a tela é de 1440)
//   --conferir-fidelidade=<pasta>   lê <pasta>/fidelidade-<tela>.json e falha em toda falha da ferramenta sem entrada
//   --giro                 o rastro do Chrome nos 3,5 s depois do load de /, a 1440 (a conta de ferramentas/regua/quadros.mjs)
//   --estados              a 11 e o site no repouso, no ponteiro, no foco (Tab) e no toque; e, com movimento reduzido,
//                          nenhum transform
//   --demos --saida=<pasta> [--relogio=<ISO>]   as rotas de app/demos a 1440 × 900 e a 390 × 844, dpr 2, movimento
//                          reduzido, no topo, o relógio fixo, os canvas mascarados; os tokens computados de cada uma;
//                          e o resumo dos estilos computados de cada elemento (com --ignorar-propriedades=<regex>, sem
//                          as propriedades que casam: as variáveis novas do :root, que toda peça herda e nenhuma demo usa)
//   --pastas=<antes>,<depois>   compara duas pastas de PNG pixel a pixel (e os .json, por igualdade)
//   --seo --saida=<pasta>  o robots, o sitemap, o llms.txt, o <head> e o JSON-LD das oito páginas e das demos, o
//                          X-Robots-Tag, e a estrutura (as section de main e os h2) do HTML servido
//   --autoteste            páginas sintéticas: iguais, um raio trocado, um texto trocado, um bloco pintado
// Saída: o resumo no terminal e o relatório em .regua/comparar.json (ou .regua/comparar-<modo>.json); sai com 1 se
// houver falha fora de desvios.json. Fica fora do build do Next.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createServer } from "node:http";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

import { lerPng } from "./regua/png.mjs";
import { analisar, CATEGORIAS } from "./regua/quadros.mjs";

const argumentos = process.argv.slice(2);
const op = (n) => argumentos.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3);
const tem = (n) => argumentos.some((a) => a === `--${n}` || a.startsWith(`--${n}=`));
const todas = (n) => argumentos.filter((a) => a.startsWith(`--${n}=`)).map((a) => a.slice(n.length + 3));
const RAIZ = process.cwd();
const R = "registros/atlas/construcao-2026-11-19";
const BASE = (op("base") ?? "http://localhost:3100").replace(/\/$/, "");
const LARGURA = Number(op("largura") ?? 1440);
const LIMITE = Number(op("limite") ?? 0.03);
const CAPTURAS = op("capturas") ?? `${R}/capturas`;
const DESVIOS = op("desvios") ?? `${R}/desvios.json`;
const PASTA_TELAS = op("pasta") ?? ".regua/telas";
const ESPERA = 300;
const DPR = 2;
export const TELAS = ["01-capa", "02-destaques", "04-passos", "05-orcamento", "09-fundacao", "10-portas", "06-fim", "07-para-quem-vitrine", "08-o-atlas", "p1-planos", "p2-o-trabalho", "p3-duvidas", "p4-orcamento", "p5-para-quem", "p6-o-atlas"];
export const PAGINAS = ["/", "/para-quem", "/planos", "/orcamento", "/o-trabalho", "/o-atlas", "/duvidas", "/acessibilidade"];
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const br = (v, c = 1) => Number(v).toFixed(c).replace(".", ",");

// ---------- dentro da página ----------

/**
 * As âncoras de um lado (a section.tela da cópia, ou a página do site), na janela: a caixa, os estilos normalizados do
 * elemento e do primeiro elemento com texto, o texto sem o oculto, e as caixas dos canvas.
 */
export function medirLado({ escopo, extras, seletor = "[data-ancora]" }) {
  const raiz = escopo ? document.querySelector(escopo) : document.body;
  const ref = escopo ? raiz.getBoundingClientRect() : { left: 0, top: 0 };
  const tela = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  const cor = (v) => {
    const m = v.match(/^rgba?\(([^)]+)\)$/);
    if (m) {
      const n = m[1].split(/[\s,/]+/).filter(Boolean).map(Number);
      return [n[0], n[1], n[2], n.length > 3 ? n[3] : 1];
    }
    if (v === "transparent") return [0, 0, 0, 0];
    // oklab(), oklch(), color(): pintado num pixel transparente e lido de volta, em sRGB de 8 bits.
    tela.clearRect(0, 0, 1, 1);
    tela.fillStyle = "#000";
    tela.fillStyle = v;
    tela.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = tela.getImageData(0, 0, 1, 1).data;
    return [r, g, b, +(a / 255).toFixed(3)];
  };
  const px = (v) => (v === "normal" || v === "auto" ? 0 : parseFloat(v) || 0);
  const dividir = (v) => {
    const partes = [];
    let nivel = 0;
    let atual = "";
    for (const ch of v) {
      if (ch === "(") nivel++;
      if (ch === ")") nivel--;
      if (ch === "," && !nivel) partes.push(atual.trim()), (atual = "");
      else atual += ch;
    }
    if (atual.trim()) partes.push(atual.trim());
    return partes;
  };
  const sombras = (v) =>
    v === "none"
      ? []
      : dividir(v)
          .map((s) => {
            const m = s.match(/(rgba?\([^)]*\)|oklab\([^)]*\)|oklch\([^)]*\)|color\([^)]*\)|#[0-9a-f]{3,8}\b|transparent)/i);
            const resto = m ? s.replace(m[0], "") : s;
            const n = [...resto.matchAll(/-?[\d.]+(?:e-?\d+)?px/g)].map((x) => parseFloat(x[0]));
            return { cor: m ? cor(m[0]) : [0, 0, 0, 1], n: [n[0] ?? 0, n[1] ?? 0, n[2] ?? 0, n[3] ?? 0], inset: /\binset\b/.test(s) };
          })
          .filter((s) => s.cor[3] > 0 && s.n.some((x) => x !== 0));
  const matriz = (cs) => {
    const m = new DOMMatrix();
    if (cs.translate && cs.translate !== "none") {
      const [x, y = "0px"] = cs.translate.split(" ");
      m.translateSelf(parseFloat(x) || 0, parseFloat(y) || 0);
    }
    if (cs.rotate && cs.rotate !== "none") m.rotateSelf(parseFloat(cs.rotate) || 0);
    if (cs.scale && cs.scale !== "none") {
      const [sx, sy = sx] = cs.scale.split(" ").map(Number);
      m.scaleSelf(sx, sy);
    }
    if (cs.transform && cs.transform !== "none") m.multiplySelf(new DOMMatrix(cs.transform));
    return [m.a, m.b, m.c, m.d, m.e, m.f].map((x) => +x.toFixed(4));
  };
  const estilo = (el) => {
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const raio = (v) => {
      const h = v.split(" ")[0];
      const n = h.endsWith("%") ? (parseFloat(h) / 100) * Math.min(r.width, r.height) : parseFloat(h) || 0;
      // A pílula é pílula em qualquer altura: o raio que chega à metade do lado menor vale como "pílula" (-1).
      return n >= Math.min(r.width, r.height) / 2 - 0.5 && Math.min(r.width, r.height) > 0 ? -1 : +n.toFixed(2);
    };
    const lados = ["top", "right", "bottom", "left"];
    const o = {
      raios: ["top-left", "top-right", "bottom-right", "bottom-left"].map((c) => raio(cs.getPropertyValue(`border-${c}-radius`))),
      fundo: cor(cs.backgroundColor),
      imagem: cs.backgroundImage !== "none",
      cor: cor(cs.color),
      bordas: lados.map((l) => ({ w: px(cs.getPropertyValue(`border-${l}-width`)) * (cs.getPropertyValue(`border-${l}-style`) === "none" ? 0 : 1), c: cor(cs.getPropertyValue(`border-${l}-color`)) })),
      sombras: sombras(cs.boxShadow),
      letras: +px(cs.letterSpacing).toFixed(3),
      palavras: +px(cs.wordSpacing).toFixed(3),
      peso: Number(cs.fontWeight),
      caixa: cs.textTransform,
      opacidade: Number(cs.opacity),
      matriz: matriz(cs),
    };
    // A camada que pinta a peça inteira (o ::before ou o ::after absoluto, a no máximo 1 px da borda, opaco: a barra do
    // cabeçalho troca de tom assim, contrato 4.13) conta como o fundo, a sombra e a cor da borda dela, se a peça não
    // pinta os seus.
    if (o.fundo[3] === 0 && !o.imagem && !o.sombras.length)
      for (const pseudo of ["::after", "::before"]) {
        const ps = getComputedStyle(el, pseudo);
        const cobre = ["top", "right", "bottom", "left"].every((l) => Math.abs(px(ps.getPropertyValue(l))) <= 1);
        if (ps.content === "none" || ps.position !== "absolute" || !cobre || Number(ps.opacity) < 0.99 || ps.display === "none") continue;
        const fundo = cor(ps.backgroundColor);
        if (fundo[3] === 0) continue;
        o.fundo = fundo;
        o.sombras = sombras(ps.boxShadow);
        o.bordas = o.bordas.map((b, i) => (b.c[3] === 0 ? { ...b, c: cor(ps.getPropertyValue(`border-${lados[i]}-color`)) } : b));
        o.camada = pseudo;
        break;
      }
    if (extras) {
      o.contorno = { estilo: cs.outlineStyle, w: cs.outlineStyle === "none" ? 0 : px(cs.outlineWidth), c: cor(cs.outlineColor), afastamento: cs.outlineStyle === "none" ? 0 : px(cs.outlineOffset) };
      o.sublinhado = { linha: cs.textDecorationLine, espessura: cs.textDecorationThickness };
    }
    return o;
  };
  const primeiroTexto = (el) => {
    const andar = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let no = andar.nextNode(); no; no = andar.nextNode()) {
      const pai = no.parentElement;
      if (!no.textContent.trim() || !pai || pai.closest("script, style, noscript, template, svg")) continue;
      const cs = getComputedStyle(pai);
      if (cs.display === "none" || cs.visibility === "hidden" || !pai.getClientRects().length) continue;
      return pai;
    }
    return null;
  };
  // O texto visualmente oculto: marcado, escondido de verdade para o innerText, e devolvido depois.
  const oculto = (el) => {
    if (el.classList.contains("sr-only")) return true;
    const cs = getComputedStyle(el);
    if (cs.display === "contents" || !el.getClientRects().length) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 2 || r.height <= 2) return true;
    if (cs.clip && cs.clip !== "auto" && /^rect\(\s*0(px)?[\s,]+0(px)?[\s,]+0(px)?[\s,]+0(px)?\s*\)$/.test(cs.clip)) return true;
    return /inset\(\s*(50|100)%|circle\(\s*0(px)?\s*(at|\))/.test(cs.clipPath);
  };
  const marcados = [];
  for (const el of raiz.querySelectorAll("*")) {
    if (el.closest("svg") && el.tagName.toLowerCase() !== "svg") continue;
    if (el.parentElement?.closest("[data-cmp-oculto]")) continue;
    if (oculto(el)) el.setAttribute("data-cmp-oculto", ""), marcados.push(el);
  }
  const ancoras = [...raiz.querySelectorAll(seletor)].map((el) => {
    const r = el.getBoundingClientRect();
    const t = primeiroTexto(el);
    return {
      nome: el.dataset.ancora ?? el.dataset.cmpAlvo,
      caixa: { x: +(r.left - ref.left).toFixed(1), y: +(r.top - ref.top).toFixed(1), l: +r.width.toFixed(1), a: +r.height.toFixed(1) },
      el: estilo(el),
      texto1: t && t !== el ? estilo(t) : null,
      exemplo: t ? t.textContent.trim().slice(0, 40) : null,
    };
  });
  const folha = document.createElement("style");
  folha.textContent = "[data-cmp-oculto]{display:none!important}";
  document.head.append(folha);
  const els = [...raiz.querySelectorAll(seletor)];
  ancoras.forEach((a, i) => (a.texto = els[i].closest("[data-cmp-oculto]") ? "" : (els[i].innerText ?? "").replace(/\s+/g, " ").trim()));
  folha.remove();
  for (const el of marcados) el.removeAttribute("data-cmp-oculto");
  const canvas = [...raiz.querySelectorAll("canvas")].map((c) => {
    const r = c.getBoundingClientRect();
    return { x: r.left - ref.left, y: r.top - ref.top, l: r.width, a: r.height };
  });
  return { ancoras, canvas };
}

// ---------- as comparações (no Node) ----------

const difCor = (a, b) => Math.max(...[0, 1, 2].map((i) => Math.abs(a[i] - b[i]))) > 2 || Math.abs(a[3] - b[3]) > 0.02;
const transparente = (c) => c[3] === 0;
const corTexto = (c) => `rgba(${c.slice(0, 3).join(",")},${c[3]})`;

/** As diferenças de estilo entre dois elementos normalizados. */
export function compararEstilo(a, b) {
  const d = [];
  const comp = (prop, va, vb, fora) => fora && d.push({ prop, tela: va, site: vb });
  a.raios.forEach((r, i) => comp(`raio ${["sup-esq", "sup-dir", "inf-dir", "inf-esq"][i]}`, r, b.raios[i], Math.abs(r - b.raios[i]) > 0.5));
  comp("fundo", corTexto(a.fundo), corTexto(b.fundo), !(transparente(a.fundo) && transparente(b.fundo)) && difCor(a.fundo, b.fundo));
  comp("imagem de fundo", a.imagem, b.imagem, a.imagem !== b.imagem);
  comp("cor", corTexto(a.cor), corTexto(b.cor), difCor(a.cor, b.cor));
  a.bordas.forEach((x, i) => {
    const lado = ["sup", "dir", "inf", "esq"][i];
    const y = b.bordas[i];
    comp(`borda ${lado}`, x.w, y.w, Math.abs(x.w - y.w) > 0.5);
    if (x.w > 0 && y.w > 0) comp(`cor da borda ${lado}`, corTexto(x.c), corTexto(y.c), difCor(x.c, y.c));
  });
  const sa = a.sombras;
  const sb = b.sombras;
  if (sa.length !== sb.length) comp("sombras", sa.length, sb.length, true);
  else
    sa.forEach((s, i) => {
      const t = sb[i];
      const numero = (z) => `${z.inset ? "inset " : ""}${z.n.join(" ")} ${corTexto(z.cor)}`;
      comp(`sombra ${i + 1}`, numero(s), numero(t), s.inset !== t.inset || difCor(s.cor, t.cor) || s.n.some((n, k) => Math.abs(n - t.n[k]) > 0.5));
    });
  comp("letter-spacing", a.letras, b.letras, Math.abs(a.letras - b.letras) > 0.5);
  comp("word-spacing", a.palavras, b.palavras, Math.abs(a.palavras - b.palavras) > 0.5);
  comp("font-weight", a.peso, b.peso, a.peso !== b.peso);
  comp("text-transform", a.caixa, b.caixa, a.caixa !== b.caixa);
  comp("opacity", a.opacidade, b.opacidade, Math.abs(a.opacidade - b.opacidade) > 0.02);
  comp("transform", a.matriz.join(","), b.matriz.join(","), a.matriz.some((v, i) => Math.abs(v - b.matriz[i]) > (i < 4 ? 0.01 : 0.5)));
  if (a.contorno && b.contorno) {
    comp("outline-width", a.contorno.w, b.contorno.w, Math.abs(a.contorno.w - b.contorno.w) > 0.5);
    if (a.contorno.w > 0 && b.contorno.w > 0) {
      comp("outline-color", corTexto(a.contorno.c), corTexto(b.contorno.c), difCor(a.contorno.c, b.contorno.c));
      comp("outline-offset", a.contorno.afastamento, b.contorno.afastamento, Math.abs(a.contorno.afastamento - b.contorno.afastamento) > 0.5);
    }
    const ka = a.sublinhado.linha.includes("underline");
    const kb = b.sublinhado.linha.includes("underline");
    comp("text-decoration-line", a.sublinhado.linha, b.sublinhado.linha, ka !== kb);
    if (ka && kb) {
      const ea = a.sublinhado.espessura;
      const eb = b.sublinhado.espessura;
      comp("text-decoration-thickness", ea, eb, /px$/.test(ea) && /px$/.test(eb) ? Math.abs(parseFloat(ea) - parseFloat(eb)) > 0.5 : ea !== eb);
    }
  }
  return d;
}

/**
 * Os pixels diferentes (algum canal a mais de 24) de uma âncora, fora dos canvas: as duas caixas alinhadas, cada captura
 * recortada na própria caixa (arredondada ao pixel do aparelho), no tamanho da maior. Assim a posição, que a fidelidade
 * confere, não entra duas vezes: a calibração de 19.11.2026 (registros/atlas/construcao-2026-11-19/parte-S.md) mediu,
 * nas 15 telas, 0% com a tela deslocada 0,5, 1 e 3 px e alinhada, contra 3,7% de mediana e 29,5% de máximo sem alinhar.
 */
export function contarPixels(A, B, caixaA, caixaB = caixaA, excluirA = [], excluirB = [], dpr = DPR) {
  const largura = Math.ceil(Math.max(caixaA.l, caixaB.l) * dpr);
  const altura = Math.ceil(Math.max(caixaA.a, caixaB.a) * dpr);
  const [ax, ay, bx, by] = [caixaA.x, caixaA.y, caixaB.x, caixaB.y].map((v) => Math.round(v * dpr));
  const dentro = (lista, x, y) => lista.some((c) => x >= c.x * dpr && x < (c.x + c.l) * dpr && y >= c.y * dpr && y < (c.y + c.a) * dpr);
  let n = 0;
  let area = 0;
  for (let y = 0; y < altura; y++)
    for (let x = 0; x < largura; x++) {
      const [xa, ya, xb, yb] = [ax + x, ay + y, bx + x, by + y];
      if (xa < 0 || ya < 0 || xb < 0 || yb < 0 || xa >= A.largura || ya >= A.altura || xb >= B.largura || yb >= B.altura) continue;
      if ((excluirA.length && dentro(excluirA, xa, ya)) || (excluirB.length && dentro(excluirB, xb, yb))) continue;
      area++;
      const i = (ya * A.largura + xa) * A.canais;
      const j = (yb * B.largura + xb) * B.canais;
      if (Math.abs(A.px[i] - B.px[j]) > 24 || Math.abs(A.px[i + 1] - B.px[j + 1]) > 24 || Math.abs(A.px[i + 2] - B.px[j + 2]) > 24) n++;
    }
  return { n, area, fracao: area ? n / area : 0 };
}

// ---------- os desvios registrados ----------

function lerDesvios(arquivo) {
  if (!existsSync(arquivo)) return [];
  const dados = JSON.parse(readFileSync(arquivo, "utf8"));
  if (!Array.isArray(dados.desvios)) throw new Error(`${arquivo}: sem a lista "desvios"`);
  return dados.desvios;
}

/** Troca a falha que bate com uma entrada por um aviso que cita a decisão. Devolve { falhas, avisos }. */
export function aplicarDesvios(falhas, desvios) {
  const ficam = [];
  const avisos = [];
  for (const f of falhas) {
    const e = desvios.find(
      (d) =>
        d.tela === f.tela &&
        d.ancora === f.ancora &&
        d.eixo === f.eixo &&
        (f.eixo !== "texto" || ((!d.tela_valor || (f.tela_valor ?? "").includes(d.tela_valor)) && (!d.site_valor || (f.site_valor ?? "").includes(d.site_valor)))),
    );
    if (e) avisos.push({ ...f, decisao: e.decisao, motivo: `${f.motivo} (desvio registrado: ${e.decisao}, ${e.data})` });
    else ficam.push(f);
  }
  return { falhas: ficam, avisos };
}

/** A família e o tamanho só se registram com a entrada que traz o campo "condutor" (o número da decisão dele em
 *  decisoes.md; decisão 41, 26.11.2026); sem ele, voltam à construção. Os demais eixos, como em aplicarDesvios. */
export function registrarFidelidade(brutas, desvios) {
  const letra = (f) => f.eixo === "familia" || f.eixo === "tamanho";
  const a = aplicarDesvios(brutas.filter((f) => !letra(f)), desvios);
  const b = aplicarDesvios(brutas.filter(letra), desvios.filter((d) => d.condutor));
  return { falhas: [...a.falhas, ...b.falhas], avisos: [...a.avisos, ...b.avisos] };
}

// ---------- o servidor local ----------

const TIPOS = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2", ".woff": "font/woff" };

export async function servir(fonte) {
  const servidor = createServer((pedido, resposta) => {
    const caminho = decodeURIComponent(new URL(pedido.url, "http://x").pathname);
    if (typeof fonte !== "string") {
      const corpo = fonte.get(caminho);
      if (corpo === undefined) return resposta.writeHead(404).end();
      resposta.writeHead(200, { "content-type": TIPOS[path.extname(caminho)] ?? TIPOS[".html"], "cache-control": "no-store" });
      return resposta.end(corpo);
    }
    const arquivo = path.join(fonte, caminho);
    if (!arquivo.startsWith(fonte + path.sep) || !existsSync(arquivo) || !statSync(arquivo).isFile()) return resposta.writeHead(404).end();
    resposta.writeHead(200, { "content-type": TIPOS[path.extname(arquivo).toLowerCase()] ?? "application/octet-stream", "cache-control": "no-store" });
    resposta.end(readFileSync(arquivo));
  });
  await new Promise((pronto) => servidor.listen(0, "127.0.0.1", pronto));
  return { servidor, origem: `http://127.0.0.1:${servidor.address().port}` };
}

// E7 (contrato, seção 11): a barra de rolagem escondida, como num Mac de barra sobreposta. O Chrome de medida desenha a
// barra clássica, e o scrollbar-gutter: stable do site deixa a página a 1425 px (as âncoras da cena 7,5 px fora); nem o
// --hide-scrollbars nem o Emulation.setScrollbarsHidden tiram a calha (medido). A folha adotada não entra no DOM (a
// hidratação não a vê) e só zera a largura da barra; nenhuma propriedade que o comparador confere muda.
export async function semBarra(ctx) {
  await ctx.addInitScript(() => {
    const folha = new CSSStyleSheet();
    folha.replaceSync("html{scrollbar-width:none!important}");
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, folha];
  });
  return ctx;
}

const quadros = (p) => p.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
// As fontes e as imagens à vista (a que está escondida, ou abaixo da janela com carga preguiçosa, nunca chega), com teto
// de 5 s.
const imagensProntas = (p) =>
  p.evaluate(async () => {
    await document.fonts.ready;
    const avista = [...document.images].filter((i) => i.getClientRects().length && i.getBoundingClientRect().top < innerHeight && i.getBoundingClientRect().bottom > 0);
    const prontas = Promise.all(avista.map((i) => (i.complete ? i.decode?.().catch(() => {}) : new Promise((r) => { i.addEventListener("load", r, { once: true }); i.addEventListener("error", r, { once: true }); }))));
    await Promise.race([prontas, new Promise((r) => setTimeout(r, 5000))]);
  });

/** O lado a lado e a sobreposição, montados no próprio Chrome (sem codificador de PNG). */
async function compor(navegador, pngTela, pngSite, pasta) {
  const a = lerPng(pngTela);
  const b = lerPng(pngSite);
  const ctx = await navegador.newContext({ viewport: { width: a.largura + b.largura, height: Math.max(a.altura, b.altura) }, deviceScaleFactor: 1 });
  try {
    const p = await ctx.newPage();
    const url = (buf) => `data:image/png;base64,${buf.toString("base64")}`;
    await p.setContent(`<body style="margin:0;display:flex;background:#fff"><img src="${url(pngTela)}"><img src="${url(pngSite)}"></body>`);
    await imagensProntas(p);
    writeFileSync(path.join(pasta, "lado-a-lado.png"), await p.screenshot());
    await p.setViewportSize({ width: Math.max(a.largura, b.largura), height: Math.max(a.altura, b.altura) });
    await p.setContent(`<body style="margin:0;background:#fff"><div style="position:relative"><img src="${url(pngTela)}" style="display:block"><img src="${url(pngSite)}" style="position:absolute;left:0;top:0;opacity:.5"></div></body>`);
    await imagensProntas(p);
    writeFileSync(path.join(pasta, "sobreposta.png"), await p.screenshot());
  } finally {
    await ctx.close();
  }
}

// ---------- uma tela ----------

/**
 * Compara uma tela (o endereço da cópia) com o site (a base). Devolve a linha do relatório: as âncoras conferidas, as
 * falhas (eixo caixa, estilo, pixel ou texto) e o caminho das capturas.
 */
export async function compararTela(navegador, { nome, copia, base, movimento = false, largura = 1440, pasta, limite = LIMITE }) {
  const linha = { tela: nome, pagina: null, origem: null, largura, movimento, ancoras: [], falhas: [], avisos: [] };
  const falha = (eixo, ancora, motivo, extra = {}) => linha.falhas.push({ tela: nome, ancora, eixo, motivo, ...extra });
  const ctxT = await semBarra(await navegador.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: DPR, reducedMotion: "reduce" }));
  const ctxS = await semBarra(await navegador.newContext({ viewport: { width: largura, height: 900 }, deviceScaleFactor: DPR, reducedMotion: movimento ? "no-preference" : "reduce" }));
  try {
    const pt = await ctxT.newPage();
    const rt = await pt.goto(copia, { waitUntil: "load" });
    if (!rt || rt.status() >= 400) throw new Error(`a cópia não abriu: ${copia}`);
    await imagensProntas(pt);
    const info = await pt.evaluate(() => {
      const t = document.querySelector("section.tela[data-tela]");
      const r = t.getBoundingClientRect();
      return { pagina: t.dataset.pagina ?? null, origem: t.dataset.origem ?? null, x: r.left, y: r.top, l: r.width, a: r.height };
    });
    Object.assign(linha, { pagina: info.pagina, origem: info.origem });
    const naTela = await pt.evaluate(medirLado, { escopo: "section.tela[data-tela]" });
    const pngTela = await pt.screenshot({ clip: { x: info.x, y: info.y, width: info.l, height: info.a } });

    const ps = await ctxS.newPage();
    const rs = await ps.goto(new URL(info.pagina, base).href, { waitUntil: "load" }).catch((e) => ({ erro: e.message }));
    if (!rs || rs.erro || rs.status() >= 400) {
      falha("caixa", null, `a página ${info.pagina} não abriu (${rs?.erro ?? rs?.status?.() ?? "sem resposta"})`);
      return linha;
    }
    await imagensProntas(ps);
    await esperar(ESPERA);
    let deslocamento = 0;
    if (info.origem) {
      const naOrigem = naTela.ancoras.find((a) => a.nome === info.origem);
      const alto = await ps.evaluate((n) => {
        const e = document.querySelector(`[data-ancora="${n}"]`);
        return e ? e.getBoundingClientRect().top + scrollY : null;
      }, info.origem);
      if (alto === null) falha("caixa", info.origem, `a âncora de origem "${info.origem}" não existe na página: a janela fica no alto`);
      else deslocamento = alto - naOrigem.caixa.y;
    }
    await ps.evaluate((y) => scrollTo({ top: Math.max(0, y), behavior: "instant" }), deslocamento);
    await quadros(ps);
    await esperar(movimento ? 4000 : 150);
    await imagensProntas(ps);
    const noSite = await ps.evaluate(medirLado, { escopo: null });
    const pngSite = await ps.screenshot();
    mkdirSync(pasta, { recursive: true });
    writeFileSync(path.join(pasta, "tela.png"), pngTela);
    writeFileSync(path.join(pasta, "site.png"), pngSite);
    await compor(navegador, pngTela, pngSite, pasta);
    if (largura !== 1440) return linha; // só as capturas: a tela é de 1440

    const A = lerPng(pngTela);
    const B = lerPng(pngSite);
    const repetidas = (lista) => new Set(lista.map((a) => a.nome).filter((n, i, l) => l.indexOf(n) !== i));
    const repetidasNoSite = repetidas(noSite.ancoras);
    for (const a of naTela.ancoras) {
      const s = noSite.ancoras.find((b) => b.nome === a.nome);
      if (!s) {
        falha("caixa", a.nome, `a âncora "${a.nome}" não existe na página ${info.pagina}`);
        continue;
      }
      if (repetidasNoSite.has(a.nome)) falha("caixa", a.nome, `a âncora "${a.nome}" aparece mais de uma vez na página ${info.pagina}`);
      const conferida = { ancora: a.nome, tela: a.caixa, site: s.caixa };
      // 2. os estilos
      if (!movimento) {
        const dif = compararEstilo(a.el, s.el).map((x) => ({ ...x, lugar: "elemento" }));
        if (a.texto1 && s.texto1) dif.push(...compararEstilo(a.texto1, s.texto1).map((x) => ({ ...x, lugar: "texto" })));
        if (dif.length) falha("estilo", a.nome, `os estilos diferem: ${dif.map((x) => `${x.lugar === "texto" ? "(no texto) " : ""}${x.prop} ${x.tela} na tela, ${x.site} no site`).join("; ")}`, { diferencas: dif });
      }
      // 3. os pixels
      const px = contarPixels(A, B, a.caixa, s.caixa, naTela.canvas, noSite.canvas);
      conferida.pixels = { diferentes: px.n, area: px.area, fracao: +px.fracao.toFixed(4) };
      if (px.area && px.fracao > limite) falha("pixel", a.nome, `${br(px.fracao * 100, 2)}% dos pixels diferem (o limite: ${br(limite * 100, 1)}%; ${px.n} de ${px.area}, com as caixas alinhadas: na tela x ${br(a.caixa.x)} y ${br(a.caixa.y)}, ${br(a.caixa.l)} × ${br(a.caixa.a)}; no site x ${br(s.caixa.x)} y ${br(s.caixa.y)}, ${br(s.caixa.l)} × ${br(s.caixa.a)})`, { fracao: px.fracao });
      // 4. o texto
      if (!movimento && a.texto !== s.texto) falha("texto", a.nome, `o texto difere: "${a.texto.slice(0, 160)}" na tela, "${s.texto.slice(0, 160)}" no site`, { tela_valor: a.texto, site_valor: s.texto });
      linha.ancoras.push(conferida);
    }
    return linha;
  } finally {
    await ctxT.close();
    await ctxS.close();
  }
}

// ---------- os modos ----------

async function modoTelas(navegador) {
  execGerador();
  const desvios = lerDesvios(DESVIOS);
  const nomes = todas("tela").length ? todas("tela") : TELAS;
  const movimento = tem("movimento");
  const { servidor, origem } = await servir(RAIZ);
  const relatorio = { quando: new Date().toISOString(), base: BASE, largura: LARGURA, movimento, limite: LIMITE, telas: [], falhas: [], avisos: [] };
  try {
    for (const nome of nomes) {
      const sufixo = [movimento && "movimento", LARGURA !== 1440 && String(LARGURA)].filter(Boolean).join("-");
      const pasta = path.join(CAPTURAS, nome, sufixo);
      const linha = await compararTela(navegador, { nome, copia: `${origem}/${PASTA_TELAS}/${nome}.html`, base: BASE, movimento, largura: LARGURA, pasta });
      // Com movimento, a porta é a dos pixels (o mesmo limite); a 1280 e a 1920, só as capturas.
      const portaveis = linha.falhas.filter((f) => !movimento || f.eixo === "pixel" || f.eixo === "caixa");
      // a entrada com "movimento": true só vale com --movimento (a fase de uma passiva infinita; a parte BN)
      const { falhas, avisos } = aplicarDesvios(portaveis, desvios.filter((d) => !d.movimento || movimento));
      linha.falhas = falhas;
      linha.avisos.push(...avisos);
      relatorio.telas.push(linha);
      relatorio.falhas.push(...falhas);
      relatorio.avisos.push(...avisos);
      const porEixo = (lista) => ["caixa", "estilo", "pixel", "texto"].map((e) => `${e} ${lista.filter((f) => f.eixo === e).length}`).join(", ");
      console.log(`${nome} → ${linha.pagina}${linha.origem ? ` (origem ${linha.origem})` : ""}${LARGURA !== 1440 ? ` · ${LARGURA} px, só as capturas` : ""}: ${linha.ancoras.length} âncora(s); ${falhas.length ? `REPROVA (${porEixo(falhas)})` : "aprova"}${avisos.length ? `; ${avisos.length} desvio(s) registrado(s)` : ""} — ${pasta}`);
      for (const f of falhas) console.log(`  (${f.eixo}) ${f.ancora ?? "-"}: ${f.motivo}`);
      for (const a of avisos) console.log(`  aviso (${a.eixo}) ${a.ancora}: ${a.motivo}`);
    }
  } finally {
    servidor.close();
  }
  if (LARGURA !== 1440) relatorio.falhas = [];
  return relatorio;
}

/** A fidelidade do kit, conferida contra desvios.json: toda falha da ferramenta tem a entrada correspondente. */
function modoFidelidade() {
  const pasta = op("conferir-fidelidade");
  if (!pasta) throw new Error("--conferir-fidelidade=<pasta>: a pasta com os fidelidade-<tela>.json (.regua/<parte>)");
  const desvios = lerDesvios(DESVIOS);
  const relatorio = { quando: new Date().toISOString(), pasta, telas: [], falhas: [], avisos: [] };
  const EIXO = { caixa: "caixa", falta: "caixa", repetida: "caixa", origem: "caixa", pagina: "caixa", tela: "caixa", nada: "caixa", texto: "texto" };
  for (const nome of todas("tela").length ? todas("tela") : TELAS) {
    const arquivo = path.join(pasta, `fidelidade-${nome}.json`);
    if (!existsSync(arquivo)) {
      relatorio.falhas.push({ tela: nome, ancora: null, eixo: "caixa", motivo: `sem ${arquivo}` });
      console.log(`${nome}: sem ${arquivo}`);
      continue;
    }
    const r = JSON.parse(readFileSync(arquivo, "utf8"));
    const brutas = (r.falhas ?? []).map((f) => ({ tela: nome, ancora: f.ancora, codigo: f.codigo, eixo: EIXO[f.codigo] ?? f.codigo, motivo: `(${f.codigo}) ${f.motivo}` }));
    const { falhas, avisos } = registrarFidelidade(brutas, desvios);
    relatorio.telas.push({ tela: nome, falhas, avisos });
    relatorio.falhas.push(...falhas);
    relatorio.avisos.push(...avisos);
    console.log(`${nome}: ${falhas.length ? `REPROVA (${falhas.length} falha(s) da fidelidade sem entrada)` : "aprova"}${avisos.length ? `; ${avisos.length} registrada(s)` : ""}`);
    for (const f of falhas) console.log(`  ${f.motivo}`);
  }
  return relatorio;
}

/** O giro da carga: o rastro dos 3,5 s depois do load de /, a 1440, a mediana de --vezes (3). */
async function modoGiro(navegador) {
  const vezes = Number(op("vezes") ?? 3);
  const medidas = [];
  for (let v = 0; v < vezes; v++) {
    const ctx = await navegador.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    try {
      const p = await ctx.newPage();
      const cdp = await ctx.newCDPSession(p);
      await p.goto(`${BASE}/`, { waitUntil: "load", timeout: 60_000 });
      const eventos = [];
      cdp.on("Tracing.dataCollected", (e) => eventos.push(...e.value));
      const fim = new Promise((r) => cdp.once("Tracing.tracingComplete", r));
      await cdp.send("Tracing.start", { categories: CATEGORIAS, transferMode: "ReportEvents" });
      await esperar(3500);
      await cdp.send("Tracing.end");
      await fim;
      const m = analisar(eventos);
      medidas.push({ emDia: m.emDia, p95: m.p95, pior: m.pior, quadros: m.quadros, gpuP95Ms: m.gpu?.p95Ms ?? null, vsync: m.vsync });
    } finally {
      await ctx.close();
    }
  }
  const mediana = (v) => {
    const s = v.filter((x) => x != null).sort((a, b) => a - b);
    return s.length ? s[Math.floor((s.length - 1) / 2)] : null;
  };
  const med = { emDia: mediana(medidas.map((m) => m.emDia)), p95: mediana(medidas.map((m) => m.p95)), pior: mediana(medidas.map((m) => m.pior)), gpuP95Ms: mediana(medidas.map((m) => m.gpuP95Ms)) };
  const falhas = [];
  // Sem nenhuma batida ativa (nada se mexe depois do load), o em dia é nulo: nada a reprovar.
  if (med.emDia != null && med.emDia < 0.95) falhas.push({ eixo: "giro", motivo: `em dia ${br(med.emDia * 100)}% (< 95%)` });
  if (med.p95 != null && med.p95 > 1) falhas.push({ eixo: "giro", motivo: `p95 de ${med.p95} batidas (> 1)` });
  if (med.pior != null && med.pior > 3) falhas.push({ eixo: "giro", motivo: `pior de ${med.pior} batidas (> 3)` });
  console.log(`giro de /, 3,5 s depois do load, 1440: em dia ${med.emDia == null ? "— (nada se mexeu)" : br(med.emDia * 100) + "%"}; p95 ${med.p95 ?? "—"} batida(s); pior ${med.pior ?? "—"}; GPU p95 ${med.gpuP95Ms ?? "—"} ms — ${falhas.length ? "REPROVA" : "aprova"} (${vezes} vezes: ${medidas.map((m) => `${m.emDia == null ? "—" : br(m.emDia * 100)}%/${m.pior ?? "—"}`).join(", ")})`);
  return { quando: new Date().toISOString(), base: BASE, mediana: med, vezes: medidas, falhas, avisos: [] };
}

/** Os pares de 5.7: a âncora da 11 e o seletor dentro de cada célula; a página e os seletores do site, em ordem. */
export const PARES = [
  { ancora: "acao", naTela: ".acao", pagina: "/", site: ['[data-ancora="capa-acoes"] a >> nth=0', 'main a:has-text("Ver os sites de exemplo") >> nth=0'], dono: "S (o botão) e A (o size da capa)" },
  { ancora: "vinculo", naTela: ".vinculo a", pagina: "/", site: ['[data-ancora="capa-acoes"] a:has-text("Montar orçamento")', 'main section >> nth=0 >> a:has-text("Montar orçamento")'], dono: "S (.vd-vinculo)" },
  { ancora: "item-do-cabecalho", naTela: "nav > *", pagina: "/", site: ["header nav a >> nth=0"], dono: "S" },
  { ancora: "acao-na-nevoa", naTela: ".preparar", pagina: "/", site: ['[data-ancora="preparar"]', 'main :is(a, button):has-text("Preparar mensagem") >> nth=0'], dono: "S (o botão) e C (o montador)" },
  { ancora: "vinculo-na-nevoa", naTela: ".vinc", pagina: "/para-quem", site: ['[data-ancora="saida-e-volta-deposito"] a:has-text("Montar orçamento")'], dono: "S (.vd-vinculo) e B (a placa)" },
  // E8: a 11 desenha a porta compacta (Planos, raio 18); o par é a compacta do site, e não a porta grande de Para quem.
  { ancora: "porta", naTela: ".porta", pagina: "/", site: ['[data-ancora="portas"] [data-peca="porta-compacta"]:has-text("Planos")', '[data-peca="porta-compacta"] >> nth=0'], dono: "A" },
];
const ESTADOS = ["repouso", "ponteiro", "foco", "toque"];

async function modoEstados(navegador) {
  const { servidor, origem } = await servir(RAIZ);
  const relatorio = { quando: new Date().toISOString(), base: BASE, pares: [], falhas: [], avisos: [] };
  const desvios = lerDesvios(DESVIOS);
  try {
    for (const reduzido of [false, true]) {
      const modo = reduzido ? "reduce" : "no-preference";
      const ctxT = await semBarra(await navegador.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: modo }));
      const ctxS = await semBarra(await navegador.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, reducedMotion: modo }));
      try {
        const pt = await ctxT.newPage();
        await pt.goto(`${origem}/direcao/telas-quietas/11-estados.html`, { waitUntil: "load" });
        await imagensProntas(pt);
        await esperar(400);
        const ps = await ctxS.newPage();
        for (const par of PARES) {
          // Na 11, o elemento de cada célula (repouso, ponteiro, foco, toque), marcado e medido como no comparador.
          await pt.evaluate((par) => document.querySelectorAll(`[data-ancora="${par.ancora}"] > .celula`).forEach((c, i) => c.querySelector(par.naTela)?.setAttribute("data-cmp-alvo", String(i))), par);
          const naTela = (await pt.evaluate(medirLado, { escopo: null, extras: true, seletor: "[data-cmp-alvo]" })).ancoras;
          await pt.evaluate(() => document.querySelectorAll("[data-cmp-alvo]").forEach((e) => e.removeAttribute("data-cmp-alvo")));
          await ps.goto(`${BASE}${par.pagina}`, { waitUntil: "load" });
          await imagensProntas(ps);
          await esperar(400);
          let alvo = null;
          for (const s of par.site) if ((await ps.locator(s).count()) > 0) { alvo = ps.locator(s).first(); break; }
          const registro = { par: par.ancora, dono: par.dono, reduzido, estados: {} };
          relatorio.pares.push(registro);
          if (!alvo) {
            const f = { eixo: "estado", ancora: par.ancora, reduzido, motivo: `o elemento do site não existe em ${par.pagina} (${par.site.join(" | ")})` };
            relatorio.falhas.push(f);
            console.log(`${par.ancora}${reduzido ? " (reduzido)" : ""}: FALTA — ${f.motivo}`);
            continue;
          }
          await alvo.scrollIntoViewIfNeeded();
          await esperar(300);
          await alvo.evaluate((el) => el.setAttribute("data-cmp-alvo", "0"));
          const medirNoSite = async () => (await ps.evaluate(medirLado, { escopo: null, extras: true, seletor: "[data-cmp-alvo]" })).ancoras[0];
          // E8: o Lenis (e o passo do foco) deixam a peça fora da janela; antes do ponteiro e do toque, a caixa se mede de
          // novo e a peça volta à vista, até ela caber inteira na janela (três tentativas, com o Lenis assentado).
          const aVista = async () => {
            for (let t = 0; t < 3; t++) {
              const c = await alvo.boundingBox();
              if (c && c.y >= 0 && c.y + c.height <= 900) return c;
              await alvo.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
              await esperar(700);
            }
            return alvo.boundingBox();
          };
          const dif = {};
          for (const [i, estado] of ESTADOS.entries()) {
            await ps.mouse.move(1, 1);
            await ps.evaluate(() => document.activeElement?.blur?.());
            await esperar(250);
            if (estado === "ponteiro") {
              await aVista();
              await alvo.hover();
            }
            if (estado === "foco") {
              await alvo.focus();
              await ps.keyboard.press("Shift+Tab");
              await ps.keyboard.press("Tab");
            }
            if (estado === "toque") {
              const caixa = await aVista();
              await ps.mouse.move(caixa.x + caixa.width / 2, caixa.y + caixa.height / 2);
              await ps.mouse.down();
            }
            await esperar(450); // o fim das transições (160 a 300 ms)
            const site = await medirNoSite();
            if (estado === "toque") {
              await ps.mouse.move(1, 1);
              await ps.mouse.up();
            }
            const tela = naTela[i];
            const d = [...compararEstilo(tela.el, site.el).map((x) => ({ ...x, lugar: "elemento" })), ...(tela.texto1 && site.texto1 ? compararEstilo(tela.texto1, site.texto1).map((x) => ({ ...x, lugar: "texto" })) : [])];
            if (reduzido && site.el.matriz.some((v, k) => Math.abs(v - [1, 0, 0, 1, 0, 0][k]) > (k < 4 ? 0.001 : 0.01))) d.push({ prop: "transform com movimento reduzido", tela: "nenhum", site: site.el.matriz.join(","), lugar: "elemento" });
            // E8: a diferença que bate com uma entrada de desvios.json (tela "11-estados", a âncora do par, eixo "estilo", e
            // a propriedade no começo de tela_valor, como em "font-weight 500 (a 11)") vira aviso, com a decisão.
            const registradas = d.filter((x) => desvios.some((e) => e.tela === "11-estados" && e.ancora === par.ancora && e.eixo === "estilo" && (e.tela_valor ?? "").startsWith(`${x.prop} `)));
            for (const x of registradas) {
              const e = desvios.find((e) => e.tela === "11-estados" && e.ancora === par.ancora && e.eixo === "estilo" && (e.tela_valor ?? "").startsWith(`${x.prop} `));
              relatorio.avisos.push({ eixo: "estado", ancora: par.ancora, reduzido, estado, decisao: e.decisao, motivo: `${x.prop} ${x.tela} na 11, ${x.site} no site (desvio registrado: ${e.decisao}, ${e.data})` });
            }
            const ficam = d.filter((x) => !registradas.includes(x));
            registro.estados[estado] = { diferencas: ficam, registradas };
            if (ficam.length) dif[estado] = ficam;
          }
          const n = Object.values(dif).flat().length;
          if (n) relatorio.falhas.push({ eixo: "estado", ancora: par.ancora, reduzido, motivo: Object.entries(dif).map(([e, d]) => `${e}: ${d.map((x) => `${x.lugar === "texto" ? "(no texto) " : ""}${x.prop} ${x.tela} na 11, ${x.site} no site`).join("; ")}`).join(" | ") });
          const nr = Object.values(registro.estados).reduce((s, e) => s + e.registradas.length, 0);
          console.log(`${par.ancora}${reduzido ? " (reduzido)" : ""} [${par.dono}]: ${n ? `REPROVA (${n})` : "aprova"}${nr ? `; ${nr} diferença(s) registrada(s) em desvios.json` : ""}`);
          for (const [e, d] of Object.entries(dif)) console.log(`  ${e}: ${d.map((x) => `${x.lugar === "texto" ? "(no texto) " : ""}${x.prop} ${x.tela} na 11, ${x.site} no site`).join("; ")}`);
        }
      } finally {
        await ctxT.close();
        await ctxS.close();
      }
    }
  } finally {
    servidor.close();
  }
  return relatorio;
}

/** Cada elemento desenhado do <body> (e os ::before e ::after), com o estilo computado inteiro resumido (FNV-1a, 8 hex). */
function resumirEstilos(ignorar) {
  const fora = ignorar ? new RegExp(ignorar) : null;
  const fnv = (t) => {
    let h = 0x811c9dc5;
    for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193);
    return (h >>> 0).toString(16).padStart(8, "0");
  };
  // Em ordem: o Chrome enumera as propriedades personalizadas numa ordem que muda de uma abertura para outra.
  const serie = (cs) => Array.from(cs).filter((p) => !fora || !fora.test(p)).sort().map((p) => `${p}:${cs.getPropertyValue(p)}`).join(";");
  // Só o que se desenha: o <head> e os script, link e style que o Next injeta a qualquer momento mudariam os índices.
  return [...document.body.querySelectorAll("*")].filter((el) => !el.matches("script, style, link, meta, noscript, template, next-route-announcer")).map((el) => {
    const nome = `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : ""}${typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/).slice(0, 3).join(".") : ""}`;
    return [nome, fnv(serie(getComputedStyle(el)) + serie(getComputedStyle(el, "::before")) + serie(getComputedStyle(el, "::after")))];
  });
}

/** As rotas das demos: um page.tsx por rota; a dinâmica, por uma instância (o primeiro vínculo da página-mãe). */
async function rotasDasDemos() {
  const rotas = [];
  const andar = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) andar(p);
      else if (e.name === "page.tsx") rotas.push("/" + path.relative("app", dir).split(path.sep).filter((s) => !/^\(.*\)$/.test(s)).join("/"));
    }
  };
  andar("app/demos");
  const finais = [];
  for (const r of rotas.sort()) {
    if (/\[\.\.\.[^\]]+\]/.test(r)) finais.push(r.replace(/\[\.\.\.[^\]]+\]/, "nao-existe"));
    else if (/\[[^\]]+\]/.test(r)) {
      const mae = r.slice(0, r.indexOf("/["));
      const html = await (await fetch(BASE + mae)).text();
      const m = html.match(new RegExp(`href="(${mae.replace(/[/]/g, "\\/")}\\/[^"#?]+)"`));
      if (!m) throw new Error(`a rota ${r}: nenhum vínculo para uma instância em ${mae}`);
      finais.push(m[1]);
    } else finais.push(r);
  }
  return finais;
}

const nomeDoArquivo = (rota) => rota.replace(/^\//, "").replace(/\//g, "__") || "inicio";

async function modoDemos(navegador) {
  const saida = op("saida");
  if (!saida) throw new Error("--demos --saida=<pasta>");
  mkdirSync(saida, { recursive: true });
  const relogio = op("relogio") ?? (existsSync(path.join(saida, "relogio.txt")) ? readFileSync(path.join(saida, "relogio.txt"), "utf8").trim() : new Date().toISOString());
  writeFileSync(path.join(saida, "relogio.txt"), relogio + "\n");
  const rotas = await rotasDasDemos();
  writeFileSync(path.join(saida, "rotas.json"), JSON.stringify(rotas, null, 2) + "\n");
  const tokens = {};
  for (const [largura, altura] of [[1440, 900], [390, 844]]) {
    const ctx = await navegador.newContext({ viewport: { width: largura, height: altura }, deviceScaleFactor: DPR, reducedMotion: "reduce", hasTouch: largura < 1024 });
    try {
      for (const rota of rotas) {
        const p = await ctx.newPage();
        await p.clock.setFixedTime(new Date(relogio));
        // O acaso fixo (um gerador com semente), como o relógio; e a página recarregada com o cache quente: as fontes com
        // font-display: optional (o Inter, e as de três demos) entram ou não na primeira pintura conforme a rede, e a
        // captura mudava de uma vez para outra (medido em 19.11.2026: até 451 mil pixels no pet shop).
        await p.addInitScript(() => {
          let s = 0x2f6b9a1;
          Math.random = () => ((s = Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) ^ (s + 0x9e3779b9)) >>> 0) / 4294967296;
        });
        await p.goto(BASE + rota, { waitUntil: "load" });
        await imagensProntas(p);
        await p.reload({ waitUntil: "load" });
        await imagensProntas(p);
        await esperar(800);
        await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await quadros(p);
        await esperar(200);
        await p.screenshot({ path: path.join(saida, `${nomeDoArquivo(rota)}-${largura}.png`), mask: [p.locator("canvas")], animations: "disabled" });
        // O complemento determinístico dos pixels (o Chrome desta máquina não repete o mesmo pixel duas vezes nas demos:
        // os filtros de textura, a escala das fotos): cada elemento com o estilo computado inteiro, num resumo de 8 hex.
        writeFileSync(path.join(saida, `${nomeDoArquivo(rota)}-${largura}.estilos.json`), JSON.stringify(await p.evaluate(resumirEstilos, op("ignorar-propriedades") ?? null)) + "\n");
        if (largura === 1440)
          tokens[rota] = await p.evaluate(() => {
            const el = document.querySelector("[data-demo]") ?? document.documentElement;
            const cs = getComputedStyle(el);
            return Object.fromEntries(["--radius", "--radius-xl", "--ease-atlas", "--foreground", "--primary", "--accent"].map((t) => [t, cs.getPropertyValue(t).trim()]));
          });
        await p.close();
      }
    } finally {
      await ctx.close();
    }
    console.log(`demos a ${largura}: ${rotas.length} rota(s) em ${saida}`);
  }
  writeFileSync(path.join(saida, "tokens.json"), JSON.stringify(tokens, null, 2) + "\n");
  return { quando: new Date().toISOString(), base: BASE, relogio, rotas, falhas: [], avisos: [] };
}

/** Duas pastas de PNG, pixel a pixel (qualquer diferença conta), e os .json por igualdade. */
function modoPastas() {
  const [antes, depois] = op("pastas").split(",");
  const relatorio = { quando: new Date().toISOString(), antes, depois, arquivos: [], falhas: [], avisos: [] };
  for (const nome of readdirSync(antes).sort()) {
    const a = path.join(antes, nome);
    const b = path.join(depois, nome);
    if (!/\.(png|json)$/.test(nome)) continue;
    if (!existsSync(b)) {
      relatorio.falhas.push({ arquivo: nome, motivo: `falta em ${depois}` });
      continue;
    }
    if (nome.endsWith(".json")) {
      const [x, y] = [a, b].map((f) => JSON.parse(readFileSync(f, "utf8")));
      const igual = JSON.stringify(x) === JSON.stringify(y);
      let motivo = "o conteúdo difere";
      if (!igual && nome.endsWith(".estilos.json")) {
        const difs = x.map((e, i) => (JSON.stringify(e) === JSON.stringify(y[i]) ? null : `${i} ${e[0]}`)).filter(Boolean);
        motivo = `${x.length} e ${y.length} elementos; ${difs.length} com outro estilo (${difs.slice(0, 4).join(", ")}${difs.length > 4 ? ", …" : ""})`;
      }
      if (!igual) relatorio.falhas.push({ arquivo: nome, motivo });
      relatorio.arquivos.push({ arquivo: nome, igual });
      continue;
    }
    const A = lerPng(readFileSync(a));
    const B = lerPng(readFileSync(b));
    if (A.largura !== B.largura || A.altura !== B.altura) {
      relatorio.falhas.push({ arquivo: nome, motivo: `o tamanho difere (${A.largura} × ${A.altura} e ${B.largura} × ${B.altura})` });
      continue;
    }
    let n = 0;
    let n24 = 0;
    for (let i = 0, j = 0; i < A.px.length; i += A.canais, j += B.canais) {
      const d = Math.max(Math.abs(A.px[i] - B.px[j]), Math.abs(A.px[i + 1] - B.px[j + 1]), Math.abs(A.px[i + 2] - B.px[j + 2]));
      if (d > 0) n++;
      if (d > 24) n24++;
    }
    relatorio.arquivos.push({ arquivo: nome, diferentes: n, acimaDe24: n24 });
    if (n) relatorio.falhas.push({ arquivo: nome, motivo: `${n} pixel(s) diferem (${n24} acima de 24)` });
  }
  for (const nome of readdirSync(depois)) if (/\.(png|json)$/.test(nome) && !existsSync(path.join(antes, nome))) relatorio.falhas.push({ arquivo: nome, motivo: `a mais em ${depois}` });
  console.log(`${relatorio.arquivos.length} arquivo(s) comparados: ${relatorio.falhas.length ? `REPROVA (${relatorio.falhas.length})` : "iguais"}`);
  for (const f of relatorio.falhas) console.log(`  ${f.arquivo}: ${f.motivo}`);
  return relatorio;
}

/** O <head> que importa à busca e às IAs, e a estrutura (as section de main e os h2), do HTML servido. */
export function lerHead(html) {
  const head = html.slice(0, html.indexOf("</head>") + 7);
  const linhas = [];
  const titulo = head.match(/<title[^>]*>([\s\S]*?)<\/title>/);
  linhas.push(`title: ${titulo ? titulo[1] : "(sem)"}`);
  for (const m of head.matchAll(/<meta\b[^>]*>/g)) {
    const attr = (n) => m[0].match(new RegExp(`\\b${n}="([^"]*)"`))?.[1];
    const chave = attr("name") ?? attr("property");
    if (chave && /^(description|robots|og:|twitter:|googlebot)/.test(chave)) linhas.push(`meta ${chave}: ${attr("content")}`);
  }
  for (const m of head.matchAll(/<link\b[^>]*rel="(canonical|alternate)"[^>]*>/g)) linhas.push(`link ${m[1]}: ${m[0].match(/href="([^"]*)"/)?.[1]}`);
  for (const m of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      linhas.push(`json-ld: ${JSON.stringify(JSON.parse(m[1]), null, 1)}`);
    } catch {
      linhas.push(`json-ld (inválido): ${m[1]}`);
    }
  }
  return linhas.join("\n");
}

export function lerEstrutura(html) {
  const ini = html.indexOf("<main");
  const main = ini < 0 ? "" : html.slice(ini, html.indexOf("</main>", ini));
  const secoes = [...main.matchAll(/<section\b([^>]*)>/g)].map((m) => m[1].match(/\bid="([^"]*)"/)?.[1] ?? "(sem id)");
  const h2 = [...main.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1].replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim());
  return { secoes, h2 };
}

async function modoSeo() {
  const saida = op("saida");
  if (!saida) throw new Error("--seo --saida=<pasta>");
  mkdirSync(path.join(saida, "seo"), { recursive: true });
  const rotas = [...PAGINAS, ...(await rotasDasDemos())];
  for (const arquivo of ["/robots.txt", "/sitemap.xml", "/llms.txt"]) writeFileSync(path.join(saida, "seo", arquivo.slice(1)), await (await fetch(BASE + arquivo)).text());
  const estrutura = {};
  const cabecalhos = {};
  for (const rota of rotas) {
    const resposta = await fetch(BASE + rota);
    const html = await resposta.text();
    writeFileSync(path.join(saida, "seo", `${nomeDoArquivo(rota)}.head.txt`), `status: ${resposta.status}\n${lerHead(html)}\n`);
    cabecalhos[rota] = resposta.headers.get("x-robots-tag");
    if (PAGINAS.includes(rota)) estrutura[rota] = lerEstrutura(html);
  }
  writeFileSync(path.join(saida, "seo", "x-robots-tag.json"), JSON.stringify(cabecalhos, null, 2) + "\n");
  writeFileSync(path.join(saida, "estrutura.json"), JSON.stringify(estrutura, null, 2) + "\n");
  console.log(`seo e estrutura: ${rotas.length} rota(s) em ${saida}`);
  return { quando: new Date().toISOString(), base: BASE, rotas, falhas: [], avisos: [] };
}

/** O gerador das cópias, rodado antes das telas (as cópias e o hash das fontes conferidos a cada vez). */
function execGerador() {
  if (todas("pasta").length) return;
  const { status, stdout, stderr } = spawnSync(process.execPath, ["ferramentas/telas-da-fidelidade.mjs"], { encoding: "utf8" });
  if (status) throw new Error(`o gerador das cópias reprovou:\n${stdout}${stderr}`);
}

// ---------- o autoteste ----------

async function autoteste(navegador) {
  const pagina = (corpo) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>html,body{margin:0}body{width:1440px;height:900px;font:16px/1.4 sans-serif}.b{position:absolute;left:200px;top:200px;width:400px;height:120px;background:#0f2a47;color:#f3efec;border-radius:28px;padding:20px}.c{position:absolute;left:800px;top:500px;width:300px;height:80px;background:#f5f3f0}.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}</style></head><body>${corpo}</body></html>`;
  const camada = "<style>.b.em-camada{background:none;isolation:isolate}.b.em-camada::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:inherit;background:#0f2a47}</style>";
  const bloco = (o = {}) => `${o.camada ? camada : ""}<div class="b${o.camada ? " em-camada" : ""}" data-ancora="cartao" style="${o.raio ? `border-radius:${o.raio}` : ""}">${o.texto ?? "Quatro etapas."}<span class="sr">, oculto</span></div><div class="c" data-ancora="placa" style="${o.pinta ? "background:#c08a4a" : ""}"></div>`;
  const tela = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0}body{width:1440px;height:900px;font:16px/1.4 sans-serif}.tela{position:relative;width:1440px;height:900px}.b{position:absolute;left:200px;top:200px;width:400px;height:120px;background:#0f2a47;color:#f3efec;border-radius:28px;padding:20px}.c{position:absolute;left:800px;top:500px;width:300px;height:80px;background:#f5f3f0}</style></head><body><section class="tela" data-tela="t" data-pagina="/x"><div class="b" data-ancora="cartao">Quatro etapas.</div><div class="c" data-ancora="placa"></div></section></body></html>`;
  const casos = {
    iguais: { site: bloco(), espera: [] },
    // O fundo pintado por uma camada ::before que cobre a peça (a barra do cabeçalho, contrato 4.13) vale como o fundo dela.
    "fundo em camada": { site: bloco({ camada: true }), espera: [] },
    "raio trocado": { site: bloco({ raio: "18px" }), espera: ["estilo:cartao"] },
    "texto trocado": { site: bloco({ texto: "Cinco etapas." }), espera: ["texto:cartao"] },
    "bloco pintado": { site: bloco({ pinta: true }), espera: ["estilo:placa", "pixel:placa"] },
  };
  let erros = 0;
  const pasta = ".regua/autoteste-comparar";
  for (const [nome, c] of Object.entries(casos)) {
    const s1 = await servir(new Map([["/t.html", tela]]));
    const s2 = await servir(new Map([["/x", pagina(c.site)]]));
    try {
      const linha = await compararTela(navegador, { nome: "t", copia: `${s1.origem}/t.html`, base: s2.origem, pasta: path.join(pasta, nome.replace(/ /g, "-")) });
      const achados = [...new Set(linha.falhas.map((f) => `${f.eixo}:${f.ancora}`))].sort();
      const certo = JSON.stringify(achados) === JSON.stringify([...c.espera].sort());
      if (!certo) erros++;
      console.log(`${certo ? "ok" : "ERRO"} · ${nome}: esperava [${c.espera.join(", ")}], deu [${achados.join(", ")}]${certo ? "" : " — " + linha.falhas.map((f) => f.motivo).join("; ")}`);
    } finally {
      s1.servidor.close();
      s2.servidor.close();
    }
  }
  // O desvio registrado troca a falha de texto por aviso; o valor que não bate continua a reprovar.
  const f = [{ tela: "10-portas", ancora: "portas", eixo: "texto", tela_valor: "… 10 perguntas …", site_valor: "… 12 perguntas …", motivo: "x" }];
  const d = [{ tela: "10-portas", ancora: "portas", eixo: "texto", tela_valor: "10 perguntas", site_valor: "12 perguntas", decisao: "D2", data: "2026-11-19" }];
  const r1 = aplicarDesvios(f, d);
  const r2 = aplicarDesvios([{ ...f[0], site_valor: "… 11 perguntas …" }], d);
  const certoD = r1.falhas.length === 0 && r1.avisos.length === 1 && r2.falhas.length === 1;
  if (!certoD) erros++;
  console.log(`${certoD ? "ok" : "ERRO"} · o desvio registrado vira aviso, e o valor que não bate reprova`);
  // O tamanho registrado só vira aviso com o campo "condutor" (decisão 41).
  const ft = [{ tela: "06-fim", ancora: "fim-titulo", eixo: "tamanho", motivo: "x" }];
  const sem = registrarFidelidade(ft, [{ tela: "06-fim", ancora: "fim-titulo", eixo: "tamanho", decisao: "D1", data: "2026-11-26" }]);
  const com = registrarFidelidade(ft, [{ tela: "06-fim", ancora: "fim-titulo", eixo: "tamanho", decisao: "38", condutor: "38", data: "2026-11-26" }]);
  const certoC = sem.falhas.length === 1 && com.falhas.length === 0 && com.avisos.length === 1;
  if (!certoC) erros++;
  console.log(`${certoC ? "ok" : "ERRO"} · o tamanho só se registra com o campo "condutor"`);
  console.log(erros ? `autoteste: ${erros} caso(s) errado(s)` : "autoteste: os 7 casos conferem");
  return { falhas: erros ? [{ motivo: `${erros} caso(s) do autoteste` }] : [], avisos: [] };
}

// ---------- a ferramenta ----------

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const navegador = await chromium.launch({ channel: "chrome", args: tem("demos") || tem("giro") ? [] : ["--hide-scrollbars"] });
  let codigo = 0;
  try {
    const [modo, relatorio] = tem("autoteste")
      ? ["autoteste", await autoteste(navegador)]
      : tem("pastas")
        ? ["pastas", modoPastas()]
        : tem("conferir-fidelidade")
          ? ["fidelidade", modoFidelidade()]
          : tem("giro")
            ? ["giro", await modoGiro(navegador)]
            : tem("estados")
              ? ["estados", await modoEstados(navegador)]
              : tem("demos")
                ? ["demos", await modoDemos(navegador)]
                : tem("seo")
                  ? ["seo", await modoSeo()]
                  : ["telas", await modoTelas(navegador)];
    mkdirSync(".regua", { recursive: true });
    writeFileSync(modo === "telas" ? ".regua/comparar.json" : `.regua/comparar-${modo}.json`, JSON.stringify(relatorio, null, 2));
    const n = relatorio.falhas.length;
    if (modo === "telas" || modo === "fidelidade" || modo === "estados")
      console.log(n ? `REPROVA: ${n} falha(s) fora de desvios.json (o relatório em .regua/${modo === "telas" ? "comparar" : `comparar-${modo}`}.json)` : `APROVA${relatorio.avisos?.length ? `, com ${relatorio.avisos.length} desvio(s) registrado(s)` : ""}`);
    codigo = n ? 1 : 0;
  } catch (e) {
    console.error(`comparar-com-a-tela: ${e.stack ?? e.message}`);
    codigo = 2;
  } finally {
    await navegador.close();
  }
  process.exit(codigo);
}
