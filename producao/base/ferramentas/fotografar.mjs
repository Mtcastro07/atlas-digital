// ferramentas/fotografar.mjs — fotografa as páginas do site servido, a 390 e a 1440 px, pelo protocolo das capturas de
// producao/qualidade/11-design-e-anti-ia.md, seção 11.3: em PNG, a mesa com densidade 2 (a tela Retina) e o celular com
// densidade 3, com toque emulado; o movimento normal (o que o visitante vê), rolando a página antes da foto para as
// revelações entrarem; as barras de rolagem ocultas. São as capturas dos passes, da avaliação anti-IA e dos críticos de
// fora (producao/esteira/11-anti-ia.md; producao/esteira/19-o-padrao-atlas.md, seção 8). Descobre as páginas pelos
// vínculos internos, a partir do início, e acrescenta uma 404. Usa o Chrome instalado, pelo Playwright da régua.
//
// Uso (na raiz do site, com o site servido: npm run estatico, ou PORT=3100 npm run servidor; o sandbox desligado):
//   node ferramentas/fotografar.mjs [--base=http://localhost:3100] [--pasta=material/capturas] [--pagina=/servicos]
//     [--larguras=1440,390] [--densidade=2,3] [--cenas] [--quadros[=24]] [--video] [--reduzido] [--sem-pele]
//     [--navegador=chrome|webkit|firefox]
// Saída, em <pasta>/ (a pasta material/ fica fora do git):
//   <página>-<largura>.png               a página inteira, para o ritmo e a composição (nunca para a nitidez: a página
//                                         longa passaria do limite de 16.384 px do Chrome, e sai então a 1 px por px CSS)
//   <página>-primeira-tela-<largura>.png a primeira tela, na densidade da captura
//   --cenas: <página>-cena-NN-<largura>.png, uma por altura de tela, em sequência, na densidade da captura
//   --quadros[=n]: quadros/<página>-<largura>-NN.png, a tira do movimento da rolagem: a roda em passos de 90 px, um
//     quadro a cada ~150 ms (n quadros; padrão 24), para os críticos
//   --video: video/<página>-<largura>.webm, a rolagem da página no ritmo de uma pessoa (o recordVideo do Playwright),
//     para o condutor
//   --reduzido: com movimento reduzido (a versão reduzida de cada técnica: producao/esteira/09-movimento.md, seção 5),
//     com o sufixo -reduzido no nome. --movimento, o padrão desde 08.11.2026, fica aceito, sem efeito
//   --sem-pele: o teste da troca de pele (producao/esteira/19-o-padrao-atlas.md, seção 3). As fontes viram a do sistema,
//     as cores viram tinta escura sobre branco, e saem os fundos de cor e de textura; ficam a composição, as imagens e os
//     objetos. Se o que sobra é a página da base, o site tinha pele, e não mundo
//   --aberturas: a tira das aberturas (desde 10.11.2026; producao/esteira/05-tipografia.md, seção 6.0, item 5a):
//     aberturas-<largura>.png, as primeiras telas de todas as páginas (sem a 404) lado a lado, na ordem da navegação do
//     cabeçalho, cada uma com o rótulo do dispositivo lido do data-abertura da página; avisa a página sem data-abertura e
//     as vizinhas na navegação com o mesmo dispositivo (marcadas na tira). As capturas de sempre continuam
//   --pagina: só estas páginas (repita a opção). Aceita o caminho do site ou o endereço inteiro, inclusive file://; o
//     caderno da direção tem a ferramenta própria (ferramentas/exportar-direcao.mjs)
//   --percurso[=40] (desde 10.11.2026; a lacuna G3 de producao/estudos/2026-11-10-limitantes-de-design/correcoes/):
//     no lugar das capturas acima, o percurso padronizado, igual para todo crítico, sobre qualquer endereço servido (o
//     site, o caderno por `npm run direcao -- --servir=<porta>`, os protótipos da N5): a rolagem inteira no ritmo de uma
//     pessoa (a roda em passos de 90 px a cada ~150 ms; no celular, o mesmo passo pela rolagem), com a tira de até n
//     quadros, espaçados por igual; o ponteiro parado 1 s sobre cada [data-ancora][data-acao], na mesa; dez toques de
//     Tab, com uma captura do foco a cada um; e o vídeo do percurso inteiro (com o ffmpeg do Playwright). Tudo duas vezes:
//     com o movimento normal e com prefers-reduced-motion: reduce. Saída em <pasta>/, por padrão
//     material/capturas/<aaaa-mm-dd>/percurso/: <página>-<largura>[-reduzido]-rolagem-NN.png, -ponteiro-<âncora>.png,
//     -tab-NN.png, <página>-<largura>[-reduzido].webm e percurso.json (o que o foco pegou a cada Tab)
//   --navegador=webkit|firefox (desde 10.11.2026; o navegador do júri, producao/qualidade/14-ciclo-de-qa.md, seção 4,
//     item 9): as mesmas capturas no motor do Safari (o WebKit do Playwright) ou no Firefox, por padrão só a 1440 px e
//     em material/capturas/<navegador>/, para pôr ao lado das do Chrome. Pede o navegador do Playwright (`npx playwright
//     install webkit firefox`; producao/claude/ferramental.md, seção 1.1). O WebKit do Playwright não é o Safari: a
//     conferência no Safari do Mac continua de pessoa. No Firefox, o celular sai sem a emulação de toque
// Os recortes 1:1 das fotos, com a ampliação efetiva, são da régua da imagem: `node producao/qualidade/regua/
// conferir-imagem.mjs --base=<endereço> --pagina=<página> --recortes=<pasta>` (producao/qualidade/11-design-e-anti-ia.md,
// seção 11.3, item 3). Os estados (o menu aberto, o hover da ação, o formulário com erro) se fotografam à mão, pelo
// seletor de cada site. Até 08.11.2026, a ferramenta capturava a 1×, com movimento reduzido por padrão.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import path from "node:path";
import { chromium, firefox, webkit } from "playwright";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const tem = (nome) => argumentos.includes(`--${nome}`) || argumentos.some((a) => a.startsWith(`--${nome}=`));
const NAVEGADOR = opcao("navegador") ?? "chrome";
if (!["chrome", "webkit", "firefox"].includes(NAVEGADOR)) {
  console.error(`--navegador=${NAVEGADOR}: use chrome, webkit ou firefox`);
  process.exit(1);
}
const OUTRO_NAVEGADOR = NAVEGADOR !== "chrome";
const BASE = (opcao("base") ?? "http://localhost:3100").replace(/\/$/, "");
const PERCURSO = tem("percurso") ? Number(opcao("percurso") ?? 40) : 0;
const HOJE = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
const PASTA = opcao("pasta") ?? (PERCURSO ? `material/capturas/${HOJE}/percurso${OUTRO_NAVEGADOR ? `-${NAVEGADOR}` : ""}` : `material/capturas${OUTRO_NAVEGADOR ? `/${NAVEGADOR}` : ""}`);
const REDUZIDO = tem("reduzido");
const SEM_PELE = tem("sem-pele");
const CENAS = tem("cenas");
const QUADROS = tem("quadros") ? Number(opcao("quadros") ?? 24) : 0;
const VIDEO = tem("video");
const ABERTURAS = tem("aberturas");
const LARGURAS = (opcao("larguras") ?? (OUTRO_NAVEGADOR ? "1440" : "390,1440")).split(",").map(Number);
const [DENSIDADE_DA_MESA, DENSIDADE_DO_CELULAR] = (opcao("densidade") ?? "2,3").split(",").map(Number);
// O limite da textura do Chrome: a página inteira acima disto, na densidade da captura, sai repetida ou cortada.
const LIMITE_DO_CHROME = 16_000;
const PELE_NEUTRA = `*, *::before, *::after { font-family: system-ui, sans-serif !important; color: #222 !important;
  -webkit-text-fill-color: currentColor !important; background-color: transparent !important; background-image: none !important;
  border-color: #bbb !important; text-shadow: none !important; box-shadow: none !important; filter: none !important; }
  html, body { background: #fff !important; }`;
