// O worker do giro da capa (a parte BF, 26.11.2026; decisões 42, 44 e 46): o globo que gira parado no alto da página (e
// no celular, na caixa dele) é desenhado aqui, num OffscreenCanvas, e não no fio principal, onde ocupava ~90 % do tempo a
// 4× (a parte BE). O desenho é o mesmo (ilhas/carta-viva-pintor.ts); o fio principal decide o estado de cada quadro (a
// rolagem, o giro, o dedo, a volta a Niterói, a pausa) e só manda o estado. Sem DOM, sem rede, sem armazenamento.
import { criarPintor, type Cena, type Estado, type GeoPronta } from "./carta-viva-pintor";

export type Pedido =
  | { tipo: "folha"; folha: OffscreenCanvas }
  | { tipo: "geo"; geo: GeoPronta }
  | { tipo: "cena"; cena: Omit<Cena, "furos"> & { furos: Cena["furos"] | undefined }; largura: number; altura: number }
  | { tipo: "quadro"; n: number; e: Estado }
  | { tipo: "soltar" };
export type Resposta = { tipo: "pronto" } | { tipo: "falhou" } | { tipo: "desenhou"; n: number };

const escopo = self as unknown as {
  onmessage: ((ev: MessageEvent<Pedido>) => void) | null;
  postMessage(m: Resposta): void;
  requestAnimationFrame?: (f: () => void) => number;
};
// O quadro do worker no ritmo da tela (o requestAnimationFrame do worker, que entrega o canvas junto com o vsync); sem
// ele (navegadores antigos), na próxima tarefa. Num setTimeout, o quadro chegava fora do prazo da batida: medido.
const naBatida = escopo.requestAnimationFrame ? (f: () => void) => escopo.requestAnimationFrame!(f) : (f: () => void) => setTimeout(f, 0);

let folha: OffscreenCanvas | null = null;
let camada: OffscreenCanvas | null = null;
let desenhar: ReturnType<typeof criarPintor> | null = null;
let geo: GeoPronta | null = null;
let cena: Cena | null = null;
// só o último quadro pedido se desenha: se o worker atrasar, os do meio se descartam
let pendente: { n: number; e: Estado } | null = null;
// o tamanho novo do canvas espera o próximo quadro: trocado e desenhado na mesma tarefa, a tela nunca o vê vazio
let tamanho: { largura: number; altura: number } | null = null;
let marcado = false;

function pintar() {
  marcado = false;
  if (!pendente || !desenhar || !geo || !cena) return;
  const { n, e } = pendente;
  pendente = null;
  if (tamanho)
    for (const c of [folha, camada]) {
      if (!c) continue;
      c.width = tamanho.largura;
      c.height = tamanho.altura;
    }
  tamanho = null;
  desenhar(e, geo, cena);
  escopo.postMessage({ tipo: "desenhou", n });
}

escopo.onmessage = ({ data: d }) => {
  if (d.tipo === "folha") {
    folha = d.folha;
    camada = new OffscreenCanvas(folha.width || 1, folha.height || 1);
    const ctx = folha.getContext("2d");
    const lx = camada.getContext("2d");
    if (!ctx || !lx || typeof Path2D === "undefined") {
      escopo.postMessage({ tipo: "falhou" });
      return;
    }
    desenhar = criarPintor(ctx, lx);
    escopo.postMessage({ tipo: "pronto" });
  } else if (d.tipo === "geo") geo = d.geo;
  else if (d.tipo === "cena") {
    // sem a máscara (undefined), a mesma de antes (a parte BG); com outra, a antiga se solta
    const furos = d.cena.furos === undefined ? (cena?.furos ?? null) : d.cena.furos;
    if (d.cena.furos !== undefined) (cena?.furos as ImageBitmap | null | undefined)?.close?.();
    cena = { ...d.cena, furos };
    tamanho = folha && folha.width === d.largura && folha.height === d.altura ? null : { largura: d.largura, altura: d.altura };
  } else if (d.tipo === "quadro") {
    pendente = d;
    if (!marcado) {
      marcado = true;
      naBatida(pintar);
    }
  } else if (d.tipo === "soltar") {
    folha = camada = null;
    desenhar = null;
    pendente = null;
  }
};
