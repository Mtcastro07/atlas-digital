// O worker que abre as imagens da viagem (01.12.2026, a decisão 85). No iPhone, o condutor viu a viagem em quadros sem a
// fluidez esperada: no Safari, abrir uma imagem (o createImageBitmap de um AVIF) pode correr no fio principal, que é o
// mesmo que desenha cada quadro da rolagem. Aqui, cada imagem se abre longe dele e volta pronta, transferida (sem cópia).
// Sem DOM, sem rede, sem armazenamento.

// lento: só no diagnóstico (?diagnostico&lento=30), o tempo mínimo de cada abertura, em ms, para imitar no computador o
// tempo do iPhone (o freio de CPU das ferramentas do Chrome não alcança os workers)
export type PedidoDeImagem = { i: number; lote: number; imagem: Blob; lento?: number };
export type ImagemAberta = { i: number; lote: number; bm: ImageBitmap | null; ms: number };

const escopo = self as unknown as {
  onmessage: ((ev: MessageEvent<PedidoDeImagem>) => void) | null;
  postMessage(m: ImagemAberta, transferir?: Transferable[]): void;
};

escopo.onmessage = async ({ data: { i, lote, imagem, lento } }) => {
  const t0 = performance.now();
  try {
    // pré-multiplicada: a textura da GPU a usa assim (viagem-reprojecao.ts); no canvas 2D, tanto faz. Sem a opção (um
    // navegador que a recuse), a padrão
    const bm = await createImageBitmap(imagem, { premultiplyAlpha: "premultiply" }).catch(() => createImageBitmap(imagem));
    if (lento) while (performance.now() - t0 < lento); // o diagnóstico: ocupa o worker como o iPhone ocuparia
    escopo.postMessage({ i, lote, bm, ms: performance.now() - t0 }, [bm]);
  } catch {
    escopo.postMessage({ i, lote, bm: null, ms: -1 });
  }
};
