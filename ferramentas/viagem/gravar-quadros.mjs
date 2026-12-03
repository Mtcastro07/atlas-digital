// Grava os quadros da viagem do globo ao balcão (01.12.2026, a decisão 83).
//
// O site não roda mais o motor 3D no aparelho do visitante (ele travava no celular em economia de bateria): desenha
// quadros gravados (components/ilhas/viagem-quadros.ts). Esta ferramenta abre o build de produção com ?gravar=<densidade>
// (a ilha carrega então o motor 3D, components/ilhas/viagem-motor.ts, que expõe window.__viagem), pede os quadros pelo
// avanço v (as telas de rolagem em que a imagem anda) e grava um arquivo por conjunto em public/viagem/:
//
//   quadros-celular.bin: a janela de 390 × 844, a 2 (780 × 1688), AVIF a 40, cor em 4:2:0
//   quadros-mesa.bin:    a janela de 1536 × 864, a 1,5 (2304 × 1296), AVIF a 38, cor em 4:2:0
// (a decisão 86: "o mais nítido possível"; a 1,5 no celular e a 1,25 na mesa, o traço ficava macio na tela de 3× e na
// retina: medido em 02.12.2026, o celular a 2 com 4,8 a 6,1 MB, a 3 com 8,1 MB)
//
// Cada quadro é desenhado com o dobro (ou mais) de pixels e reduzido (o antisserrilhado da redução). Dos candidatos,
// gravados a passos iguais de v, ficam os N que repartem por igual a mudança da imagem (a diferença entre vizinhos) e a
// rolagem: onde a imagem muda depressa (a descida sobre o globo), os quadros ficam mais juntos. Até F1, o fundo vai
// transparente (o site pinta o marinho por baixo, como o motor 3D); dali, opaco.
//
// O formato (lido em components/ilhas/viagem-comum.ts, quadrosDaViagem): "QDR1", uint32 (LE) o tamanho do cabeçalho, o
// cabeçalho em JSON e as imagens AVIF, na ordem do cabeçalho: o primeiro e o último quadro, depois um a cada 16, a cada 8,
// a cada 4, a cada 2 e os do meio (a viagem anda inteira, em passos largos, antes de o arquivo terminar).
//
// Os dados do motor 3D ficam em ferramentas/viagem/dados/ (servidos aqui, por interceptação: o site não os publica).
//
// Uso, com o build de produção servido (npm run build; npx next start -p 3100):
//   node ferramentas/viagem/gravar-quadros.mjs [--base=http://localhost:3100] [--conjunto=celular|mesa]
//     [--qualidade=<a do conjunto>] [--candidatos=3] [--densidade=<a do conjunto>] [--manter (guarda os candidatos em PNG)]
//     [--so-cabeca (refaz só o cabeçalho do arquivo que já existe: o ponto, o balcão e o alinhamento, com as mesmas imagens)]
//     [--refazer=<primeiro>-<último> (regrava os quadros desse trecho, nos mesmos avanços, depois de mudar os dados do
//      motor; a decisão 99: o relevo ao sul de 23° S. Troca o intervalo contínuo entre o primeiro e o último quadro que
//      mudou de fato, com 2 de folga: na imagem reduzida a 1/8, mais de 0,25% dos pontos a mais de 16 níveis da de antes
//      (o ruído do AVIF nas linhas, de uma gravação para outra, fica abaixo de 0,25%); fora dele, os bytes de antes.
//      --detalhe lista a parte que mudou em cada quadro; --forcar troca o trecho inteiro, medido antes com --detalhe)]
//     [--inserir=<i>:<n>,<i>:<n>,… (a decisão 102, o P3 dirigido: n quadros novos entre o i e o i+1 de hoje, a passos
//      iguais do avanço; os de hoje ficam com os mesmos bytes, e o arquivo se refaz com a ordem e o cabeçalho novos)]

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { chromium } from "playwright";
import sharp from "sharp";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const BASE = args.base ?? "http://localhost:3100";
// os quadros por fase da rota, até cada p (viagem-comum.ts, F1, F2, F3): o globo e a descida andam muito por quadro (o globo
// cresce, a câmera desce), e ali a dissolução de dois vizinhos distantes vira dois globos; a rua e o balcão, a metade.
// 260 quadros (a decisão 84: "o máximo de quadros possíveis"): ~9 px de rolagem por quadro; o teto é o download do
// visitante, e não a gravação
const FASES = [
  [0.16, 60], // o globo se aproxima
  [0.4, 52], // a descida sobre Niterói
  [0.62, 48], // o voo baixo sobre o relevo e a cidade
  [Infinity, 100], // a rua, a porta e o balcão
];
const N = FASES.reduce((s, f) => s + f[1], 0);
// a qualidade do AVIF: a de cada conjunto (abaixo), ou a do argumento
const QUALIDADE = args.qualidade ? Number(args.qualidade) : null; // sem ela, a do conjunto
const CANDIDATOS = Number(args.candidatos ?? 3); // candidatos por quadro final
const F1 = 0.16; // components/ilhas/viagem-comum.ts

