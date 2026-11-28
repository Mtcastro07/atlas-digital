// O ritmo dos quadros: o site roda a 60 quadros por segundo na rolagem e em toda navegação, "sem matar muito a
// capacidade dos celulares" (pedido do sócio, 22.10.2026). A barreira do travamento (ferramentas/custo.mjs; 02-regua.md,
// seção 6) só barra o extremo, quadros acima de 100 ms; esta régua mede o quadro a quadro.
//
// Como mede. O rastro do Chrome (Tracing), nas categorias do painel Performance do DevTools: a cada batida do vsync
// (BeginFrame, frameSeqId), o compositor da página registra se desenhou o quadro inteiro (DrawFrame), só em parte
// (DroppedFrame com hasPartialUpdate: a rolagem andou, mas o que depende da linha principal — o canvas, o efeito por
// script — ficou para trás) ou se o perdeu (DroppedFrame); sem nada a mudar, a batida é ociosa e não conta. É o modelo
// da faixa "Frames" do DevTools e da métrica de fluidez do Chrome (https://web.dev/articles/smoothness). Foi preferido
// a um laço de requestAnimationFrame, que pede um quadro da linha principal a cada batida (muda o que mede) e não vê a
// rolagem feita no compositor, e ao long-animation-frame, que só registra quadros acima de 50 ms.
//
// Os gestos, cada um com a página recém-carregada e o processador estrangulado depois da carga:
//   rolagem    celular: arremessos do dedo (Input.synthesizeScrollGesture, toque, com fling) do topo ao rodapé e de
//              volta; mesa: a roda (o mesmo gesto com gestureSourceType "mouse", rodadas a cada quadro), em tiras
//   menu       abrir e fechar o menu (o botão aria-haspopup="dialog" do cabeçalho), onde houver
//   navegacao  cada vínculo interno do cabeçalho ou do menu (a troca do app router) e o voltar
//   figura     o arraste do globo (/), da lente (/para-quem), o simulador (/planos, só na mesa) e, nos exemplos, o
//              ponteiro e o arraste sobre o canvas da capa
// Os perfis: o celular (390 × 844, toque, densidade 3) com a CPU 4× (o aparelho médio do kit) e 6× (o de entrada), e a
// mesa (1440 × 900) sem estrangulamento. O estrangulamento do DevTools só freia a linha principal do renderizador: a
// rasterização, a GPU e o compositor rodam na velocidade do Mac. O que pesa na GPU do celular (desfoque, máscara,
// camadas grandes) aparece aqui menor do que é.
//
// O critério, a 60 Hz (vsync de 16,7 ms; o intervalo se conta em batidas, sem tolerância de relógio):
//   emDia  a parcela das batidas com algo a mudar em que o quadro saiu inteiro: ≥ 95%
//   p95    o 95º percentil do intervalo entre quadros inteiros: 1 batida (16,7 ms)
//   pior   o maior intervalo: até 3 batidas (50 ms, o limiar da tarefa longa e do long-animation-frame)
// Porta no celular 4× e na mesa; no celular 6×, aviso, com a régua de 90%, 2 batidas e 6 batidas (100 ms, a barreira
// de hoje). Desde a decisão 47 (27.11.2026), a navegação a 4× ou mais sai como aviso, medida na régua da porta (soAviso);
// desde a decisão 49 (27.11.2026, o item 2 do fechamento), também a 2×; desde a decisão 55 (28.11.2026, o N1 da etapa 7),
// também sem estrangulamento: a navegação é aviso em todo perfil.
// A ocupação da linha principal durante o gesto se relata (a folga do aparelho), sem reprovar.
//
// Desde 10.11.2026 (T4 e L4 de producao/estudos/2026-11-10-limitantes-de-design/correcoes/):
//   o pé da tela  no perfil de celular, o quadro parcial cujo intervalo traz `Swap skipped.` (categoria viz: o que muda
//                 só nos ~84 px de baixo não se apresenta no Chrome sem janela) conta na classe "pe" e sai do em dia e do
//                 p95; o pior se calcula sem e com eles, e o com eles é aviso;
//   a GPU         as categorias viz e gpu em toda medida; o tempo de GPU por quadro (a soma das tarefas de topo da linha
//                 CrGpuMain do processo da GPU em cada batida com algo a mudar), com o p95 em ms: aviso acima de 8 ms
//                 na mesa e de 12 ms no Android [I: a calibrar, L12]; o desenhador do WebGL (WEBGL_debug_renderer_info):
//                 com o SwiftShader, a célula com canvas sai marcada "medida em desenho por software";
//   o aparelho    --aparelho=android: o Chrome de um Android pela depuração (o _android do Playwright, experimental),
//                 com `adb reverse` da porta da base, sem estrangulamento nem emulação de tela; recusa a medida se o
//                 vsync sair de 16,7 ± 0,5 ms (a tela a 60 Hz fixos). Aviso, até a decisão dos sócios sobre a porta
//                 (producao/estudos/2026-11-10-limitantes-de-design/correcoes/espera.md).
//
// Uso, da raiz, com o build servido (npm run build && npm start):
//   node ferramentas/regua/quadros.mjs --base=http://localhost:3300
// Opções: --pagina=/planos (repita), --perfil=celular4|celular6|mesa (repita), --gesto=rolagem|menu|navegacao|figura
// (repita), --vezes=3 (a mediana de cada medida), --figura=<seletor> (a peça do site, antes das do Atlas; repita),
// --aparelho=android (só o perfil android), --autoteste (só confere a conta dos quadros).
// Saída: o resumo no terminal e o relatório em .regua/quadros.json, com o que pesou em cada medida (o tempo próprio por
// evento da linha principal, as funções, a rasterização, as tarefas mais longas). Sai com 1 se alguma porta reprovar.