const SEM_BARRA = "html { scrollbar-width: none; } ::-webkit-scrollbar { display: none; }";
const SO_ESTAS = argumentos.filter((a) => a.startsWith("--pagina=")).map((a) => a.slice(9));
mkdirSync(PASTA, { recursive: true });
if (QUADROS) mkdirSync(path.join(PASTA, "quadros"), { recursive: true });
if (VIDEO) mkdirSync(path.join(PASTA, "video"), { recursive: true });

// As páginas: os vínculos internos a partir do início (como a régua), e uma 404 de propósito.
const achadas = new Set(SO_ESTAS.length ? SO_ESTAS : ["/"]);
const fila = SO_ESTAS.length ? [] : ["/"];
while (fila.length) {
  const html = await fetch(BASE + fila.shift()).then((r) => r.text()).catch(() => "");
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    const caminho = href.replace(/\/$/, "") || "/";
    if (/\.[a-z0-9]+$/i.test(caminho) || caminho.startsWith("/_next")) continue;
    if (!achadas.has(caminho)) {
      achadas.add(caminho);
      fila.push(caminho);
    }
  }
}
const paginas = SO_ESTAS.length ? [...achadas] : [...achadas, "/pagina-que-nao-existe"];
const endereco = (caminho) => (/^[a-z]+:/i.test(caminho) ? caminho : BASE + caminho);
const nomeDe = (caminho) => (/^[a-z]+:/i.test(caminho) ? path.basename(new URL(caminho).pathname).replace(/\.html?$/, "") : caminho.replace(/^\/|\/$/g, "").replace(/\//g, "--") || "inicio");
const sufixo = `${REDUZIDO ? "-reduzido" : ""}${SEM_PELE ? "-sem-pele" : ""}`;
const dois = (n) => String(n).padStart(2, "0");

/** Rola a página inteira aos poucos, no ritmo de uma pessoa, e volta ao topo: as revelações entram, e o vídeo a mostra. */
async function percorrer(pagina, passo = 0.6, espera = 120) {
  await pagina.evaluate(
    async ([passo, espera]) => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * passo) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, espera));
      }
      scrollTo({ top: 0, behavior: "instant" });
    },
    [passo, espera],
  );
}