const CONJUNTOS = {
  celular: { W: 390, H: 844, densidade: 2, gravada: 4, qualidade: 40 },
  mesa: { W: 1536, H: 864, densidade: 1.5, gravada: 2.5, qualidade: 38 },
};
const DADOS = "ferramentas/viagem/dados";

async function gravar(nome) {
  const c = { ...CONJUNTOS[nome], ...(args.densidade ? { densidade: Number(args.densidade) } : {}) };
  const w = Math.round(c.W * c.densidade);
  const h = Math.round(c.H * c.densidade);
  const pasta = join(tmpdir(), `atlas-viagem-${nome}`);
  rmSync(pasta, { recursive: true, force: true }); // a pasta temporária da gravação anterior (fora do projeto)
  mkdirSync(pasta, { recursive: true });

  const navegador = await chromium.launch({ channel: "chrome" });
  const pagina = await navegador.newPage({ viewport: { width: c.W, height: c.H }, deviceScaleFactor: 1 });
  for (const arquivo of ["globo", "relevo-grade", "curvas"])
    await pagina.route(`**/viagem/${arquivo}.bin.gz`, (r) => r.fulfill({ body: readFileSync(join(DADOS, `${arquivo}.bin.gz`)), contentType: "application/octet-stream" }));
  await pagina.goto(`${BASE}/?gravar=${c.gravada}`, { waitUntil: "load" });
  await pagina.waitForFunction(() => window.__viagem, null, { timeout: 180000 });
  const { view, avanco: AVANCO } = await pagina.evaluate(() => ({ view: window.__viagem.view, avanco: window.__viagem.avanco }));

  // os candidatos, a passos iguais do avanço (as telas dos trechos que andam)
  const K = N * CANDIDATOS;
  const cand = [];
  const t0 = Date.now();
  for (let k = 0; k < K; k++) {
    const v = (AVANCO * k) / (K - 1);
    const r = await pagina.evaluate((v) => window.__viagem.quadro(v), v);
    const png = Buffer.from(r.png.slice(r.png.indexOf(",") + 1), "base64");
    const arquivo = join(pasta, `c${String(k).padStart(4, "0")}.png`);
    writeFileSync(arquivo, png);
    const miniatura = await sharp(png).flatten({ background: "#0f2a47" }).resize(96, Math.round((96 * c.H) / c.W)).grayscale().raw().toBuffer();
    cand.push({ v, p: r.p, ponto: r.ponto, balcao: r.balcao, globo: r.globo, foco: r.foco, arquivo, miniatura });
    if (k % 40 === 0) process.stdout.write(`\r${nome}: candidato ${k + 1}/${K} (${Math.round((Date.now() - t0) / 1000)} s)`);
  }
  await navegador.close();
  process.stdout.write("\n");

  // a escolha: a mudança da imagem entre vizinhos (a diferença média) e a rolagem, meio a meio
  const dif = [0];
  for (let k = 1; k < K; k++) {
    const a = cand[k - 1].miniatura;
    const b = cand[k].miniatura;
    let s = 0;
    for (let i = 0; i < a.length; i++) s += Math.abs(a[i] - b[i]);
    dif.push(s / a.length);
  }
  const media = dif.reduce((s, d) => s + d, 0) / (K - 1);
  // em cada fase, os quadros repartem por igual a soma da mudança e da rolagem
  const escolhidos = [];
  let inicio = 0;
  for (const [limite, n] of FASES) {
    let fim = inicio;
    while (fim + 1 < K && cand[fim + 1].p <= limite) fim++;
    const acum = [0];
    for (let k = inicio + 1; k <= fim; k++) acum.push(acum[acum.length - 1] + 0.5 * (dif[k] / media) + 0.5);
    const m = Math.min(n, fim - inicio + 1);
    let ultimo = -1;
    for (let j = 0; j < m; j++) {
      const alvo = m > 1 ? (acum[acum.length - 1] * j) / (m - 1) : 0;
      let k = Math.max(ultimo + 1, 0);
      while (k < acum.length - 1 && acum[k] < alvo) k++;
      if (k > ultimo + 1 && alvo - acum[k - 1] < acum[k] - alvo) k--;
      k = Math.min(k, acum.length - 1 - (m - 1 - j)); // sobra lugar para os que faltam
      escolhidos.push(inicio + k);
      ultimo = k;
    }
    inicio = fim + 1;
  }

  // as imagens: reduzidas ao tamanho do conjunto; transparentes até F1, opacas depois
  const imagens = [];
  for (const k of escolhidos) {
    const q = cand[k];
    let img = sharp(q.arquivo).resize(w, h, { kernel: "lanczos3" });
    if (q.p >= F1) img = img.flatten({ background: "#0f2a47" });
    // a cor em 4:2:0 (a decisão 90): no 4:4:4 (o padrão do sharp), o AV1 é do perfil alto, que nenhum decodificador de
    // hardware abre, e cada quadro custava ~25% mais para abrir (medido no Chrome, 02.12.2026); no traço, sem diferença à vista
    imagens.push(await img.avif({ quality: QUALIDADE ?? c.qualidade, effort: 7, chromaSubsampling: "4:2:0" }).toBuffer());
  }

  // a ordem no arquivo: o primeiro e o último, depois a cada 16, 8, 4, 2 e 1
  const total = escolhidos.length;
  const ordem = [0, total - 1];
  const visto = new Set(ordem);
  for (const passo of [16, 8, 4, 2, 1])
    for (let i = 0; i < total; i += passo)
      if (!visto.has(i)) {
        visto.add(i);
        ordem.push(i);
      }
  const um = (x) => Math.round(x * 10) / 10;
  const tres = (x) => Math.round(x * 1000) / 1000;
  // a escala do foco (px de 1 m) em 5 algarismos significativos, e não em casas decimais: na descida ela vale ~0,0001 e,
  // com 3 casas, era gravada como 0 (a decisão 101; a imagem não acompanhava a câmera entre os quadros e saltava)
  const escala = (x) => Number(x.toPrecision(5));
  const cabeca = {
    conjunto: nome,
    w,
    h,
    densidade: c.densidade,
    tipo: "image/avif",
    view: { W: view.W, H: view.H, cx: um(view.cx), cy: um(view.cy), r: um(view.r) },
    quadros: escolhidos.map((k) => {
      const q = cand[k];
      const o = { v: Math.round(q.v * 1e5) / 1e5, p: Math.round(q.p * 1e5) / 1e5, ponto: [um(q.ponto[0]), um(q.ponto[1]), tres(q.ponto[2]), tres(q.ponto[3])] };
      if (q.balcao) o.balcao = [um(q.balcao[0]), um(q.balcao[1]), tres(q.balcao[2])];
      if (q.globo) o.globo = q.globo.map(um);
      if (q.foco) o.foco = [um(q.foco[0]), um(q.foco[1]), escala(q.foco[2])];
      return o;
    }),
    ordem,
    tamanhos: ordem.map((i) => imagens[i].length),
  };
  const json = Buffer.from(JSON.stringify(cabeca));
  const topo = Buffer.alloc(8);
  topo.write("QDR1", 0, "ascii");
  topo.writeUInt32LE(json.length, 4);
  const saida = Buffer.concat([topo, json, ...ordem.map((i) => imagens[i])]);
  writeFileSync(`public/viagem/quadros-${nome}.bin`, saida);
  const bytes = imagens.reduce((s, b) => s + b.length, 0);
  console.log(`${nome}: ${total} quadros de ${w} × ${h}, ${(saida.length / 1048576).toFixed(2)} MB (média ${(bytes / total / 1024).toFixed(1)} KB; maior ${(Math.max(...imagens.map((b) => b.length)) / 1024).toFixed(1)} KB)`);
  if (!("manter" in args)) rmSync(pasta, { recursive: true, force: true });
  else console.log(`os candidatos: ${pasta}`);
}

