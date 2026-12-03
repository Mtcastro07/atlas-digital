// Grava a profundidade e a câmera de cada quadro da viagem (03.12.2026, a decisão 92).
//
// O condutor, no iPhone, com a rolagem que para com o dedo (a decisão 91): "parece trilhos, onde quando está parando,
// começa a trotar". Cada imagem gravada vale ~9 px de rolagem, e a troca de uma para a vizinha é um pulo: mesmo levadas à
// mesma escala em volta do foco (o alinhamento de hoje), duas vizinhas diferem em 4% a 12% dos pixels (os prédios crescem
// em perspectiva, o globo gira); devagar, os pulos vêm a 5–20 por segundo. Com a profundidade de cada pixel e a câmera de
// cada quadro, o site leva a imagem à câmera exata do momento (a reprojeção, components/ilhas/viagem-reprojecao.ts), e o
// que sobra de pulo cai para 0,5% a 3% (o protótipo, medido nos quadros do celular).
//
// Para cada quadro do arquivo de quadros que já existe (public/viagem/quadros-<conjunto>.bin), pelo mesmo avanço v, o
// motor 3D desenha a cena (o mesmo desenho da gravação das imagens; ?gravar=1, sem as imagens) e devolve:
//   a câmera: a matriz do mundo (16 números, em coluna) e da projeção os quatro que importam [P00, P11, P02, P12]
//   a profundidade numa grade (um vértice a cada `passo` px CSS da janela gravada): a distância ao longo do eixo da
//     câmera. No ponto exato do vértice; no vazio (as linhas do globo têm fundo transparente), a mais perto num raio de meio
//     passo; sem nada ali, a esfera do globo (a conta exata do raio); sem ela, a profundidade do centro do globo (o fundo
//     da capa, transparente, anda com o globo); 0 se nem isso.
//   guardada em 8 bits, no logaritmo, entre a menor e a maior do quadro (1 a 255; 0, sem profundidade)
//
// O formato: gzip de "PRF1", uint32 (LE) o tamanho do cabeçalho, o cabeçalho em JSON ({ conjunto, colunas, linhas,
// quadros: [{ m, p, z: [ln da menor, ln da maior] }] }) e as grades, uma por quadro, na ordem dos quadros, linha a linha.
//
// Uso, com o build de produção servido (npm run build; npx next start -p 3100):
//   node ferramentas/viagem/gravar-profundidade.mjs [--base=http://localhost:3100] [--conjunto=celular|mesa] [--passo=<px>]

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";

import { chromium } from "playwright";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=")));
const BASE = args.base ?? "http://localhost:3100";
const CONJUNTOS = {
  celular: { W: 390, H: 844, passo: 8 },
  mesa: { W: 1536, H: 864, passo: 12 },
};
const DADOS = "ferramentas/viagem/dados";

function cabecaDosQuadros(nome) {
  const b = readFileSync(`public/viagem/quadros-${nome}.bin`);
  const n = b.readUInt32LE(4);
  return JSON.parse(b.subarray(8, 8 + n).toString());
}