import { mkdir, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const argumentos = process.argv.slice(2);
const opcao = (nome) => argumentos.find((a) => a.startsWith(`--${nome}=`))?.slice(nome.length + 3);
const varias = (nome) => argumentos.filter((a) => a.startsWith(`--${nome}=`)).map((a) => a.slice(nome.length + 3));
const BASE = (opcao("base") ?? process.env.BASE ?? "http://localhost:3000").replace(/\/$/, "");
const VEZES = Number(opcao("vezes") ?? 3);

const PAGINAS_PADRAO = [
  "/", "/o-trabalho", "/planos", "/orcamento", "/para-quem", "/o-atlas", "/duvidas",
  "/demos/barbearia", "/demos/deposito", "/demos/nutricao", "/demos/odontologia", "/demos/petshop", "/demos/restaurante",
];
const CELULAR = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
export const PERFIS = {
  celular4: { contexto: CELULAR, cpu: 4, porta: true },
  celular6: { contexto: CELULAR, cpu: 6, porta: false },
  mesa: { contexto: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }, cpu: 1, porta: true, gpuMs: 8 },
  // O aparelho real: a CPU e a tela são as dele (sem estrangulamento, sem emulação). Aviso até a decisão dos sócios.
  android: { contexto: { hasTouch: true }, cpu: 1, porta: false, gpuMs: 12, aparelho: "android" },
};
// Os 95% (a porta) são o número de 22.10.2026, sem fonte, até a calibração das técnicas (calibracao/README.md; L12).
const CRITERIO = { porta: { emDia: 0.95, p95: 1, pior: 3 }, aviso: { emDia: 0.9, p95: 2, pior: 6 } };
const VSYNC_DO_APARELHO = { alvo: 1000 / 60, folga: 0.5 }; // a tela fixada em 60 Hz
const GESTOS = ["rolagem", "menu", "navegacao", "figura"];
// O painel aberto: o <dialog> nativo (o simulador) ou o div com role="dialog" (o menu do Atlas).
const RAIZES_DO_DIALOGO = ["dialog[open]", '[role="dialog"]'];
const DIALOGO = RAIZES_DO_DIALOGO.join(", ");
export const CATEGORIAS = "devtools.timeline,disabled-by-default-devtools.timeline,disabled-by-default-devtools.timeline.frame,viz,gpu";

const esperar = (ms) => new Promise((r) => setTimeout(r, ms));
const mediana = (v) => {
  const s = v.filter((x) => x != null).sort((a, b) => a - b);
  return s.length ? (s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2) : null;
};
const percentil = (v, q) => {
  const s = [...v].sort((a, b) => a - b);
  return s.length ? s[Math.min(s.length - 1, Math.ceil(q * s.length) - 1)] : null;
};

// ——— A conta dos quadros, a partir dos eventos do rastro ———

// `separarPe`: no perfil de celular, o parcial com `Swap skipped.` no intervalo dele vai para a classe "pe".
export function analisar(eventos, { separarPe = false } = {}) {
  const inicio = eventos.find((e) => e.name === "TracingStartedInBrowser");
  const quadro = (n) => eventos.filter((e) => e.name === n);
  let pid = inicio?.args?.data?.frames?.find((f) => f.isOutermostMainFrame)?.processId;
  const batidas = quadro("BeginFrame");
  if (!batidas.some((e) => e.pid === pid)) pid = batidas[0]?.pid;
  // A árvore de camadas da página: a de mais batidas no processo dela (os iframes do mesmo site vão junto).
  const porArvore = {};
  for (const e of batidas) if (e.pid === pid) porArvore[e.args.layerTreeId] = (porArvore[e.args.layerTreeId] ?? 0) + 1;
  const arvore = Number(Object.entries(porArvore).sort((a, b) => b[1] - a[1])[0]?.[0]);
  const daPagina = (e) => e.pid === pid && e.args?.layerTreeId === arvore;

  const estado = new Map(); // frameSeqId → "ocioso" | "inteiro" | "parcial" | "perdido"
  const tempo = new Map();
  for (const e of batidas.filter(daPagina)) estado.set(e.args.frameSeqId, "ocioso"), tempo.set(e.args.frameSeqId, e.ts);
  for (const e of quadro("DrawFrame").filter(daPagina)) if (estado.has(e.args.frameSeqId)) estado.set(e.args.frameSeqId, "inteiro");
  for (const e of quadro("DroppedFrame").filter(daPagina)) {
    if (!estado.has(e.args.frameSeqId)) continue;
    estado.set(e.args.frameSeqId, e.args.hasPartialUpdate || estado.get(e.args.frameSeqId) === "inteiro" ? "parcial" : "perdido");
  }
  const seqs = [...estado.keys()].sort((a, b) => a - b);
  const passos = seqs.slice(1).map((s, i) => (tempo.get(s) - tempo.get(seqs[i])) / 1000 / (s - seqs[i]));
  const vsync = mediana(passos) ?? 1000 / 60;

  // O pé da tela: o parcial em cuja batida (do BeginFrame dele ao seguinte) o viz registrou `Swap skipped.`.
  if (separarPe) {
    const saltos = eventos
      .filter((e) => /viz/.test(e.cat ?? "") && (/Swap skipped/.test(e.name) || /Swap skipped/.test(JSON.stringify(e.args ?? {}))))
      .map((e) => e.ts)
      .sort((a, b) => a - b);
    if (saltos.length)
      seqs.forEach((s, i) => {
        if (estado.get(s) !== "parcial") return;
        const de = tempo.get(s);
        const ate = i + 1 < seqs.length ? tempo.get(seqs[i + 1]) : de + vsync * 1000;
        if (saltos.some((t) => t >= de && t < ate)) estado.set(s, "pe");
      });
  }

  // O intervalo entre quadros inteiros, em batidas: as batidas perdidas ou parciais desde o último quadro inteiro, mais
  // a dele. Uma batida ociosa fecha a conta (nada esperava ser desenhado). "Tela": o mesmo, contando o parcial como
  // desenhado (o que o dedo sente na rolagem, mesmo com o canvas atrasado).
  const contar = (desenhou) => {
    const intervalos = [];
    let atraso = 0;
    for (let i = 0; i < seqs.length; i++) {
      const s = estado.get(seqs[i]);
      const salto = i ? seqs[i] - seqs[i - 1] - 1 : 0; // batidas sem evento nenhum: ociosas
      if (salto > 0 && atraso) intervalos.push(atraso + 1), (atraso = 0);
      if (s === "ocioso") {
        if (atraso) intervalos.push(atraso + 1), (atraso = 0);
      } else if (desenhou(s)) intervalos.push(atraso + 1), (atraso = 0);
      else atraso++;
    }
    if (atraso) intervalos.push(atraso + 1);
    return intervalos;
  };
  const n = { inteiro: 0, parcial: 0, perdido: 0, ocioso: 0, pe: 0 };
  for (const s of estado.values()) n[s]++;
  const ativos = n.inteiro + n.parcial + n.perdido; // o "pe" sai do em dia
  // Sem o pé: a batida "pe" não atrasa nem conta (como se tivesse desenhado); com ele, conta como parcial.
  const intervalos = contar((s) => s === "inteiro" || s === "pe");
  const comPe = contar((s) => s === "inteiro");
  const daTela = contar((s) => s !== "perdido");
  return {
    vsync,
    quadros: n,
    emDia: ativos ? n.inteiro / ativos : null,
    emDiaComPe: ativos + n.pe ? n.inteiro / (ativos + n.pe) : null,
    p95: percentil(intervalos, 0.95),
    pior: intervalos.length ? Math.max(...intervalos) : null,
    piorComPe: comPe.length ? Math.max(...comPe) : null,
    piorDaTela: daTela.length ? Math.max(...daTela) : null,
    gpu: tempoDeGpu(eventos, seqs.filter((s) => estado.get(s) !== "ocioso").map((s) => tempo.get(s)), vsync),
    pesos: pesar(eventos, pid, seqs.length ? [tempo.get(seqs[0]), tempo.get(seqs.at(-1))] : null),
  };
}

