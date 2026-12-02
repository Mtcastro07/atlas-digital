// O worker que abre as imagens da viagem (01.12.2026, a decisão 85). No iPhone, o condutor viu a viagem em quadros sem a
// fluidez esperada: no Safari, abrir uma imagem (o createImageBitmap de um AVIF) pode correr no fio principal, que é o
// mesmo que desenha cada quadro da rolagem. Aqui, cada imagem se abre longe dele e volta pronta, transferida (sem cópia).
// Sem DOM, sem rede, sem armazenamento.

export type PedidoDeImagem = { i: number; lote: number; imagem: Blob };
export type ImagemAberta = { i: number; lote: number; bm: ImageBitmap | null; ms: number };

const escopo = self as unknown as {
  onmessage: ((ev: MessageEvent<PedidoDeImagem>) => void) | null;
  postMessage(m: ImagemAberta, transferir?: Transferable[]): void;
};

escopo.onmessage = async ({ data: { i, lote, imagem } }) => {
  const t0 = performance.now();
  try {
    const bm = await createImageBitmap(imagem);
    escopo.postMessage({ i, lote, bm, ms: performance.now() - t0 }, [bm]);
  } catch {
    escopo.postMessage({ i, lote, bm: null, ms: -1 });
  }
};