/** Refaz o cabeçalho de public/viagem/quadros-<nome>.bin pelos mesmos avanços, com as mesmas imagens. */
async function refazerCabeca(nome) {
  const c = CONJUNTOS[nome];
  const arquivo = `public/viagem/quadros-${nome}.bin`;
  const bruto = readFileSync(arquivo);
  const tamanho = bruto.readUInt32LE(4);
  const cabeca = JSON.parse(bruto.subarray(8, 8 + tamanho).toString());
  const imagens = bruto.subarray(8 + tamanho);
  const navegador = await chromium.launch({ channel: "chrome" });
  const pagina = await navegador.newPage({ viewport: { width: c.W, height: c.H }, deviceScaleFactor: 1 });
  for (const a of ["globo", "relevo-grade", "curvas"])
    await pagina.route(`**/viagem/${a}.bin.gz`, (r) => r.fulfill({ body: readFileSync(join(DADOS, `${a}.bin.gz`)), contentType: "application/octet-stream" }));
  await pagina.goto(`${BASE}/?gravar=1`, { waitUntil: "load" });
  await pagina.waitForFunction(() => window.__viagem, null, { timeout: 180000 });
  const um = (x) => Math.round(x * 10) / 10;
  const tres = (x) => Math.round(x * 1000) / 1000;
  // a escala do foco (px de 1 m) em 5 algarismos significativos, e não em casas decimais: na descida ela vale ~0,0001 e,
  // com 3 casas, era gravada como 0 (a decisão 101; a imagem não acompanhava a câmera entre os quadros e saltava)
  const escala = (x) => Number(x.toPrecision(5));
  for (const q of cabeca.quadros) {
    const r = await pagina.evaluate((v) => window.__viagem.quadro(v, true), q.v);
    q.ponto = [um(r.ponto[0]), um(r.ponto[1]), tres(r.ponto[2]), tres(r.ponto[3])];
    delete q.balcao;
    delete q.globo;
    delete q.foco;
    if (r.balcao) q.balcao = [um(r.balcao[0]), um(r.balcao[1]), tres(r.balcao[2])];
    if (r.globo) q.globo = r.globo.map(um);
    if (r.foco) q.foco = [um(r.foco[0]), um(r.foco[1]), escala(r.foco[2])];
  }
  await navegador.close();
  const json = Buffer.from(JSON.stringify(cabeca));
  const topo = Buffer.alloc(8);
  topo.write("QDR1", 0, "ascii");
  topo.writeUInt32LE(json.length, 4);
  writeFileSync(arquivo, Buffer.concat([topo, json, imagens]));
  console.log(`${nome}: o cabeçalho refeito (${cabeca.quadros.length} quadros; ${cabeca.quadros.filter((q) => q.foco).length} com o foco)`);
}