// O tempo de GPU por quadro: as tarefas de topo (não aninhadas) da linha CrGpuMain do processo da GPU, somadas em cada
// batida com algo a mudar (do BeginFrame dela a um vsync depois). Os nomes conferidos no rastro do Chrome 142 do Mac,
// em 10.11.2026: Scheduler::RunTask, ImageTransportSurfaceOverlayMac::Present, CommitPresentedFrameToCA,
// GpuChannel::ExecuteDeferredRequest e as do raster (RasterDecoderImpl::*), todas de fase "X". Sem a linha, null.
export function tempoDeGpu(eventos, inicios, vsync = 1000 / 60) {
  const processo = eventos.find((e) => e.ph === "M" && e.name === "process_name" && e.args?.name === "GPU Process")?.pid;
  const linha = eventos.find((e) => e.ph === "M" && e.name === "thread_name" && e.pid === processo && e.args?.name === "CrGpuMain")?.tid;
  if (processo == null || linha == null || !inicios.length) return null;
  const tarefas = [];
  let fim = -Infinity;
  for (const e of eventos.filter((e) => e.pid === processo && e.tid === linha && e.ph === "X" && e.dur != null).sort((a, b) => a.ts - b.ts)) {
    if (e.ts >= fim) tarefas.push([e.ts, e.ts + e.dur]), (fim = e.ts + e.dur);
    else if (e.ts + e.dur > fim) tarefas.at(-1)[1] = fim = e.ts + e.dur; // sobreposta, sem ser filha: estende
  }
  const janela = vsync * 1000;
  const porQuadro = inicios.map((de) => {
    let soma = 0;
    for (const [a, b] of tarefas) if (b > de && a < de + janela) soma += Math.min(b, de + janela) - Math.max(a, de);
    return soma / 1000;
  });
  const arred = (x) => (x == null ? null : Math.round(x * 100) / 100);
  return { p95Ms: arred(percentil(porQuadro, 0.95)), piorMs: arred(Math.max(...porQuadro)), quadros: porQuadro.length };
}

// O que pesou: o tempo próprio de cada evento na linha principal, as funções (o arquivo, a linha e a coluna do
// script compilado), as tarefas mais longas, e o trabalho fora dela (rasterização, decodificação, GPU).
function pesar(eventos, pid, janela) {
  if (!janela) return null;
  const nomeDe = (nome) => eventos.find((e) => e.ph === "M" && e.name === "thread_name" && e.pid === pid && e.args.name === nome)?.tid;
  const principal = nomeDe("CrRendererMain");
  const ms = (us) => Math.round(us / 100) / 10;
  const completos = eventos
    .filter((e) => e.pid === pid && e.tid === principal && e.ph === "X" && e.dur != null)
    .sort((a, b) => a.ts - b.ts || b.dur - a.dur);
  // Uma passagem com a pilha dos eventos abertos: o tempo próprio (a duração menos a dos filhos diretos), a tarefa de
  // cada evento e as funções de topo (a FunctionCall que não está dentro de outra).
  const nos = [];
  const tarefas = [];
  const funcoes = {};
  const pilha = [];
  for (const e of completos) {
    while (pilha.length && pilha.at(-1).fim <= e.ts) pilha.pop();
    const pai = pilha.at(-1);
    if (pai) pai.filhos += e.dur;
    const no = { e, fim: e.ts + e.dur, filhos: 0, tarefa: pai ? pai.tarefa : e.name === "RunTask" ? { dur: e.dur, por: {} } : null };
    if (!pai && no.tarefa) tarefas.push(no.tarefa);
    if (e.name === "FunctionCall" && !pilha.some((n) => n.e.name === "FunctionCall")) {
      const d = e.args?.data ?? {};
      const chave = `${d.functionName || "(anônima)"} ${path.basename(d.url || "?")}:${d.lineNumber}:${d.columnNumber}`;
      funcoes[chave] = (funcoes[chave] ?? 0) + e.dur;
    }
    pilha.push(no);
    nos.push(no);
  }
  const proprio = {};
  for (const no of nos) {
    const nome = no.e.name === "Paint" ? `Paint ${no.e.args?.data?.nodeName ?? ""}`.trim() : no.e.name;
    const t = Math.max(0, no.e.dur - no.filhos);
    proprio[nome] = (proprio[nome] ?? 0) + t;
    if (no.tarefa) no.tarefa.por[nome] = (no.tarefa.por[nome] ?? 0) + t;
  }
  const ocupado = tarefas.reduce((s, t) => s + t.dur, 0);
  const fora = {};
  for (const e of eventos) {
    if (e.ph !== "X" || !/^(RasterTask|ImageDecodeTask|Decode Image|GPUTask)$/.test(e.name)) continue;
    fora[e.name] = (fora[e.name] ?? 0) + e.dur;
  }
  const imagens = {};
  for (const e of completos) if (e.name === "PaintImage") {
    const d = e.args.data;
    const chave = `${d.nodeName?.slice(0, 90)} ${d.srcWidth}×${d.srcHeight}`;
    imagens[chave] = (imagens[chave] ?? 0) + e.dur;
  }
  const topo = (o, k) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, k).map(([nome, us]) => [nome, ms(us)]);
  const duracao = Math.max(1, janela[1] - janela[0]);
  return {
    duracaoMs: ms(duracao),
    ocupacao: Math.round((ocupado / duracao) * 1000) / 1000,
    proprio: topo(proprio, 14),
    funcoes: topo(funcoes, 10),
    imagens: topo(imagens, 5),
    fora: topo(fora, 4),
    tarefasLongas: tarefas.sort((a, b) => b.dur - a.dur).slice(0, 5).map((t) => ({ ms: ms(t.dur), por: topo(t.por, 4) })),
  };
}

