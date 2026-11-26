// testes/som.test.ts — o som pela Web Audio (lib/som.ts; producao/esteira/09-movimento.md, seção 15.8), com um contexto de
// áudio de mentira: nada antes do clique, o formato pelo canPlayType, a rampa de 150 ms, o volume e a suspensão. Desde 10.11.2026.
import assert from "node:assert/strict";
import { test } from "node:test";
import { RAMPA_MS, VOLUME_PADRAO, arquivoDoSom, criarSom, escolherFormato, rampa, type Ganho } from "../lib/som.ts";

function ganhoDeMentira(valor = 0) {
  const passos: string[] = [];
  const g: Ganho & { passos: string[] } = {
    value: valor,
    passos,
    cancelScheduledValues: (t) => passos.push(`cancela ${t}`),
    setValueAtTime: (v, t) => passos.push(`fixa ${v} em ${t}`),
    linearRampToValueAtTime: (v, t) => {
      passos.push(`rampa ${v} até ${+t.toFixed(3)}`);
      g.value = v;
    },
  };
  return g;
}

function contextoDeMentira() {
  const registro = { criado: 0, iniciados: 0, estado: "running" as AudioContextState, decodificados: [] as string[] };
  const ctx = {
    currentTime: 1,
    get state() {
      return registro.estado;
    },
    destination: {},
    createGain: () => ({ gain: ganhoDeMentira(), connect: () => undefined }),
    createBufferSource: () => ({ buffer: null, loop: false, connect: () => undefined, start: () => void registro.iniciados++ }),
    decodeAudioData: async (b: ArrayBuffer) => (registro.decodificados.push(new TextDecoder().decode(b)), { duracao: 1 }),
    resume: async () => void (registro.estado = "running"),
    suspend: async () => void (registro.estado = "suspended"),
  };
  return { registro, criar: () => (registro.criado++, ctx as unknown as AudioContext) };
}

test("som: o formato pelo canPlayType (o Opus antes do AAC) e o caminho em public/som/", () => {
  assert.equal(escolherFormato((t) => (t.includes("opus") ? "probably" : "maybe")), "webm");
  assert.equal(escolherFormato((t) => (t.includes("mp4a") ? "maybe" : "")), "m4a");
  assert.equal(escolherFormato(() => ""), null);
  assert.equal(arquivoDoSom("navalha", "webm"), "/som/navalha.webm");
});

test("som: a rampa de 150 ms parte do valor de agora e nunca passa de 0 a 1", () => {
  const g = ganhoDeMentira(0.2);
  const fim = rampa(g, 0.8, 2);
  assert.equal(RAMPA_MS, 150);
  assert.equal(fim, 2.15);
  assert.deepEqual(g.passos, ["cancela 2", "fixa 0.2 em 2", "rampa 0.8 até 2.15"]);
  rampa(g, 3, 3);
  assert.equal(g.value, 1);
});

test("som: nada nasce antes do clique; o ligar cria o contexto, baixa os arquivos e sobe o ambiente", async () => {
  const { registro, criar } = contextoDeMentira();
  const pedidos: string[] = [];
  const s = criarSom({
    ambiente: "agua",
    respostas: ["porta"],
    criarContexto: criar,
    buscar: async (url) => (pedidos.push(url), new TextEncoder().encode(url).buffer as ArrayBuffer),
    podeTocar: (t) => (t.includes("opus") ? "probably" : ""),
  });
  assert.equal(registro.criado, 0, "nenhum contexto antes do clique");
  assert.equal(pedidos.length, 0, "nenhum arquivo antes do clique");
  assert.equal(s.ligado, false);
  assert.equal(s.volume, VOLUME_PADRAO);
  await s.ligar();
  assert.equal(registro.criado, 1);
  assert.deepEqual(pedidos.sort(), ["/som/agua.webm", "/som/porta.webm"]);
  assert.equal(registro.iniciados, 1, "o laço do ambiente");
  assert.equal(s.ligado, true);
  s.tocar("porta");
  assert.equal(registro.iniciados, 2, "a resposta, com o som ligado");
  await s.suspender();
  assert.equal(registro.estado, "suspended");
  await s.retomar();
  assert.equal(registro.estado, "running");
  await s.desligar();
  assert.equal(s.ligado, false);
  assert.equal(registro.estado, "suspended");
  s.tocar("porta");
  assert.equal(registro.iniciados, 2, "nenhuma resposta com o som desligado");
});

test("som: o navegador sem Opus nem AAC recusa ligar", async () => {
  const { registro, criar } = contextoDeMentira();
  const s = criarSom({ ambiente: "agua", criarContexto: criar, buscar: async () => new ArrayBuffer(0), podeTocar: () => "" });
  await assert.rejects(() => s.ligar(), /Opus nem AAC/);
  assert.equal(registro.criado, 0);
});
