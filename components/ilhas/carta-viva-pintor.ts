// O pintor do globo da capa e da carta do início (a parte BF, 26.11.2026; decisões 42, 44 e 46): o desenho de um quadro,
// tirado de ilhas/carta-viva.tsx sem mudar uma linha do traço, para valer igual nos dois lugares em que roda: no fio
// principal (a reserva, e a carta durante a rolagem) e no worker do giro (ilhas/carta-viva.worker.ts), que tira do fio
// principal o giro perpétuo da capa (~11 ms por quadro a 4×, medidos pela parte BE). Sem DOM: só o contexto 2D.

export type Ponto = { x: number; y: number };
export type Geo = { faixas: number[]; costa: number[][] };
export type Anel = { n: number; lat: Float32Array; dl: Float32Array; sl: Float32Array; cl: Float32Array; so: Float32Array; co: Float32Array; lon?: number | null; forte?: number };
type Contexto = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Folha = HTMLCanvasElement | OffscreenCanvas;

export const RAD = Math.PI / 180;
export const NIT = { lat: -(22 + 53 / 60), lon: -(43 + 6 / 60) }; // 22°53′ S · 43°06′ O (conteudo/site.ts, figuras.coordenadas)
export const LON_FINAL = -36;
export const PHI0 = 12 * RAD;
export const sP = Math.sin(PHI0);
export const cP = Math.cos(PHI0);
export const Ln = Math.hypot(-0.8, 0.42, 0.42);
export const L = [-0.8 / Ln, 0.42 / Ln, 0.42 / Ln]; // a luz rasante da 03
export const NIV = 10;
export const SEAM = -169 - NIT.lon; // a costura da carta no estreito de Bering
export const CREME = "#f3efec";
export const NAVY = "#0f2a47";
// A carta das telas: 20 px por grau nos Destaques (Niterói no ponto da régua) e 224/15 nos Passos (Niterói na estação 01).
export const S_DESTAQUES = 20;
export const S_PASSOS = 224 / 15;
// A mancha (a regra 2.1): navy a 4,5% na névoa, creme a 5% no navy, com a costa macia (o desfoque de 3,5 px a 20 px/grau).
export const ALFA_MANCHA = { escuro: 0.05, claro: 0.045 };
// Mais luz no globo da capa (a parte AA, 25.11.2026; decisoes.md, item 23: "dê mais luz a ele", sem crescer): o ganho da
// hachura da terra, da costa e do limbo aceso, e a luz do corpo da esfera. No celular, o globo menor (decisão 15) tem
// traços mais finos e lia como marca-d'água: o ganho é maior. O texto por cima continua ≥ 4,5:1 (a máscara e o véu).
// base: o piso somado à hachura (o lado da sombra não some); sombra: a força da sombra própria da esfera.
export const LUZ = {
  mesa: { terra: 1.3, base: 0, traco: 1.1, limbo: 1.35, corpo: 1.3, sombra: 1 },
  celular: { terra: 2.3, base: 0.14, traco: 1.35, limbo: 1.6, corpo: 1.5, sombra: 0.7 },
};
// A mancha pré-desenhada numa folha só, em plate carrée, de −70° a 130° de Niterói e de 55° N a 65° S, a 8 px por grau.
export const BS = 8;
export const DL0 = -70;
export const DL1 = 130;
export const LAT_N = 55;
export const LAT_S = -65;