// ——— Os gestos ———

const centro = async (alvo) => {
  const r = await alvo.boundingBox();
  return r && { x: r.x + r.width / 2, y: r.y + r.height / 2, largura: r.width, altura: r.height };
};

// Um arraste quadro a quadro: pelo dedo (touch) no celular, pelo botão do mouse na mesa. Sem botão: só o ponteiro.
async function arrastar(cdp, perfil, { x, y }, dx, dy, { apertar = true, passos = 60 } = {}) {
  const ponto = (i) => {
    const f = Math.sin((i / passos) * Math.PI * 2); // vai e volta
    return { x: Math.round(x + dx * f), y: Math.round(y + dy * f) };
  };
  if (perfil.contexto.hasTouch) {
    await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [ponto(0)] });
    for (let i = 1; i <= passos; i++) {
      await cdp.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [ponto(i)] });
      await esperar(16);
    }
    await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    return;
  }
  const mouse = (type, p, extra = {}) => cdp.send("Input.dispatchMouseEvent", { type, ...p, button: apertar ? "left" : "none", ...extra });
  await mouse("mouseMoved", ponto(0), { button: "none" });
  if (apertar) await mouse("mousePressed", ponto(0), { clickCount: 1 });
  for (let i = 1; i <= passos; i++) {
    await mouse("mouseMoved", ponto(i), apertar ? { buttons: 1 } : {});
    await esperar(16);
  }
  if (apertar) await mouse("mouseReleased", ponto(passos), { clickCount: 1 });
}

const rolar = (cdp, opcoes) => cdp.send("Input.synthesizeScrollGesture", opcoes);
const alturaRolavel = (p) => p.evaluate(() => document.documentElement.scrollHeight - innerHeight);
const posicao = (p) => p.evaluate(() => scrollY);

async function rolagem(p, cdp, perfil) {
  const { width, height } = perfil.contexto.viewport;
  for (const sentido of [-1, 1]) {
    for (let i = 0; i < 40; i++) {
      const y = await posicao(p);
      const alto = await alturaRolavel(p);
      if (sentido < 0 ? y >= alto - 2 : y <= 2) break;
      if (perfil.contexto.hasTouch) {
        // O arremesso: 600 px de dedo a 2.400 px/s, solto com fling; o dedo à direita do meio, fora das figuras.
        await rolar(cdp, { x: Math.round(width * 0.78), y: sentido < 0 ? Math.round(height * 0.75) : Math.round(height * 0.2), yDistance: 600 * sentido, speed: 2400, gestureSourceType: "touch", preventFling: false });
        await esperar(700);
      } else {
        // A roda, em tiras de 1.200 px a 2.000 px/s, com o respiro de quem gira a roda de novo.
        await rolar(cdp, { x: Math.round(width / 2), y: Math.round(height / 2), yDistance: 1200 * sentido, speed: 2000, gestureSourceType: "mouse" });
        await esperar(250);
      }
    }
  }
  return "rolagem";
}

// Durante o rastro, nada de localizador do Playwright: ele injeta o próprio script e sonda a página a cada quadro (a
// primeira injeção custou 115 ms de linha principal com a CPU 4×, e virou o "pior quadro" da rolagem; 22.10.2026). O
// ponto de um elemento se lê na página; o toque e o clique vão pelo Input do CDP.
const pontoDe = (p, seletor) =>
  p.evaluate((seletor) => {
    for (const el of document.querySelectorAll(seletor)) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(el).visibility !== "hidden") return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    }
    return null;
  }, seletor);
const tocar = (p, perfil, { x, y }) => (perfil.contexto.hasTouch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y));
const botaoDoMenu = async (p) => {
  const ponto = await pontoDe(p, '[aria-haspopup="dialog"][aria-expanded], a[href="#indice"]'); // o segundo é o gatilho da base
  return ponto && ponto.y < 140 ? ponto : null; // o do cabeçalho, no topo
};
const dialogoAberto = (p, aberto = true) =>
  p.waitForFunction(
    ({ seletor, aberto }) => [...document.querySelectorAll(seletor)].some((d) => d.getBoundingClientRect().width > 0) === aberto,
    { seletor: DIALOGO, aberto },
    { polling: 100, timeout: 15_000 },
  );

async function menu(p, cdp, perfil) {
  const botao = await botaoDoMenu(p);
  if (!botao) return null;
  await tocar(p, perfil, botao);
  await dialogoAberto(p);
  await esperar(900);
  await p.keyboard.press("Escape");
  await esperar(900);
  return "menu";
}