/**
 * O percurso padronizado (--percurso): o mesmo para todo crítico e para o condutor, com e sem movimento reduzido.
 * A rolagem no ritmo de uma pessoa, o ponteiro na ação, o Tab da primeira tela e o vídeo de tudo.
 */
async function percursos() {
  const registro = { quando: new Date().toISOString(), base: BASE, quadros: PERCURSO, paginas: [] };
  for (const reduzido of [false, true]) {
    for (const largura of LARGURAS) {
      const celular = largura < 1024;
      const altura = celular ? 844 : 900;
      const densidade = celular ? DENSIDADE_DO_CELULAR : DENSIDADE_DA_MESA;
      const contexto = await navegador.newContext({
        viewport: { width: largura, height: altura }, deviceScaleFactor: densidade, isMobile: celular && NAVEGADOR !== "firefox", hasTouch: celular,
        reducedMotion: reduzido ? "reduce" : "no-preference",
        ...(gravarVideo ? { recordVideo: { dir: PASTA, size: { width: largura, height: altura } } } : {}),
      });
      for (const caminho of paginas) {
        const pagina = await contexto.newPage();
        const nome = `${nomeDe(caminho)}-${largura}${reduzido ? "-reduzido" : ""}`;
        const linha = { pagina: caminho, largura, reduzido, rolagem: 0, ponteiro: [], tab: [] };
        registro.paginas.push(linha);
        await pagina.goto(endereco(caminho), { waitUntil: "load" });
        await pagina.evaluate(() => document.fonts.ready);
        await pagina.addStyleTag({ content: SEM_BARRA });
        await pagina.waitForTimeout(600);
        // 1. A rolagem: passos de 90 px a cada ~150 ms, até o fim; a tira, de até PERCURSO quadros espaçados por igual.
        const alturaDaPagina = await pagina.evaluate(() => document.documentElement.scrollHeight);
        const passos = Math.max(1, Math.ceil((alturaDaPagina - altura) / 90));
        const n = Math.min(PERCURSO, passos);
        const marcos = new Set(Array.from({ length: n }, (_, k) => Math.round((k * (passos - 1)) / Math.max(1, n - 1))));
        await pagina.mouse.move(largura / 2, altura / 2);
        for (let i = 0; i < passos; i++) {
          if (celular) await pagina.evaluate(() => scrollBy({ top: 90, behavior: "instant" }));
          else await pagina.mouse.wheel(0, 90);
          await pagina.waitForTimeout(150);
          if (marcos.has(i)) {
            await pagina.screenshot({ path: path.join(PASTA, `${nome}-rolagem-${dois(linha.rolagem)}.png`) });
            linha.rolagem++;
            capturas++;
          }
        }
        await pagina.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await pagina.waitForTimeout(400);
        // 2. O ponteiro parado 1 s sobre cada ação marcada (data-ancora com data-acao); no celular, não há ponteiro.
        if (!celular) {
          const acoes = await pagina.$$eval("[data-ancora][data-acao]", (l) => l.map((e) => e.dataset.ancora));
          for (const ancora of acoes) {
            const alvo = pagina.locator(`[data-ancora="${ancora.replace(/"/g, '\\"')}"]`).first();
            await alvo.scrollIntoViewIfNeeded().catch(() => {});
            const caixa = await alvo.boundingBox();
            if (!caixa) continue;
            await pagina.mouse.move(caixa.x + caixa.width / 2, caixa.y + caixa.height / 2, { steps: 8 });
            await pagina.waitForTimeout(1000);
            await pagina.screenshot({ path: path.join(PASTA, `${nome}-ponteiro-${ancora.replace(/[^a-z0-9-]+/gi, "_")}.png`) });
            linha.ponteiro.push(ancora);
            capturas++;
          }
          if (!acoes.length) avisos.push(`${caminho} a ${largura} px: nenhuma [data-ancora][data-acao]; o ponteiro não parou em nada (marque a ação principal e a peça-assinatura com data-acao)`);
          await pagina.mouse.move(4, 4);
        }
        // 3. Dez toques de Tab, da primeira tela, com a captura do foco a cada um.
        await pagina.evaluate(() => { scrollTo({ top: 0, behavior: "instant" }); document.activeElement?.blur?.(); });
        await pagina.waitForTimeout(300);
        for (let i = 1; i <= 10; i++) {
          await pagina.keyboard.press("Tab");
          await pagina.waitForTimeout(250);
          linha.tab.push(await pagina.evaluate(() => {
            const e = document.activeElement;
            if (!e || e === document.body) return null;
            const r = e.getBoundingClientRect();
            return { elemento: e.tagName.toLowerCase(), texto: (e.getAttribute("aria-label") || e.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60), ancora: e.closest("[data-ancora]")?.dataset.ancora ?? null, naTela: r.bottom > 0 && r.top < innerHeight };
          }));
          await pagina.screenshot({ path: path.join(PASTA, `${nome}-tab-${dois(i)}.png`) });
          capturas++;
        }
        const video = gravarVideo ? pagina.video() : null;
        await pagina.close();
        if (video) renameSync(await video.path(), path.join(PASTA, `${nome}.webm`));
      }
      await contexto.close();
    }
  }
  writeFileSync(path.join(PASTA, "percurso.json"), JSON.stringify(registro, null, 2));
}