export const cl = (v: number) => Math.min(1, Math.max(0, v));
export const ss = (a: number, b: number, v: number) => {
  const t = cl((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const norm = (lon: number) => ((((lon + 180) % 360) + 360) % 360) - 180;
export const dlNit = (lon: number) => {
  let d = lon - NIT.lon;
  while (d < SEAM) d += 360;
  while (d >= SEAM + 360) d -= 360;
  return d;
};
export const orto = (lat: number, lon: number, l0: number) => {
  const f = lat * RAD;
  const d = (lon - l0) * RAD;
  const cf = Math.cos(f);
  const sf = Math.sin(f);
  const cd = Math.cos(d);
  return { x: cf * Math.sin(d), y: cP * sf - sP * cf * cd, z: sP * sf + cP * cf * cd };
};
export const luzDe = (x: number, y: number, z: number) => x * L[0] + y * L[1] + z * L[2];
export const tom = (x: number, y: number, z: number) => {
  const t = Math.min(1, Math.max(0, (luzDe(x, y, z) + 0.05) / 0.85)) ** 1.25;
  return Math.min(NIV - 1, Math.floor(t * (0.45 + 0.55 * Math.sqrt(Math.max(0, z))) * NIV));
};
export const opac = (n: number) => 0.14 + 0.84 * (n / (NIV - 1)) ** 0.85;
export const polo = (lat: number) => Math.min(1, Math.max(0, (67 - lat) / (67 - 58))); // a calota: a gravura some de 58° a 67° N
/** Da noite (0) ao dia (1), pelo cosseno da distância ao ponto subsolar; a hachura da noite fica a 40%. */
export const luzDoDia = (c: number) => 0.4 + 0.6 * ss(-0.1, 0.05, c);

export function anel(lons: ArrayLike<number>, lats: ArrayLike<number>): Anel {
  const n = lons.length;
  const o: Anel = { n, lat: Float32Array.from(lats), dl: new Float32Array(n), sl: new Float32Array(n), cl: new Float32Array(n), so: new Float32Array(n), co: new Float32Array(n) };
  for (let k = 0; k < n; k++) {
    o.dl[k] = dlNit(lons[k]);
    o.sl[k] = Math.sin(lats[k] * RAD);
    o.cl[k] = Math.cos(lats[k] * RAD);
    o.so[k] = Math.sin(lons[k] * RAD);
    o.co[k] = Math.cos(lons[k] * RAD);
  }
  return o;
}

/** A geometria pronta: as faixas da hachura, a costa e a grade com senos e cossenos (a mancha, que precisa do DOM, é de ilhas/carta-viva.tsx). */
export function prepararGeo(G: Geo) {
  const nF = G.faixas.length / 3;
  const fLat = new Float32Array(nF);
  const fA = new Float32Array(nF);
  const fB = new Float32Array(nF);
  const fJ = new Int32Array(nF);
  const fSin = new Float32Array(nF);
  const fCos = new Float32Array(nF);
  const fPolo = new Float32Array(nF);
  for (let i = 0; i < nF; i++) {
    const j = G.faixas[3 * i];
    fJ[i] = j;
    fLat[i] = -89.79 + 0.14 * j;
    fA[i] = G.faixas[3 * i + 1];
    fB[i] = G.faixas[3 * i + 2];
    fSin[i] = Math.sin(fLat[i] * RAD);
    fCos[i] = Math.cos(fLat[i] * RAD);
    fPolo[i] = polo(fLat[i]);
  }
  const aneis = G.costa.map((r) => {
    const lons: number[] = [];
    const lats: number[] = [];
    for (let k = 0; k < r.length; k += 2) {
      lons.push(r[k]);
      lats.push(r[k + 1]);
    }
    return anel(lons, lats);
  });
  const grade: Anel[] = [];
  for (let lon = -180; lon < 180; lon += 15) {
    const lons: number[] = [];
    const lats: number[] = [];
    for (let lat = -90; lat <= 76; lat += 2) {
      lons.push(lon);
      lats.push(Math.min(lat, 75));
    }
    grade.push(Object.assign(anel(lons, lats), { lon, forte: lon % 90 === 0 ? 1.45 : 1 }));
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const lons: number[] = [];
    const lats: number[] = [];
    for (let lon = -180; lon <= 180; lon += 2) {
      lons.push(lon);
      lats.push(lat);
    }
    grade.push(Object.assign(anel(lons, lats), { lon: null, forte: lat === 0 ? 1.2 : 1 }));
  }
  return { nF, fLat, fA, fB, fJ, fSin, fCos, fPolo, aneis, grade };
}

/** A geometria pronta e, só no fio principal, a mancha tingida da carta (o worker só pinta o globo: sem a carta). */
export type GeoPronta = ReturnType<typeof prepararGeo> & { mancha?: Folha; tinta?: { creme: Folha; navy: Folha } };

/** O que o quadro desenha: a rolagem, a longitude, o desdobrar e a carta (ilhas/carta-viva.tsx, o quadro). */
export type Estado = { y: number; lon0: number; t: number; s: number; anc: Ponto; oc: Ponto; alfaCarta: number; acesa: { lon: number; k: number } | null; globo: boolean; guardar?: boolean };

/** As medidas que o desenho usa (da página, no fio principal), a densidade, a máscara da capa e o sol da visita. */
export type Cena = {
  W: number;
  H: number;
  K: number;
  R: number;
  T: { destaques: number };
  faixas: [number, number, boolean][];
  dpr: number;
  mesa: boolean;
  mascara: { luz: number; costa: number };
  sol: { lon: number; seno: number; cosseno: number };
  /** a máscara da capa (a hachura rareia atrás do título), da largura da janela; null no celular */
  furos: CanvasImageSource & { width: number; height: number } | null;
};

/**
 * O pintor de um canvas: o contexto dele e a camada (a folha das linhas, do mesmo tamanho), com o traço parado guardado
 * entre os quadros. Devolve o desenho de um quadro, que diz se pintou alguma coisa (o canvas vazio sai da página).
 */
export function criarPintor(ctx: Contexto, lx: Contexto) {
  type Balde = { a: number; w: number; p: Path2D; comum: boolean };
  // O globo parado na capa (o giro, t = 0): a hachura e a costa só mudam com o passo, e não a cada quadro. Os traços do
  // passo ficam guardados, e o quadro só refaz a grade (o meridiano aceso muda de força dentro do passo).
  let guardado: { lon0: number; x: number; y: number; K: number; R: number; W: number; H: number; baldes: Map<number, Balde> } | null = null;

  return function desenhar(e: Estado, geo: GeoPronta, M: Cena): boolean {
    const { W, H, K, R, T, dpr, furos, mascara, sol } = M;
    const { y, lon0, t, s, anc, oc, alfaCarta, acesa, globo } = e;
    const { nF, fLat, fA, fB, fJ, fSin, fCos, fPolo, aneis, grade, mancha, tinta } = geo;
    const fx = (dl: number) => anc.x + s * dl;
    const fy = (lat: number) => anc.y - s * (lat - NIT.lat);
    const fora = (x0: number, y0: number, x1: number, y1: number) =>
      (x0 < -20 && x1 < -20) || (x0 > W + 20 && x1 > W + 20) || (y0 < -20 && y1 < -20) || (y0 > H + 20 && y1 > H + 20);
    const sL0 = Math.sin(lon0 * RAD);
    const cL0 = Math.cos(lon0 * RAD);
    // o dia e a noite (a adição 15): o cosseno da distância ao sol, de cos(lon − lon0) e sen(lon − lon0), já à mão nos laços
    const sDs = Math.sin((lon0 - sol.lon) * RAD);
    const { seno: senoSol, cosseno: cossenoSol } = sol;
    const cDs = Math.cos((lon0 - sol.lon) * RAD);
    const aoSol = (sLat: number, cLat: number, cd: number, sd: number) => sLat * senoSol + cLat * cossenoSol * (cd * cDs - sd * sDs);
    const esfera = globo ? 1 - t : 0; // parado no quadro 0 ou no 24, o globo é o pôster
    const luz = M.mesa ? LUZ.mesa : LUZ.celular;
    const ateCapa = T.destaques - y; // a borda de baixo da capa, na tela

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // 1. a sombra própria e a luz da esfera, acesa desde o primeiro quadro (sem o halo, que saiu na redução)
    if (esfera > 0 && ateCapa > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, ateCapa);
      ctx.clip();
      ctx.beginPath();
      ctx.arc(oc.x, oc.y, 99.6 * K, 0, 7);
      ctx.clip();
      ctx.globalAlpha = esfera;
      const gs = ctx.createRadialGradient(oc.x + 69.4 * K, oc.y + 36.4 * K, 0, oc.x + 69.4 * K, oc.y + 36.4 * K, 120 * K);
      gs.addColorStop(0, `rgba(4,14,28,${(0.62 * luz.sombra).toFixed(3)})`);
      gs.addColorStop(0.6, `rgba(4,14,28,${(0.3 * luz.sombra).toFixed(3)})`);
      gs.addColorStop(1, "rgba(4,14,28,0)");
      ctx.fillStyle = gs;
      ctx.fillRect(oc.x - R, oc.y - R, 2 * R, 2 * R);
      const lxp = oc.x - 57.8 * K;
      const lyp = oc.y + mascara.luz * K;
      const gl = ctx.createRadialGradient(lxp, lyp, 0, lxp, lyp, 150 * K);
      gl.addColorStop(0, `rgba(58,104,152,${(0.45 * luz.corpo).toFixed(3)})`);
      gl.addColorStop(0.38, `rgba(30,70,112,${(0.3 * luz.corpo).toFixed(3)})`);
      gl.addColorStop(1, "rgba(15,42,71,0)");
      ctx.fillStyle = gl;
      ctx.fillRect(oc.x - R, oc.y - R, 2 * R, 2 * R);
      ctx.restore();
    }

    // 2. a mancha da carta, tingida por faixa: creme a 5% no navy, navy a 4,5% na névoa
    // (a mancha já vem tingida: uma passada só, recortada em cada faixa, no lugar da folha de tela inteira)
    if (alfaCarta > 0.002) {
      const k = s / BS;
      const mx0 = anc.x + s * DL0;
      const my0 = anc.y - s * (LAT_N - NIT.lat);
      for (const [a, b, esc] of M.faixas) {
        const y0 = Math.max(0, a - y);
        const y1 = Math.min(H, b - y);
        if (y1 <= y0) continue;
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, y0, W, y1 - y0);
        ctx.clip();
        // o filtro bilinear (o padrão), e não o bicúbico: a mancha é lisa, e o resultado é o mesmo (≤ 1 nível, medido),
        // mas o bicúbico em cada faixa, direto no canvas, levava a GPU ao teto no desdobrar da capa
        ctx.globalAlpha = alfaCarta * (esc ? ALFA_MANCHA.escuro : ALFA_MANCHA.claro);
        ctx.drawImage(esc ? tinta!.creme : tinta!.navy, mx0, my0, mancha!.width * k, mancha!.height * k);
        ctx.restore();
      }
    }

    // 3. a gravura do globo (a hachura, a costa, a grade das horas, o limbo), enquanto ele se desdobra; some com a carta aberta
    if (esfera > 0.002) {
      // A chave do balde é um número (a força em 1/200 e a espessura em 1/10), e não um texto montado a cada segmento: eram
      // dezenas de milhares de textos por quadro, e a coleta de lixo travava o giro.
      const baldes = new Map<number, Balde>();
      const balde = (a: number, w: number) => {
        const ia = Math.round(a * 200);
        const iw = Math.round(w * 10);
        const ch = ia * 4096 + iw;
        let b = baldes.get(ch);
        if (!b) {
          b = { a: ia / 200, w: iw / 10, p: new Path2D(), comum: false };
          baldes.set(ch, b);
        } else if (b.comum) {
          // o traço guardado do passo recebe a grade deste quadro: numa cópia, e o guardado fica intacto
          b.p = new Path2D(b.p);
          b.comum = false;
        }
        return b.p;
      };
      const atras = ss(0.85, 1, t);
      const corda = t > 0 ? 6 : 3;
      // Parado (t = 0), tudo o que a camada pinta cabe no círculo do globo (com a folga dos traços): as passadas de tela
      // inteira da camada (limpar, a máscara, a tinta, a cópia para o canvas) ficam recortadas nessa caixa.
      const fixo = t === 0;
      const folga = 8 * K;
      const caixa = fixo
        ? (() => {
            const x0 = Math.max(0, Math.floor((oc.x - R - folga) * dpr));
            const y0 = Math.max(0, Math.floor((oc.y - R - folga) * dpr));
            const x1 = Math.min(lx.canvas.width, Math.ceil((oc.x + R + folga) * dpr));
            const y1 = Math.min(lx.canvas.height, Math.ceil((oc.y + R + folga) * dpr));
            return { x: x0, y: y0, w: Math.max(0, x1 - x0), h: Math.max(0, y1 - y0) };
          })()
        : null;
      const reusar = fixo && guardado !== null && guardado.lon0 === lon0 && guardado.x === oc.x && guardado.y === oc.y && guardado.K === K && guardado.R === R && guardado.W === W && guardado.H === H;
      if (!fixo) guardado = null;
      if (reusar) for (const [ch, b] of guardado!.baldes) baldes.set(ch, { a: b.a, w: b.w, p: b.p, comum: true });
      // a hachura
      for (let i = 0; !reusar && i < nF; i++) {
        const j = fJ[i];
        const lat = fLat[i];
        const f = fPolo[i];
        if (f <= 0.05 || j % 3 !== 0) continue;
        {
          const sy0 = oc.y - R * (cP * fSin[i] + sP * fCos[i]);
          const sy1 = oc.y - R * (cP * fSin[i] - sP * fCos[i]);
          const fyy = fy(lat);
          if (lerp(sy1, fyy, t) < -20 || lerp(sy0, fyy, t) > H + 20) continue;
        }
        const a = fA[i];
        const bb = fB[i];
        const n = Math.max(1, Math.ceil((bb - a) / corda));
        const st = (bb - a) / n;
        const cs = Math.cos(st * RAD);
        const sn = Math.sin(st * RAD);
        const dl0 = dlNit(a);
        let cd = Math.cos((a - lon0) * RAD);
        let sd = Math.sin((a - lon0) * RAD);
        let px = 0;
        let py = 0;
        let pz = 0;
        let pd = 0;
        let ox3 = 0;
        let oy3 = 0;
        for (let k = 0; k <= n; k++) {
          if (k) {
            const c2 = cd * cs - sd * sn;
            sd = sd * cs + cd * sn;
            cd = c2;
          }
          const x3 = fCos[i] * sd;
          const y3 = cP * fSin[i] - sP * fCos[i] * cd;
          const z3 = sP * fSin[i] + cP * fCos[i] * cd;
          const dl = dl0 + st * k;
          const x = lerp(oc.x + R * x3, fx(dl), t);
          const yy = lerp(oc.y - R * y3, fy(lat), t);
          if (k && Math.abs(dl - pd) < 180 && !fora(px, py, x, yy)) {
            const mxx = (x3 + ox3) / 2;
            const myy = (y3 + oy3) / 2;
            const mz = (z3 + pz) / 2;
            let al: number;
            let wd: number;
            if (mz > 0) {
              const nv = Math.max(0, Math.round(tom(mxx, myy, mz) * f - (1 - f) * 2));
              al = Math.min(1, (opac(nv) + luz.base) * luz.terra) * esfera * luzDoDia(aoSol(fSin[i], fCos[i], cd, sd));
              wd = (1.1 + 4.2 * (nv / (NIV - 1)) ** 1.2) * 0.1 * K * luz.traco;
            } else {
              al = (j % 12 === 0 ? 0.09 : 0) * esfera * (1 - atras);
              wd = 0.08 * K;
            }
            if (al > 0.004) {
              const p = balde(al, wd);
              p.moveTo(px, py);
              p.lineTo(x, yy);
            }
          }
          px = x;
          py = yy;
          pz = z3;
          pd = dl;
          ox3 = x3;
          oy3 = y3;
        }
      }
      // a costa (0,66 da passada quieta)
      const passo = t > 0 ? 2 : 1;
      for (const r of reusar ? [] : aneis) {
        let px = 0;
        let py = 0;
        let pz = 0;
        let pd = 0;
        let plat = 0;
        for (let k = 0; k < r.n; k += passo) {
          const lat = r.lat[k];
          const dl = r.dl[k];
          const sd = r.so[k] * cL0 - r.co[k] * sL0;
          const cd = r.co[k] * cL0 + r.so[k] * sL0;
          const z = sP * r.sl[k] + cP * r.cl[k] * cd;
          const x = lerp(oc.x + R * r.cl[k] * sd, fx(dl), t);
          const yy = lerp(oc.y - R * (cP * r.sl[k] - sP * r.cl[k] * cd), fy(lat), t);
          if (k && Math.abs(dl - pd) < 180 && polo((lat + plat) / 2) >= 0.5 && !fora(px, py, x, yy)) {
            const frente = (z + pz) / 2 > 0.02;
            const al = (frente ? Math.min(0.95, mascara.costa * luz.terra) * luzDoDia(aoSol(r.sl[k], r.cl[k], cd, sd)) : 0) * esfera;
            if (al > 0.004) {
              const p = balde(al, 0.24 * K);
              p.moveTo(px, py);
              p.lineTo(x, yy);
            }
          }
          px = x;
          py = yy;
          pz = z;
          pd = dl;
          plat = lat;
        }
      }
      // o passo novo, parado: guarda a hachura e a costa (cópias, antes de a grade entrar nos mesmos baldes)
      if (fixo && !reusar && e.guardar !== false) {
        const copia = new Map<number, Balde>();
        for (const [ch, b] of baldes) copia.set(ch, { a: b.a, w: b.w, p: new Path2D(b.p), comum: true });
        guardado = { lon0, x: oc.x, y: oc.y, K, R, W, H, baldes: copia };
      }
      // o fio de luz na borda do dia (a adição 15) saiu: visto de lado, lia como uma linha reta cortando o globo
      // (decisoes.md, item 42; a parte AZ)
      // a grade das horas (24 meridianos, paralelos a cada 15°), a 0,62; o meridiano da frente aceso
      for (const r of grade) {
        const forte = (r.forte ?? 1) * (acesa && r.lon === acesa.lon ? acesa.k : 1);
        let px = 0;
        let py = 0;
        let pd = 0;
        let ox = 0;
        let oy = 0;
        let oz = 0;
        for (let k = 0; k < r.n; k++) {
          const lat = r.lat[k];
          const dl = r.dl[k];
          const sd = r.so[k] * cL0 - r.co[k] * sL0;
          const cd = r.co[k] * cL0 + r.so[k] * sL0;
          const x3 = r.cl[k] * sd;
          const y3 = cP * r.sl[k] - sP * r.cl[k] * cd;
          const z3 = sP * r.sl[k] + cP * r.cl[k] * cd;
          const x = lerp(oc.x + R * x3, fx(dl), t);
          const yy = lerp(oc.y - R * y3, fy(lat), t);
          if (k && Math.abs(dl - pd) < 180 && !fora(px, py, x, yy)) {
            const mxx = (x3 + ox) / 2;
            const myy = (y3 + oy) / 2;
            const mz = (z3 + oz) / 2;
            let a0: number;
            let w0: number;
            if (mz <= 0) {
              a0 = 0.05 * Math.min(forte, 1.45);
              w0 = 0.2;
            } else {
              a0 = Math.min((0.07 + 0.42 * Math.max(0, luzDe(mxx, myy, mz)) ** 1.15) * forte, 0.7);
              w0 = (0.22 + 0.5 * mz) * (forte > 1.45 ? Math.min(1.8, 1.35 + (forte - 1.45) * 0.4) : forte > 1 ? 1.35 : 1);
            }
            const al = a0 * 0.62 * (mz <= 0 ? 1 - atras : 1) * esfera;
            if (al > 0.004) {
              const p = balde(al, w0 * K);
              p.moveTo(px, py);
              p.lineTo(x, yy);
            }
          }
          px = x;
          py = yy;
          pd = dl;
          ox = x3;
          oy = y3;
          oz = z3;
        }
      }
      lx.setTransform(1, 0, 0, 1, 0, 0);
      lx.globalCompositeOperation = "source-over";
      lx.globalAlpha = 1;
      if (caixa) lx.clearRect(caixa.x, caixa.y, caixa.w, caixa.h);
      else lx.clearRect(0, 0, lx.canvas.width, lx.canvas.height);
      lx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lx.strokeStyle = "#fff";
      lx.lineCap = "butt";
      lx.lineJoin = "round";
      for (const { a, w, p } of baldes.values()) {
        lx.globalAlpha = Math.min(1, a);
        lx.lineWidth = w;
        lx.stroke(p);
      }
      // o limbo e as marcas do equador (só na esfera)
      for (let gg = 0; gg < 360; gg += 2) {
        const a0 = gg * RAD;
        const a1 = (gg + 2) * RAD;
        const lz = Math.max(0, luzDe((Math.cos(a0) + Math.cos(a1)) / 2, (Math.sin(a0) + Math.sin(a1)) / 2, 0));
        lx.globalAlpha = esfera * Math.min(1, (Math.round((0.12 + 0.62 * lz) * 40) / 40) * 0.62 * (lz > 0 ? luz.limbo : 1));
        lx.lineWidth = (Math.round((0.5 + 0.9 * lz) * 5) / 5) * K;
        lx.beginPath();
        lx.moveTo(oc.x + R * Math.cos(a0), oc.y - R * Math.sin(a0));
        lx.lineTo(oc.x + R * Math.cos(a1), oc.y - R * Math.sin(a1));
        lx.stroke();
      }
      lx.globalAlpha = esfera * 0.32 * 0.62;
      lx.lineWidth = 0.6 * K;
      lx.beginPath();
      for (let lon = -180; lon < 180; lon += 15) {
        const p = orto(0, lon, lon0);
        if (p.z > 0.55) {
          const p1 = orto(1.5, lon, lon0);
          const p2 = orto(-1.5, lon, lon0);
          lx.moveTo(oc.x + R * p1.x, oc.y - R * p1.y);
          lx.lineTo(oc.x + R * p2.x, oc.y - R * p2.y);
        }
      }
      lx.stroke();
      // a máscara da capa (a hachura rareia atrás do texto), presa à página
      lx.setTransform(1, 0, 0, 1, 0, 0);
      lx.save();
      if (caixa) {
        lx.beginPath();
        lx.rect(caixa.x, caixa.y, caixa.w, caixa.h);
        lx.clip();
      }
      if (furos) {
        lx.globalCompositeOperation = "destination-out";
        lx.globalAlpha = esfera;
        lx.drawImage(furos, 0, -y * dpr, furos.width * dpr, furos.height * dpr);
      }
      // a tinta: creme no navy, navy na névoa
      lx.globalCompositeOperation = "source-atop";
      lx.globalAlpha = 1;
      for (const [a, b, esc] of M.faixas) {
        const y0 = Math.max(0, a - y);
        const y1 = Math.min(H, b - y);
        if (y1 > y0) {
          lx.fillStyle = esc ? CREME : NAVY;
          lx.fillRect(0, y0 * dpr, lx.canvas.width, (y1 - y0) * dpr);
        }
      }
      lx.restore();
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (caixa) ctx.drawImage(lx.canvas, caixa.x, caixa.y, caixa.w, caixa.h, caixa.x, caixa.y, caixa.w, caixa.h);
      else ctx.drawImage(lx.canvas, 0, 0);
      ctx.restore();
    }

    // 4. o aro de sombra da esfera, por cima das linhas
    if (esfera > 0 && ateCapa > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, ateCapa);
      ctx.clip();
      ctx.beginPath();
      ctx.arc(oc.x, oc.y, 99.6 * K, 0, 7);
      ctx.clip();
      ctx.globalAlpha = esfera;
      const gr = ctx.createRadialGradient(oc.x, oc.y, 0, oc.x, oc.y, R);
      gr.addColorStop(0.86, "rgba(6,23,41,0)");
      gr.addColorStop(1, "rgba(6,23,41,.45)");
      ctx.fillStyle = gr;
      ctx.fillRect(oc.x - R, oc.y - R, 2 * R, 2 * R);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    return (esfera > 0 && ateCapa > 0) || alfaCarta > 0.002;
  };
}