// Os vínculos internos: os do menu (celular) ou os do cabeçalho; sem eles, os da primeira <nav>.
async function vinculos(p, perfil) {
  const botao = await botaoDoMenu(p);
  if (botao) await tocar(p, perfil, botao), await dialogoAberto(p);
  const lista = await p.evaluate((raizes) => {
    const visivel = (a) => { const r = a.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    let as = [...document.querySelectorAll(raizes.map((r) => `${r} a[href^="/"]`).join(", "))].filter(visivel);
    if (!as.length) as = [...document.querySelectorAll('nav a[href^="/"]')].filter(visivel);
    return [...new Set(as.filter((a) => a.target !== "_blank").map((a) => a.getAttribute("href").split("#")[0]))].filter((h) => h && h !== location.pathname);
  }, botao ? RAIZES_DO_DIALOGO : ["header"]);
  if (botao) await p.keyboard.press("Escape"), await esperar(700);
  return { lista: lista.slice(0, 7), comMenu: !!botao };
}

async function navegacao(p, cdp, perfil, { lista, comMenu }) {
  if (!lista.length) return null;
  const origem = new URL(p.url()).pathname;
  for (const href of lista) {
    if (comMenu) {
      await tocar(p, perfil, await botaoDoMenu(p));
      await dialogoAberto(p);
      await esperar(500);
    }
    const raizes = comMenu ? RAIZES_DO_DIALOGO : ["header", "nav"];
    const ponto = await pontoDe(p, raizes.map((r) => `${r} a[href="${href}"]`).join(", "));
    if (!ponto) throw new Error(`vínculo ${href} fora da tela`);
    await tocar(p, perfil, ponto);
    await p.waitForURL((u) => u.pathname === href, { timeout: 15_000 });
    await esperar(1300);
    await p.evaluate(() => history.back());
    await p.waitForURL((u) => u.pathname === origem, { timeout: 15_000 });
    await esperar(1300);
  }
  return "navegacao";
}

// A figura principal: o que a página tem, na ordem; o simulador só na mesa (no celular, o cartão abre o site).
// As peças do site vêm antes: --figura=<seletor> (repita) e, desde 10.11.2026, o que se arrasta pelo lib/arraste.ts da
// base, marcado com data-arraste (a folha, a galeria; 09-movimento.md, seção 16), como "arraste".
const FIGURAS_DO_SITE = varias("figura").map((seletor, i) => [`figura${i + 1}`, seletor]);
async function prepararFigura(p, perfil) {
  for (const [nome, seletor] of [...FIGURAS_DO_SITE, ["arraste", "[data-arraste]"], ["globo", ".vd-terra-controle"], ["lente", ".vd-carta-regiao"], ["simulador", "a[data-simulador]"], ["canvas", "canvas.bb-palco, canvas.od-palco"]]) {
    const alvo = p.locator(seletor).first();
    if (!(await alvo.count())) continue;
    if (nome === "simulador" && perfil.contexto.hasTouch) return null;
    if (nome !== "canvas") await alvo.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
    await esperar(1200);
    return { nome, alvo };
  }
  return null;
}

async function figura(p, cdp, perfil, { nome, alvo }) {
  if (nome === "simulador") {
    await tocar(p, perfil, await centro(alvo));
    await dialogoAberto(p);
    await esperar(2500);
    const c = await pontoDe(p, "dialog[open]");
    await rolar(cdp, { x: Math.round(c.x), y: Math.round(c.y), yDistance: -1500, speed: 1500, gestureSourceType: "mouse" });
    await esperar(600);
    await p.keyboard.press("Escape");
    await esperar(1200);
    return "simulador";
  }
  const c = await centro(alvo);
  const meio = { x: c.x, y: nome === "canvas" ? Math.min(c.y, perfil.contexto.viewport.height * 0.45) : c.y };
  const dx = Math.min(c.largura * 0.35, perfil.contexto.hasTouch ? 130 : 260);
  if (nome === "canvas" && !perfil.contexto.hasTouch) await arrastar(cdp, perfil, meio, dx, 60, { apertar: false });
  await arrastar(cdp, perfil, meio, dx, nome === "lente" && !perfil.contexto.hasTouch ? 80 : 0);
  await esperar(800);
  return nome;
}

// ——— Uma medida: a página recém-carregada, o processador estrangulado, o rastro só durante o gesto ———

// `extras`, para o diagnóstico: mais categorias no rastro, um passo depois da carga (ex.: tirar um efeito) e os eventos crus.
// `navegador` é o Chrome (um contexto novo por medida) ou, desde 10.11.2026, uma fábrica `abrirContexto()` que devolve
// { ctx, p, fechar }: no Android, o contexto é persistente, e cada medida abre e fecha só uma página.
export async function medir(navegador, url, perfil, gesto, extras = {}) {
  const abrir =
    typeof navegador === "function"
      ? navegador
      : async () => {
          const ctx = await navegador.newContext(perfil.contexto);
          return { ctx, p: await ctx.newPage(), fechar: () => ctx.close() };
        };
  const { ctx, p, fechar } = await abrir();
  try {
    const cdp = await ctx.newCDPSession(p);
    await p.goto(url, { waitUntil: "load", timeout: 60_000 });
    // No aparelho real, a janela é a da tela dele (sem emulação): lida da página.
    if (!perfil.contexto.viewport) {
      const viewport = await p.evaluate(() => ({ width: innerWidth, height: innerHeight }));
      perfil = { ...perfil, contexto: { ...perfil.contexto, viewport } };
    }
    await esperar(2500); // os pedaços do import() depois do load
    await extras.aoCarregar?.(p);
    await p.evaluate(() => 0); // o script do Playwright entra na página antes do rastro
    let preparo = null;
    if (gesto === "navegacao") preparo = await vinculos(p, perfil);
    if (gesto === "figura") preparo = await prepararFigura(p, perfil);
    if ((gesto === "navegacao" && !preparo.lista.length) || (gesto === "figura" && !preparo)) return null;
    if (gesto === "menu" && !(await botaoDoMenu(p))) return null;
    if (perfil.cpu !== 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: perfil.cpu });
    await esperar(800);
    const eventos = [];
    cdp.on("Tracing.dataCollected", (e) => eventos.push(...e.value));
    const fim = new Promise((r) => cdp.once("Tracing.tracingComplete", r));
    await cdp.send("Tracing.start", { categories: extras.categorias ?? CATEGORIAS, transferMode: "ReportEvents" });
    const feito = await { rolagem, menu, navegacao, figura }[gesto](p, cdp, perfil, preparo);
    await esperar(500);
    await cdp.send("Tracing.end");
    await fim;
    if (perfil.cpu !== 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
    if (extras.eventos) for (const e of eventos) extras.eventos.push(e);
    if (!feito) return null;
    // O desenhador do WebGL, lido depois do rastro (o contexto de teste não entra na medida).
    const desenho = await p.evaluate(() => {
      const temCanvas = !!document.querySelector("canvas");
      const gl = document.createElement("canvas").getContext("webgl");
      const info = gl?.getExtension("WEBGL_debug_renderer_info");
      const desenhador = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl ? gl.getParameter(gl.RENDERER) : null;
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
      return { temCanvas, desenhador };
    });
    const software = desenho.temCanvas && /swiftshader|llvmpipe|software/i.test(desenho.desenhador ?? "");
    return { gesto: feito, ...analisar(eventos, { separarPe: !!perfil.contexto.hasTouch && !perfil.aparelho }), desenhador: desenho.desenhador, software };
  } finally {
    await fechar();
  }
}

// A navegação com a CPU estrangulada (a decisão 47, 27.11.2026, a 4× ou mais; a decisão 49, 27.11.2026, também a 2×: o
// pior quadro de 4 a 6 batidas nas 8 páginas, a parte BI): a montagem da página nova pelo React (53 a 66 ms a 4×) não se
// divide sem reescrever as páginas; o número se mede na régua da porta, mas sai como aviso. Desde a decisão 55 (28.11.2026,
// o N1 da etapa 7: na mesa sem freio, o pior de 4 a 5 batidas em 6 das 8 páginas, já na linha de base de 19.11), também
// sem estrangulamento. A rolagem, o menu e a figura seguem na porta.
export const soAviso = (perfil, gesto) => gesto === "navegacao";

export function veredito(m, perfil, gesto) {
  const porta = perfil.porta && !soAviso(perfil, gesto);
  const regua = perfil.porta ? CRITERIO.porta : CRITERIO.aviso;
  const acima = [
    m.emDia != null && m.emDia < regua.emDia && `em dia ${(m.emDia * 100).toFixed(1)}% (< ${regua.emDia * 100}%)`,
    m.p95 != null && m.p95 > regua.p95 && `p95 de ${m.p95} batidas (> ${regua.p95})`,
    m.pior != null && m.pior > regua.pior && `pior de ${m.pior} batidas (> ${regua.pior})`,
  ].filter(Boolean);
  // Os avisos, que não reprovam: o pior contando o pé da tela, o tempo de GPU e a medida em desenho por software.
  const avisos = [
    m.piorComPe != null && m.piorComPe > regua.pior && m.piorComPe !== m.pior && `com o pé da tela, pior de ${m.piorComPe} batidas`,
    perfil.gpuMs && m.gpuP95Ms != null && m.gpuP95Ms > perfil.gpuMs && `GPU p95 de ${m.gpuP95Ms} ms por quadro (> ${perfil.gpuMs} ms)`,
    m.software && "medida em desenho por software (o WebGL no SwiftShader): o número não vale como prova",
  ].filter(Boolean);
  const resultado = acima.length ? (porta ? "reprova" : "aviso") : avisos.length ? "aviso" : "aprova";
  return { acima, avisos, resultado };
}

// ——— O autoteste da conta: uma sequência de batidas conhecida ———

function autoteste() {
  const ev = [{ name: "TracingStartedInBrowser", args: { data: { frames: [{ isOutermostMainFrame: true, processId: 1 }] } } }];
  const estados = ["inteiro", "inteiro", "perdido", "perdido", "inteiro", "parcial", "inteiro", "ocioso", "perdido", "ocioso", "inteiro"];
  estados.forEach((s, i) => {
    const base = { pid: 1, ts: i * 16_667, args: { frameSeqId: 100 + i, layerTreeId: 7 } };
    ev.push({ ...base, name: "BeginFrame" });
    if (s === "inteiro" || s === "parcial") ev.push({ ...base, name: "DrawFrame" });
    if (s === "perdido" || s === "parcial") ev.push({ ...base, name: "DroppedFrame", args: { ...base.args, hasPartialUpdate: s === "parcial" } });
  });
  const r = analisar(ev);
  const certo = (a, b, o) => { if (a !== b) throw new Error(`autoteste: ${o}: ${a} ≠ ${b}`); };
  certo(r.quadros.inteiro, 5, "inteiros");
  certo(r.quadros.perdido, 3, "perdidos");
  certo(r.quadros.parcial, 1, "parciais");
  certo(r.pior, 3, "pior (dois perdidos e o inteiro)");
  certo(r.piorDaTela, 3, "pior da tela");
  certo(Math.round(r.vsync * 10) / 10, 16.7, "vsync");
  certo(Math.round(r.emDia * 1000), 556, "em dia (5 de 9)");

  // O pé da tela (desde 10.11.2026): oito inteiros com quatro parciais seguidos no meio, cada um com `Swap skipped.` no
  // viz. Sem a classe "pe", reprova (em dia 8 de 12, pior de 5 batidas); com ela, aprova (8 de 8, pior de 1), e o pior
  // com o pé (5) fica como aviso.
  const pe = [{ name: "TracingStartedInBrowser", args: { data: { frames: [{ isOutermostMainFrame: true, processId: 1 }] } } }];
  ["inteiro", "inteiro", "inteiro", "inteiro", "pe", "pe", "pe", "pe", "inteiro", "inteiro", "inteiro", "inteiro"].forEach((s, i) => {
    const base = { pid: 1, ts: i * 16_667, args: { frameSeqId: 300 + i, layerTreeId: 7 } };
    pe.push({ ...base, name: "BeginFrame" }, { ...base, name: "DrawFrame" });
    if (s === "pe") {
      pe.push({ ...base, name: "DroppedFrame", args: { ...base.args, hasPartialUpdate: true } });
      pe.push({ pid: 9, ts: base.ts + 4000, cat: "viz", name: "Swap skipped.", ph: "I", args: {} });
    }
  });
  const porta = { porta: true, contexto: { hasTouch: true } };
  const semClasse = analisar(pe);
  certo(semClasse.quadros.parcial, 4, "pé sem a classe: parciais");
  certo(veredito(semClasse, porta).resultado, "reprova", "pé sem a classe: reprova");
  const comClasse = analisar(pe, { separarPe: true });
  certo(comClasse.quadros.pe, 4, "pé: a classe");
  certo(comClasse.emDia, 1, "pé: em dia sem eles");
  certo(comClasse.pior, 1, "pé: o pior sem eles");
  certo(comClasse.piorComPe, 5, "pé: o pior com eles");
  const v = veredito(comClasse, porta);
  certo(v.resultado, "aviso", "pé: com a classe, aviso");
  certo(v.acima.length, 0, "pé: nada acima da porta");

  // A GPU: duas tarefas de topo de 6 ms (com uma filha de 2 ms, que não soma) e uma de 10 ms, em três batidas ativas.
  const gpu = [
    { ph: "M", name: "process_name", pid: 5, args: { name: "GPU Process" } },
    { ph: "M", name: "thread_name", pid: 5, tid: 1, args: { name: "CrGpuMain" } },
    { ph: "X", pid: 5, tid: 1, ts: 1000, dur: 6000, name: "Scheduler::RunTask" },
    { ph: "X", pid: 5, tid: 1, ts: 2000, dur: 2000, name: "RasterDecoderImpl::DoRasterCHROMIUM" },
    { ph: "X", pid: 5, tid: 1, ts: 17_667, dur: 6000, name: "Scheduler::RunTask" },
    { ph: "X", pid: 5, tid: 1, ts: 34_334, dur: 10_000, name: "Scheduler::RunTask" },
  ];
  const t = tempoDeGpu(gpu, [0, 16_667, 33_334]);
  certo(t.piorMs, 10, "GPU: o pior quadro");
  certo(t.quadros, 3, "GPU: as batidas");
  certo(veredito({ emDia: 1, p95: 1, pior: 1, gpuP95Ms: 10 }, PERFIS.mesa).resultado, "aviso", "GPU: acima de 8 ms na mesa, aviso");
  certo(veredito({ emDia: 1, p95: 1, pior: 1, gpuP95Ms: 6 }, PERFIS.mesa).resultado, "aprova", "GPU: 6 ms na mesa aprova");
  certo(veredito({ emDia: 1, p95: 1, pior: 1, software: true }, PERFIS.mesa).resultado, "aviso", "o desenho por software, aviso");
  // A decisão 47: a navegação a 4× acima da porta é aviso, com o número; a rolagem a 4× e a navegação na mesa (1×) reprovam.
  const lento = { emDia: 0.9, p95: 1, pior: 6 };
  const nav4 = veredito(lento, PERFIS.celular4, "navegacao");
  certo(nav4.resultado, "aviso", "navegação a 4×: aviso");
  certo(nav4.acima.length, 2, "navegação a 4×: o número na régua da porta");
  certo(veredito(lento, PERFIS.celular4, "rolagem").resultado, "reprova", "rolagem a 4×: reprova");
  certo(veredito(lento, PERFIS.mesa, "navegacao").resultado, "reprova", "navegação na mesa: reprova");
  // A decisão 49: a navegação a 2× também é aviso; a rolagem a 2× segue na porta.
  certo(veredito(lento, { ...PERFIS.mesa, cpu: 2 }, "navegacao").resultado, "aviso", "navegação a 2×: aviso");
  certo(veredito(lento, { ...PERFIS.mesa, cpu: 2 }, "rolagem").resultado, "reprova", "rolagem a 2×: reprova");
  console.log("autoteste: a conta dos quadros confere (com o pé da tela e o tempo de GPU)");
}

// ——— A rodada ———

const direto = import.meta.url === pathToFileURL(process.argv[1] ?? "").href; // importado, só empresta analisar e os gestos
if (!direto) {
  // nada a rodar
} else if (argumentos.includes("--autoteste")) {
  autoteste();
} else {
  const { chromium, _android } = await import("playwright");
  const paginas = varias("pagina").length ? varias("pagina") : PAGINAS_PADRAO;
  const ANDROID = opcao("aparelho") === "android";
  if (opcao("aparelho") && !ANDROID) throw new Error(`--aparelho=${opcao("aparelho")}: só "android" (o iPhone continua à mão: 08-desempenho.md, seção 8)`);
  const perfis = ANDROID ? ["android"] : varias("perfil").length ? varias("perfil") : ["celular4", "celular6", "mesa"];
  const gestos = varias("gesto").length ? varias("gesto") : GESTOS;
  const carga = () => os.loadavg().map((c) => Math.round(c * 100) / 100);
  const relatorio = {
    quando: new Date().toISOString(),
    base: BASE,
    maquina: { cpu: os.cpus()[0]?.model, nucleos: os.cpus().length, cargaNoInicio: carga() },
    criterio: CRITERIO,
    vezes: VEZES,
    medidas: [],
  };
  // O Chrome do Mac, ou o do Android pela depuração: o aparelho ligado por USB, com a depuração autorizada, o Chrome 105
  // ou mais e "Enable command line on non-rooted devices" em chrome://flags (a documentação do Playwright, "Android").
  let navegador;
  let aparelho = null;
  if (ANDROID) {
    const { execFileSync } = await import("node:child_process");
    const porta = new URL(BASE).port || "80";
    try {
      execFileSync("adb", ["reverse", `tcp:${porta}`, `tcp:${porta}`], { stdio: "pipe" }); // o aparelho abre localhost:<porta>
    } catch (erro) {
      throw new Error(`adb reverse tcp:${porta} falhou (o adb instalado e o aparelho autorizado?): ${String(erro.message ?? erro).split("\n")[0]}`);
    }
    const [dispositivo] = await _android.devices();
    if (!dispositivo) throw new Error("nenhum aparelho Android na depuração (adb devices)");
    await dispositivo.shell("am force-stop com.android.chrome");
    const ctx = await dispositivo.launchBrowser();
    aparelho = { dispositivo, ctx };
    relatorio.aparelho = {
      modelo: dispositivo.model(),
      serial: dispositivo.serial(),
      android: String(await dispositivo.shell("getprop ro.build.version.release")).trim(),
      processador: String(await dispositivo.shell("getprop ro.soc.model")).trim() || String(await dispositivo.shell("getprop ro.board.platform")).trim(),
      ano: "[escreva o ano do aparelho]",
    };
    navegador = async () => {
      const p = await ctx.newPage();
      return { ctx, p, fechar: () => p.close() };
    };
  } else {
    navegador = await chromium.launch({ channel: "chrome" });
    relatorio.maquina.chrome = navegador.version();
  }
  let reprovadas = 0;
  for (const pagina of paginas) {
    for (const nomePerfil of perfis) {
      const perfil = PERFIS[nomePerfil];
      for (const gesto of gestos) {
        const vezes = [];
        for (let v = 0; v < VEZES; v++) {
          if (ANDROID && v > 0) await esperar(60_000); // o calor do aparelho: 60 s entre as vezes
          const cargaAntes = carga()[0];
          try {
            const m = await medir(navegador, BASE + pagina, perfil, gesto);
            if (!m) break; // o gesto não existe nesta página, neste perfil
            // A tela do aparelho a 60 Hz fixos: fora de 16,7 ± 0,5 ms, a medida se recusa (a batida mudaria de duração).
            if (perfil.aparelho && Math.abs(m.vsync - VSYNC_DO_APARELHO.alvo) > VSYNC_DO_APARELHO.folga)
              throw new Error(`vsync de ${m.vsync.toFixed(1)} ms: fixe a tela em 60 Hz nas configurações do aparelho`);
            vezes.push({ ...m, cargaAntes });
          } catch (erro) {
            vezes.push({ erro: String(erro.message ?? erro).split("\n")[0], cargaAntes });
          }
        }
        if (!vezes.length) continue;
        const validas = vezes.filter((m) => !m.erro && m.emDia != null);
        const med = {
          emDia: mediana(validas.map((m) => m.emDia)),
          p95: mediana(validas.map((m) => m.p95)),
          pior: mediana(validas.map((m) => m.pior)),
          piorDaTela: mediana(validas.map((m) => m.piorDaTela)),
          piorComPe: mediana(validas.map((m) => m.piorComPe)),
          emDiaComPe: mediana(validas.map((m) => m.emDiaComPe)),
          parciaisDoPe: mediana(validas.map((m) => m.quadros?.pe)),
          ativos: mediana(validas.map((m) => (m.quadros ? m.quadros.inteiro + m.quadros.parcial + m.quadros.perdido + m.quadros.pe : null))),
          gpuP95Ms: mediana(validas.map((m) => m.gpu?.p95Ms)),
          software: validas.some((m) => m.software),
          desenhador: validas.find((m) => m.desenhador)?.desenhador ?? null,
          ocupacao: mediana(validas.map((m) => m.pesos?.ocupacao)),
          vsync: mediana(validas.map((m) => m.vsync)),
        };
        const v = validas.length ? veredito(med, perfil, gesto) : { acima: ["sem medida válida"], resultado: perfil.porta && !soAviso(perfil, gesto) ? "reprova" : "aviso" };
        if (v.resultado === "reprova") reprovadas++;
        // O que pesou: o da vez mediana pelo "em dia".
        const tipica = [...validas].sort((a, b) => a.emDia - b.emDia)[Math.floor((validas.length - 1) / 2)];
        relatorio.medidas.push({ pagina, perfil: nomePerfil, gesto, mediana: med, ...v, vezes: vezes.map(({ pesos, ...m }) => m), pesos: tipica?.pesos ?? null });
        const ms = (b) => (b == null ? "—" : `${(b * (med.vsync ?? 16.7)).toFixed(0)} ms`);
        console.log(
          `${pagina} · ${nomePerfil} · ${gesto}: em dia ${med.emDia == null ? "—" : (med.emDia * 100).toFixed(1) + "%"}; p95 ${ms(med.p95)}; pior ${ms(med.pior)} ` +
            `(tela ${ms(med.piorDaTela)}); linha principal ${med.ocupacao == null ? "—" : Math.round(med.ocupacao * 100) + "%"} — ${v.resultado}` +
            (v.acima.length ? `: ${v.acima.join(", ")}` : "") + (v.avisos?.length ? ` (aviso: ${v.avisos.join("; ")})` : "") +
            (med.parciaisDoPe ? `; parciais do pé: ${med.parciaisDoPe} de ${med.ativos}` : "") +
            (med.gpuP95Ms != null ? `; GPU p95 ${med.gpuP95Ms} ms` : "") +
            (vezes.some((m) => m.erro) ? ` [erro: ${vezes.find((m) => m.erro).erro}]` : ""),
        );
      }
    }
  }
  if (aparelho) await aparelho.ctx.close(), await aparelho.dispositivo.close();
  else await navegador.close();
  relatorio.maquina.cargaNoFim = carga();
  await mkdir(".regua", { recursive: true });
  await writeFile(path.join(".regua", "quadros.json"), JSON.stringify(relatorio, null, 2));
  console.log(`\nCarga da máquina (1, 5, 15 min): no início ${relatorio.maquina.cargaNoInicio.join(", ")}; no fim ${relatorio.maquina.cargaNoFim.join(", ")}. Relatório em .regua/quadros.json.`);
  process.exitCode = reprovadas ? 1 : 0;
}