/** Regrava os quadros de i0 a i1 de public/viagem/quadros-<nome>.bin, nos mesmos avanços; o cabeçalho e a ordem ficam. */
async function refazerTrecho(nome, i0, i1) {
  const c = { ...CONJUNTOS[nome], ...(args.densidade ? { densidade: Number(args.densidade) } : {}) };
  const arquivo = `public/viagem/quadros-${nome}.bin`;
  const bruto = readFileSync(arquivo);
  const tamanho = bruto.readUInt32LE(4);
  const cabeca = JSON.parse(bruto.subarray(8, 8 + tamanho).toString());
  const imagens = [];
  let o = 8 + tamanho;
  cabeca.ordem.forEach((i, k) => {
    imagens[i] = bruto.subarray(o, o + cabeca.tamanhos[k]);
    o += cabeca.tamanhos[k];
  });
  const navegador = await chromium.launch({ channel: "chrome" });
  const pagina = await navegador.newPage({ viewport: { width: c.W, height: c.H }, deviceScaleFactor: 1 });
  for (const a of ["globo", "relevo-grade", "curvas"])
    await pagina.route(`**/viagem/${a}.bin.gz`, (r) => r.fulfill({ body: readFileSync(join(DADOS, `${a}.bin.gz`)), contentType: "application/octet-stream" }));
  await pagina.goto(`${BASE}/?gravar=${c.gravada}`, { waitUntil: "load" });
  await pagina.waitForFunction(() => window.__viagem, null, { timeout: 180000 });
  const reduzida = (x) => sharp(x).flatten({ background: "#0f2a47" }).resize(Math.round(cabeca.w / 8), Math.round(cabeca.h / 8), { kernel: "cubic" }).raw().toBuffer();
  const novas = new Map();
  const mudou = [];
  const partes = [];
  const t0 = Date.now();
  for (let i = Math.max(0, i0); i <= Math.min(cabeca.quadros.length - 1, i1); i++) {
    const q = cabeca.quadros[i];
    const r = await pagina.evaluate((v) => window.__viagem.quadro(v), q.v);
    const png = Buffer.from(r.png.slice(r.png.indexOf(",") + 1), "base64");
    let img = sharp(png).resize(cabeca.w, cabeca.h, { kernel: "lanczos3" });
    if (q.p >= F1) img = img.flatten({ background: "#0f2a47" });
    const nova = await img.avif({ quality: QUALIDADE ?? c.qualidade, effort: 7, chromaSubsampling: "4:2:0" }).toBuffer();
    const [a, b] = await Promise.all([reduzida(imagens[i]), reduzida(nova)]);
    let longe = 0;
    for (let k = 0; k < a.length; k += 3) if (Math.max(Math.abs(a[k] - b[k]), Math.abs(a[k + 1] - b[k + 1]), Math.abs(a[k + 2] - b[k + 2])) > 16) longe++;
    const parte = longe / (a.length / 3);
    novas.set(i, nova);
    if (parte > 0.0025) mudou.push(i);
    partes.push(`${i}:${(100 * parte).toFixed(2)}`);
    process.stdout.write(`\r${nome}: quadro ${i} de ${i1} (${Math.round((Date.now() - t0) / 1000)} s; ${mudou.length} mudaram; o último, ${(100 * parte).toFixed(2)}%)   `);
  }
  const trocados = [];
  if ("forcar" in args) {
    // o trecho inteiro (o intervalo já medido com --detalhe: a cauda da mudança fica abaixo do limiar)
    for (const i of novas.keys()) {
      imagens[i] = novas.get(i);
      trocados.push(i);
    }
  } else if (mudou.length) {
    const de = Math.max(i0, mudou[0] - 2);
    const ate = Math.min(i1, mudou.at(-1) + 2);
    if (de === i0 || ate === i1) console.log(`\n${nome}: a mudança chega à ponta do trecho (${de}–${ate}): refaça com um trecho maior`);
    for (let i = de; i <= ate; i++) {
      imagens[i] = novas.get(i);
      trocados.push(i);
    }
  }
  await navegador.close();
  process.stdout.write("\n");
  cabeca.tamanhos = cabeca.ordem.map((i) => imagens[i].length);
  const json = Buffer.from(JSON.stringify(cabeca));
  const topo = Buffer.alloc(8);
  topo.write("QDR1", 0, "ascii");
  topo.writeUInt32LE(json.length, 4);
  const saida = Buffer.concat([topo, json, ...cabeca.ordem.map((i) => imagens[i])]);
  writeFileSync(arquivo, saida);
  if ("detalhe" in args) console.log(`${nome}, a parte que mudou (%): ${partes.join(" ")}`);
  console.log(`${nome}: mudaram ${mudou.length} (${mudou[0] ?? "-"} a ${mudou.at(-1) ?? "-"}); trocados ${trocados.length}, de ${trocados[0] ?? "-"} a ${trocados.at(-1) ?? "-"}; ${(saida.length / 1048576).toFixed(2)} MB`);
}