let navegador;
try {
  navegador = NAVEGADOR === "webkit" ? await webkit.launch() : NAVEGADOR === "firefox" ? await firefox.launch() : await chromium.launch({ channel: "chrome" });
} catch (erro) {
  if (!OUTRO_NAVEGADOR || !/Executable doesn't exist|playwright install/i.test(String(erro?.message))) throw erro;
  console.error(`o ${NAVEGADOR} do Playwright não está instalado: \`npx playwright install ${NAVEGADOR}\` (producao/claude/ferramental.md, seção 1.1)`);
  process.exit(1);
}
let capturas = 0;
const avisos = [];
// A tira das aberturas (--aberturas): por largura, a primeira tela e o dispositivo de cada página; e a ordem da navegação.
const aberturas = new Map();
let ordemDaNavegacao = [];
let gravarVideo = VIDEO || Boolean(PERCURSO);
if (gravarVideo) {
  // O vídeo pede o ffmpeg do Playwright (`npx playwright install ffmpeg`; producao/claude/ferramental.md, seção 1.1).
  const prova = await navegador.newContext({ recordVideo: { dir: PERCURSO ? PASTA : path.join(PASTA, "video") } });
  let videoDaProva = null;
  try {
    const aba = await prova.newPage();
    videoDaProva = aba.video();
    await aba.close();
  } catch (erro) {
    if (!/ffmpeg/i.test(String(erro?.message))) throw erro;
    gravarVideo = false;
    avisos.push(`sem o ffmpeg do Playwright, os vídeos não saíram: \`npx playwright install ffmpeg\`, e rode de novo com ${PERCURSO ? "--percurso" : "--video"}`);
  }
  await prova.close();
  await videoDaProva?.delete();
}
try {
  if (PERCURSO) await percursos();
  else for (const largura of LARGURAS) {
    const celular = largura < 1024;
    const altura = celular ? 844 : 900;
    const densidade = celular ? DENSIDADE_DO_CELULAR : DENSIDADE_DA_MESA;
    const opcoes = { viewport: { width: largura, height: altura }, deviceScaleFactor: densidade, isMobile: celular && NAVEGADOR !== "firefox", hasTouch: celular, reducedMotion: REDUZIDO ? "reduce" : "no-preference" };
    const contexto = await navegador.newContext({ ...opcoes, ...(gravarVideo ? { recordVideo: { dir: path.join(PASTA, "video"), size: { width: largura, height: altura } } } : {}) });
    for (const caminho of paginas) {
      // Uma aba por página: o vídeo sai um por página, e nenhuma página herda a rolagem da outra.
      const pagina = await contexto.newPage();
      const nome = `${nomeDe(caminho)}${sufixo}`;
      await pagina.goto(endereco(caminho), { waitUntil: "load" });
      await pagina.evaluate(() => document.fonts.ready);
      await pagina.addStyleTag({ content: SEM_BARRA });
      if (SEM_PELE) await pagina.addStyleTag({ content: PELE_NEUTRA });
      // A rolagem antes da foto: as revelações entram (sem ela, a página inteira as pegava escondidas, 08.10.2026).
      if (!REDUZIDO) {
        await percorrer(pagina, gravarVideo ? 0.25 : 0.6, gravarVideo ? 400 : 120);
        await pagina.waitForTimeout(700);
      }
      await pagina.waitForTimeout(300);
      await pagina.screenshot({ path: path.join(PASTA, `${nome}-primeira-tela-${largura}.png`) });
      if (ABERTURAS && caminho !== "/pagina-que-nao-existe") {
        const dados = await pagina.evaluate(() => ({
          dispositivo: document.querySelector("[data-abertura]")?.getAttribute("data-abertura") ?? null,
          navegacao: [...document.querySelectorAll("header a[href^='/'], nav a[href^='/']")].map((a) => a.getAttribute("href").replace(/[?#].*$/, "").replace(/(.)\/$/, "$1")),
        }));
        if (caminho === "/" || !ordemDaNavegacao.length) ordemDaNavegacao = [...new Set(dados.navegacao)];
        if (!aberturas.has(largura)) aberturas.set(largura, []);
        aberturas.get(largura).push({ caminho, dispositivo: dados.dispositivo, imagem: await pagina.screenshot({ scale: "css" }) });
      }
      const alturaDaPagina = await pagina.evaluate(() => document.documentElement.scrollHeight);
      const cabe = alturaDaPagina * densidade <= LIMITE_DO_CHROME;
      if (!cabe) avisos.push(`${caminho} a ${largura} px: ${alturaDaPagina} px de altura; a página inteira saiu a 1 px por px CSS (a nitidez, pelas cenas)`);
      await pagina.screenshot({ path: path.join(PASTA, `${nome}-${largura}.png`), fullPage: true, ...(cabe ? {} : { scale: "css" }) });
      capturas += 2;
      if (CENAS) {
        for (let y = 0, n = 0; y < alturaDaPagina; y += altura, n++) {
          await pagina.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), y);
          await pagina.waitForTimeout(700);
          await pagina.screenshot({ path: path.join(PASTA, `${nome}-cena-${dois(n)}-${largura}.png`) });
          capturas++;
        }
        await pagina.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      }
      if (QUADROS) {
        // A tira de quadros: a roda em passos curtos, do topo, um quadro a cada ~150 ms (seção 11.3, item 4).
        await pagina.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await pagina.waitForTimeout(400);
        await pagina.mouse.move(largura / 2, altura / 2);
        for (let i = 0; i < QUADROS; i++) {
          if (celular) await pagina.evaluate(() => scrollBy({ top: 90, behavior: "instant" }));
          else await pagina.mouse.wheel(0, 90);
          await pagina.waitForTimeout(150);
          await pagina.screenshot({ path: path.join(PASTA, "quadros", `${nome}-${largura}-${dois(i)}.png`) });
          capturas++;
        }
      }
      if (gravarVideo) {
        await pagina.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
        await percorrer(pagina, 0.25, 400);
      }
      const video = gravarVideo ? pagina.video() : null;
      await pagina.close();
      if (video) {
        const de = await video.path();
        renameSync(de, path.join(PASTA, "video", `${nome}-${largura}.webm`));
      }
    }
    await contexto.close();
  }
  if (ABERTURAS && !PERCURSO) await montarATiraDasAberturas();
} finally {
  await navegador.close();
}
for (const a of avisos) console.log(`aviso: ${a}`);

/** A tira das aberturas (producao/esteira/05-tipografia.md, seção 6.0, item 5a): as primeiras telas lado a lado, na ordem
 *  da navegação do cabeçalho (as páginas fora dela, depois, na ordem em que foram achadas), com o dispositivo de cada uma;
 *  as vizinhas na navegação com o mesmo dispositivo saem marcadas e avisadas. */
async function montarATiraDasAberturas() {
  const escapar = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const posicao = (caminho) => {
    const i = ordemDaNavegacao.indexOf(caminho);
    return i === -1 ? ordemDaNavegacao.length + paginas.indexOf(caminho) : i;
  };
  const naNavegacao = (caminho) => ordemDaNavegacao.includes(caminho);
  for (const [largura, lista] of aberturas) {
    const ordenada = [...lista].sort((a, b) => posicao(a.caminho) - posicao(b.caminho));
    const repetidas = new Set();
    for (let i = 1; i < ordenada.length; i++) {
      const [antes, agora] = [ordenada[i - 1], ordenada[i]];
      if (naNavegacao(antes.caminho) && naNavegacao(agora.caminho) && antes.dispositivo && antes.dispositivo === agora.dispositivo) {
        repetidas.add(antes.caminho).add(agora.caminho);
        if (largura === aberturas.keys().next().value || aberturas.size === 1)
          avisos.push(`aberturas: ${antes.caminho} e ${agora.caminho}, vizinhas na navegação, usam o mesmo dispositivo ("${agora.dispositivo}")`);
      }
    }
    for (const a of ordenada) if (!a.dispositivo && (largura === aberturas.keys().next().value || aberturas.size === 1)) avisos.push(`aberturas: ${a.caminho} sem data-abertura na primeira seção`);
    const celular = largura < 1024;
    const colunas = celular ? 6 : 4;
    const celula = celular ? 220 : 420;
    const html = `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>
      * { box-sizing: border-box; margin: 0; }
      body { font: 14px/1.35 system-ui, sans-serif; color: #1a1a1a; background: #fff; padding: 32px; width: ${colunas * celula + (colunas - 1) * 24 + 64}px; }
      h1 { font-size: 16px; font-weight: 600; margin-bottom: 16px; }
      .grade { display: grid; grid-template-columns: repeat(${colunas}, ${celula}px); gap: 24px; }
      figure { display: flex; flex-direction: column; gap: 6px; }
      img { width: 100%; border: 1px solid #ccc; display: block; }
      .repetida img { outline: 4px solid #c2410c; outline-offset: 2px; }
      .repetida figcaption b + span { color: #c2410c; font-weight: 600; }
    </style><h1>A tira das aberturas · ${largura} px · ${ordenada.length} página(s), na ordem da navegação</h1><div class="grade">${ordenada
      .map(
        (a) =>
          `<figure class="${repetidas.has(a.caminho) ? "repetida" : ""}"><img src="data:image/png;base64,${a.imagem.toString("base64")}" alt=""><figcaption><b>${escapar(a.caminho)}</b> · <span>${escapar(a.dispositivo ?? "sem data-abertura")}${repetidas.has(a.caminho) ? " (repete o vizinho)" : ""}</span>${naNavegacao(a.caminho) ? "" : " · fora da navegação"}</figcaption></figure>`,
      )
      .join("")}</div></html>`;
    const contexto = await navegador.newContext({ viewport: { width: colunas * celula + (colunas - 1) * 24 + 64, height: 900 }, deviceScaleFactor: 1 });
    const aba = await contexto.newPage();
    await aba.setContent(html, { waitUntil: "load" });
    const arquivo = path.join(PASTA, `aberturas-${largura}${sufixo}.png`);
    await aba.screenshot({ path: arquivo, fullPage: true });
    await contexto.close();
    capturas++;
    console.log(`A tira das aberturas a ${largura} px: ${arquivo}${repetidas.size ? ` (${repetidas.size} página(s) marcadas: vizinhas com o mesmo dispositivo)` : ""}`);
  }
}
console.log(
  `${paginas.length} página(s) × ${LARGURAS.length} largura(s), ${capturas} captura(s) em PNG em ${PASTA}/ ` +
    `(a mesa a densidade ${DENSIDADE_DA_MESA}, o celular a ${DENSIDADE_DO_CELULAR}; ${PERCURSO ? "o percurso, com o movimento normal e com o reduzido" : REDUZIDO ? "movimento reduzido" : "movimento normal"})` +
    `${gravarVideo ? `; os vídeos em ${PERCURSO ? PASTA : `${PASTA}/video`}/` : ""}${PERCURSO ? `; o registro em ${PASTA}/percurso.json` : ""}`,
);
