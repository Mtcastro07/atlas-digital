// lib/som.ts — o som do site, pela Web Audio, sem biblioteca (producao/esteira/09-movimento.md, seção 15.8). Desde
// 10.11.2026. A ilha é components/ilhas/chave-do-som.tsx; o teste, testes/som.test.ts (com um contexto de áudio de mentira).
// A base não toca som nenhum: nada nasce antes do clique em "Ligar o som", e o site sem som não importa este arquivo.
//
// As garantias (seção 15.8):
// - nada antes do clique: o AudioContext nasce no clique, e só então os arquivos de public/som/ se baixam, em Opus (.webm)
//   ou AAC (.m4a), o que o navegador tocar (canPlayType);
// - o ganho mestre a VOLUME_PADRAO, com o controle à vista; toda entrada e saída em rampa de RAMPA_MS, para nunca estalar;
// - a pausa do ambiente, a aba oculta e a peça fora da tela suspendem o contexto (a ilha chama suspender e retomar);
// - dois tipos: o ambiente (o laço baixo) e a resposta (um som curto, até RESPOSTA_MAX_MS, no toque de uma peça; nunca na
//   ação principal nem no teclado de uso frequente);
// - o som não leva informação: cada som tem o equivalente visual na página.
// A escolha lembrada entre as visitas não existe: vale só para a visita (13-tecnologia-e-estrutura.md, seção 3.8, regra 1).

export const VOLUME_PADRAO = 0.5;
export const RAMPA_MS = 150;
export const RESPOSTA_MAX_MS = 300;
export const PASTA_DO_SOM = "/som";

export type Formato = "webm" | "m4a";

/** O formato que o navegador toca: o Opus em WebM, senão o AAC em MP4; null se nenhum. */
export function escolherFormato(podeTocar: (tipo: string) => string): Formato | null {
  if (podeTocar('audio/webm; codecs="opus"')) return "webm";
  if (podeTocar('audio/mp4; codecs="mp4a.40.2"')) return "m4a";
  return null;
}

export const arquivoDoSom = (nome: string, formato: Formato) => `${PASTA_DO_SOM}/${nome}.${formato}`;

/** O mínimo do GainNode que a rampa usa (o teste passa um de mentira). */
export type Ganho = {
  value: number;
  cancelScheduledValues(t: number): unknown;
  setValueAtTime(v: number, t: number): unknown;
  linearRampToValueAtTime(v: number, t: number): unknown;
};

/** Leva o ganho ao alvo em rampa linear de `ms`, a partir do valor de agora; devolve o instante do fim, em s. */
export function rampa(ganho: Ganho, alvo: number, agora: number, ms = RAMPA_MS) {
  const fim = agora + ms / 1000;
  ganho.cancelScheduledValues(agora);
  ganho.setValueAtTime(ganho.value, agora);
  ganho.linearRampToValueAtTime(Math.min(1, Math.max(0, alvo)), fim);
  return fim;
}

/** O som de uma visita: o contexto, o ganho mestre, o laço do ambiente e as respostas. */
export function criarSom({
  ambiente,
  respostas = [],
  criarContexto = () => new AudioContext(),
  buscar = (url: string) => fetch(url).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(`som: ${r.status} em ${url}`)))),
  podeTocar = (tipo: string) => document.createElement("audio").canPlayType(tipo),
}: {
  /** O nome do laço do ambiente, sem a extensão (public/som/<nome>.webm e .m4a). */
  ambiente?: string;
  /** Os nomes das respostas curtas. */
  respostas?: string[];
  criarContexto?: () => AudioContext;
  buscar?: (url: string) => Promise<ArrayBuffer>;
  podeTocar?: (tipo: string) => string;
}) {
  let ctx: AudioContext | null = null;
  let mestre: GainNode | null = null;
  let laco: AudioBufferSourceNode | null = null;
  let volume = VOLUME_PADRAO;
  let ligado = false;
  const buffers = new Map<string, AudioBuffer>();

  async function carregar(nome: string, formato: Formato) {
    if (!ctx || buffers.has(nome)) return;
    buffers.set(nome, await ctx.decodeAudioData(await buscar(arquivoDoSom(nome, formato))));
  }

  return {
    get ligado() {
      return ligado;
    },
    get volume() {
      return volume;
    },
    /** No clique: cria o contexto (só aqui), baixa os arquivos e sobe o ambiente em rampa. */
    async ligar() {
      const formato = escolherFormato(podeTocar);
      if (!formato) throw new Error("som: o navegador não toca Opus nem AAC");
      if (!ctx) {
        ctx = criarContexto();
        mestre = ctx.createGain();
        mestre.gain.value = 0;
        mestre.connect(ctx.destination);
      }
      await ctx.resume();
      await Promise.all([...(ambiente ? [ambiente] : []), ...respostas].map((n) => carregar(n, formato)));
      if (ambiente && !laco && mestre) {
        laco = ctx.createBufferSource();
        laco.buffer = buffers.get(ambiente) ?? null;
        laco.loop = true;
        laco.connect(mestre);
        laco.start();
      }
      if (mestre) rampa(mestre.gain, volume, ctx.currentTime);
      ligado = true;
    },
    /** Desce em rampa e suspende o contexto; os arquivos ficam na memória da página. */
    async desligar() {
      ligado = false;
      if (!ctx || !mestre) return;
      const fim = rampa(mestre.gain, 0, ctx.currentTime);
      await new Promise((r) => setTimeout(r, Math.max(0, (fim - ctx!.currentTime) * 1000) + 20));
      if (!ligado) await ctx.suspend();
    },
    /** O volume do controle à vista, de 0 a 1, em rampa. */
    mudarVolume(v: number) {
      volume = Math.min(1, Math.max(0, v));
      if (ctx && mestre && ligado) rampa(mestre.gain, volume, ctx.currentTime);
    },
    /** Uma resposta curta, só com o som ligado. */
    tocar(nome: string) {
      const b = buffers.get(nome);
      if (!ctx || !mestre || !ligado || !b) return;
      const s = ctx.createBufferSource();
      s.buffer = b;
      s.connect(mestre);
      s.start(0, 0, RESPOSTA_MAX_MS / 1000);
    },
    /** A pausa, a aba oculta, a peça fora da tela. */
    async suspender() {
      if (ctx && ctx.state === "running") await ctx.suspend();
    },
    async retomar() {
      if (ctx && ligado && ctx.state === "suspended") await ctx.resume();
    },
  };
}

export type Som = ReturnType<typeof criarSom>;