async function gravar(nome) {
  const c = CONJUNTOS[nome];
  const passo = Number(args.passo ?? c.passo);
  const cab = cabecaDosQuadros(nome);
  if (cab.view.W !== c.W || cab.view.H !== c.H) throw new Error(`${nome}: a janela dos quadros (${cab.view.W} × ${cab.view.H}) não é a desta ferramenta`);
  const colunas = Math.round(c.W / passo) + 1;
  const linhas = Math.round(c.H / passo) + 1;

  const navegador = await chromium.launch({ channel: "chrome" });
  const pagina = await navegador.newPage({ viewport: { width: c.W, height: c.H }, deviceScaleFactor: 1 });
  for (const arquivo of ["globo", "relevo-grade", "curvas"])
    await pagina.route(`**/viagem/${arquivo}.bin.gz`, (r) => r.fulfill({ body: readFileSync(join(DADOS, `${arquivo}.bin.gz`)), contentType: "application/octet-stream" }));
  await pagina.goto(`${BASE}/?gravar=1`, { waitUntil: "load" });
  await pagina.waitForFunction(() => window.__viagem?.interno, null, { timeout: 180000 });

  await pagina.evaluate(
    ({ colunas, linhas, passo }) => {
      const { THREE, renderer, cena, camera, CENTRO, R } = window.__viagem.interno;
      const tam = renderer.getDrawingBufferSize(new THREE.Vector2());
      const W = tam.x;
      const H = tam.y;
      const dt = new THREE.DepthTexture(W, H, THREE.FloatType);
      const rt = new THREE.WebGLRenderTarget(W, H, { depthTexture: dt });
      const saida = new THREE.WebGLRenderTarget(W, H, { type: THREE.FloatType });
      const mat = new THREE.ShaderMaterial({
        uniforms: { tProf: { value: dt }, perto: { value: 1 }, longe: { value: 2 } },
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
        fragmentShader: `#include <packing>
          varying vec2 vUv; uniform sampler2D tProf; uniform float perto; uniform float longe;
          void main(){ float d = texture2D(tProf, vUv).x; gl_FragColor = vec4(d >= 1.0 ? 0.0 : -perspectiveDepthToViewZ(d, perto, longe), 0.0, 0.0, 1.0); }`,
      });
      const cenaQuad = new THREE.Scene();
      cenaQuad.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
      const camQuad = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const buf = new Float32Array(W * H * 4);
      const meio = Math.max(1, Math.round(((W / window.innerWidth) * passo) / 2)); // meio passo, em px do desenho
      window.__profundidade = (v) => {
        const r = window.__viagem.quadro(v, true);
        renderer.setRenderTarget(rt);
        renderer.render(cena, camera);
        mat.uniforms.perto.value = camera.near;
        mat.uniforms.longe.value = camera.far;
        renderer.setRenderTarget(saida);
        renderer.render(cenaQuad, camQuad);
        renderer.setRenderTarget(null);
        renderer.readRenderTargetPixels(saida, 0, 0, W, H, buf);
        const z = (x, y) => buf[((H - 1 - y) * W + x) * 4]; // a leitura vem de baixo para cima
        const m = camera.matrixWorld.elements;
        const pm = camera.projectionMatrix.elements;
        const [P00, P11, P02, P12] = [pm[0], pm[5], pm[8], pm[9]];
        const o = camera.position;
        // a profundidade do centro do globo (o fundo da capa) ao longo do eixo da câmera
        const eixo = new THREE.Vector3(-m[8], -m[9], -m[10]);
        const zCentro = Math.max(0, new THREE.Vector3().subVectors(CENTRO, o).dot(eixo));
        const grade = new Float64Array(colunas * linhas);
        for (let j = 0; j < linhas; j++)
          for (let i = 0; i < colunas; i++) {
            const px = Math.min(W - 1, Math.round((i / (colunas - 1)) * (W - 1)));
            const py = Math.min(H - 1, Math.round((j / (linhas - 1)) * (H - 1)));
            let d = z(px, py);
            if (!(d > 0)) {
              d = Infinity;
              for (let y = Math.max(0, py - meio); y <= Math.min(H - 1, py + meio); y++)
                for (let x = Math.max(0, px - meio); x <= Math.min(W - 1, px + meio); x++) {
                  const e = z(x, y);
                  if (e > 0 && e < d) d = e;
                }
              if (!Number.isFinite(d)) {
                // a esfera: o raio da câmera por este vértice, no mundo
                const nx = (i / (colunas - 1)) * 2 - 1;
                const ny = 1 - (j / (linhas - 1)) * 2;
                const vx = (nx + P02) / P00;
                const vy = (ny + P12) / P11;
                const dir = new THREE.Vector3(m[0] * vx + m[4] * vy - m[8], m[1] * vx + m[5] * vy - m[9], m[2] * vx + m[6] * vy - m[10]);
                const oc = new THREE.Vector3().subVectors(o, CENTRO);
                const a = dir.lengthSq();
                const b = 2 * oc.dot(dir);
                const cc = oc.lengthSq() - R * R;
                const disc = b * b - 4 * a * cc;
                const t = disc >= 0 ? (-b - Math.sqrt(disc)) / (2 * a) : -1;
                d = t > 0 ? t : zCentro; // o vetor da vista tem −1 no eixo: t é a profundidade
              }
            }
            grade[j * colunas + i] = d;
          }
        let lo = Infinity;
        let hi = -Infinity;
        for (const d of grade)
          if (d > 0) {
            lo = Math.min(lo, Math.log(d));
            hi = Math.max(hi, Math.log(d));
          }
        if (!(hi > lo)) hi = lo + 1e-6;
        const bytes = Array.from(grade, (d) => (d > 0 ? 1 + Math.round((254 * (Math.log(d) - lo)) / (hi - lo)) : 0));
        return { m: Array.from(m), p: [P00, P11, P02, P12], z: [lo, hi], bytes, p0: r.p };
      };
    },
    { colunas, linhas, passo },
  );

  const quadros = [];
  const grades = [];
  const t0 = Date.now();
  for (let k = 0; k < cab.quadros.length; k++) {
    const r = await pagina.evaluate((v) => window.__profundidade(v), cab.quadros[k].v);
    if (Math.abs(r.p0 - cab.quadros[k].p) > 2e-5) throw new Error(`${nome}: o quadro ${k} saiu em p = ${r.p0}, e não em ${cab.quadros[k].p}`);
    quadros.push({ m: r.m, p: r.p, z: r.z.map((x) => Math.round(x * 1e5) / 1e5) });
    grades.push(Buffer.from(r.bytes));
    if (k % 20 === 0) process.stdout.write(`\r${nome}: quadro ${k + 1}/${cab.quadros.length} (${Math.round((Date.now() - t0) / 1000)} s)`);
  }
  await navegador.close();
  process.stdout.write("\n");

  const json = Buffer.from(JSON.stringify({ conjunto: nome, colunas, linhas, quadros }));
  const topo = Buffer.alloc(8);
  topo.write("PRF1", 0, "ascii");
  topo.writeUInt32LE(json.length, 4);
  const cru = Buffer.concat([topo, json, ...grades]);
  const saida = gzipSync(cru, { level: 9 });
  writeFileSync(`public/viagem/profundidade-${nome}.bin`, saida);
  console.log(`${nome}: ${quadros.length} quadros, grade de ${colunas} × ${linhas} (a cada ${passo} px), ${(cru.length / 1048576).toFixed(2)} MB crus, ${(saida.length / 1048576).toFixed(2)} MB no arquivo`);
}

for (const nome of args.conjunto ? [args.conjunto] : ["celular", "mesa"]) await gravar(nome);