/** Insere quadros entre os de hoje: em cada par i → i+1 da lista, n quadros a passos iguais do avanço. */
async function inserirQuadros(nome, pares) {
  const c = { ...CONJUNTOS[nome], ...(args.densidade ? { densidade: Number(args.densidade) } : {}) };
  const arquivo = `public/viagem/quadros-${nome}.bin`;
  const bruto = readFileSync(arquivo);
  const tamanho = bruto.readUInt32LE(4);
  const cabeca = JSON.parse(bruto.subarray(8, 8 + tamanho).toString());
  const imagens = [];
  let o = 8 + tamanho;
  cabeca.ordem.forEach((i, k) => {
    imagens[i] = bruto.subarray(o, o + cabeca.tamanhos[k]);
    o += cabeca.tamanhos[k];
  });
  const navegador = await chromium.launch({ channel: "chrome" });
  const pagina = await navegador.newPage({ viewport: { width: c.W, height: c.H }, deviceScaleFactor: 1 });
  for (const a of ["globo", "relevo-grade", "curvas"])
    await pagina.route(`**/viagem/${a}.bin.gz`, (r) => r.fulfill({ body: readFileSync(join(DADOS, `${a}.bin.gz`)), contentType: "application/octet-stream" }));
  await pagina.goto(`${BASE}/?gravar=${c.gravada}`, { waitUntil: "load" });
  await pagina.waitForFunction(() => window.__viagem, null, { timeout: 180000 });
  const um = (x) => Math.round(x * 10) / 10;
  const tres = (x) => Math.round(x * 1000) / 1000;
  const escala = (x) => Number(x.toPrecision(5));
  const novos = new Map();
  const t0 = Date.now();
  let feitos = 0;
  const total = pares.reduce((s, [, n]) => s + n, 0);
  for (const [i, n] of pares) {
    const A = cabeca.quadros[i];
    const B = cabeca.quadros[i + 1];
    if (!A || !B) throw new Error(`o par ${i} → ${i + 1} não existe`);
    const lista = [];
    for (let k = 1; k <= n; k++) {
      const v = Math.round((A.v + ((B.v - A.v) * k) / (n + 1)) * 1e5) / 1e5;
      const r = await pagina.evaluate((v) => window.__viagem.quadro(v), v);
      const png = Buffer.from(r.png.slice(r.png.indexOf(",") + 1), "base64");
      let img = sharp(png).resize(cabeca.w, cabeca.h, { kernel: "lanczos3" });
      if (r.p >= F1) img = img.flatten({ background: "#0f2a47" });
      const avif = await img.avif({ quality: QUALIDADE ?? c.qualidade, effort: 7, chromaSubsampling: "4:2:0" }).toBuffer();
      const q = { v, p: Math.round(r.p * 1e5) / 1e5, ponto: [um(r.ponto[0]), um(r.ponto[1]), tres(r.ponto[2]), tres(r.ponto[3])] };
      if (r.balcao) q.balcao = [um(r.balcao[0]), um(r.balcao[1]), tres(r.balcao[2])];
      if (r.globo) q.globo = r.globo.map(um);
      if (r.foco) q.foco = [um(r.foco[0]), um(r.foco[1]), escala(r.foco[2])];
      lista.push({ q, img: avif });
      feitos++;
      process.stdout.write(`\r${nome}: ${feitos} de ${total} quadros novos (${Math.round((Date.now() - t0) / 1000)} s)   `);
    }
    novos.set(i, lista);
  }
  await navegador.close();
  process.stdout.write("\n");
  const quadros = [];
  const imgs = [];
  cabeca.quadros.forEach((q, i) => {
    quadros.push(q);
    imgs.push(imagens[i]);
    for (const x of novos.get(i) ?? []) {
      quadros.push(x.q);
      imgs.push(x.img);
    }
  });
  for (let i = 1; i < quadros.length; i++) if (!(quadros[i].v > quadros[i - 1].v)) throw new Error(`o avanço não cresce no quadro ${i}`);
  const ordem = [0, quadros.length - 1];
  const visto = new Set(ordem);
  for (const passo of [16, 8, 4, 2, 1])
    for (let i = 0; i < quadros.length; i += passo)
      if (!visto.has(i)) {
        visto.add(i);
        ordem.push(i);
      }
  cabeca.quadros = quadros;
  cabeca.ordem = ordem;
  cabeca.tamanhos = ordem.map((i) => imgs[i].length);
  const json = Buffer.from(JSON.stringify(cabeca));
  const topo = Buffer.alloc(8);
  topo.write("QDR1", 0, "ascii");
  topo.writeUInt32LE(json.length, 4);
  const saida = Buffer.concat([topo, json, ...ordem.map((i) => imgs[i])]);
  writeFileSync(arquivo, saida);
  console.log(`${nome}: ${total} quadros novos em ${pares.length} pares; ${quadros.length} quadros; ${(saida.length / 1048576).toFixed(2)} MB`);
}

for (const nome of args.conjunto ? [args.conjunto] : ["celular", "mesa"]) {
  if (args.inserir) {
    await inserirQuadros(nome, args.inserir.split(",").map((x) => x.split(":").map(Number)));
  } else if (args.refazer) {
    const [i0, i1] = args.refazer.split("-").map(Number);
    await refazerTrecho(nome, i0, i1);
  } else await ("so-cabeca" in args ? refazerCabeca(nome) : gravar(nome));
}
