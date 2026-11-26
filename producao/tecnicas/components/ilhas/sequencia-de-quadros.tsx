"use client";
// tecnicas/components/ilhas/sequencia-de-quadros.tsx — a sequência de quadros num canvas (producao/esteira/09-movimento.md,
// seção 15.10; producao/esteira/08-imagem-e-fotografia.md, seção 9.3; producao/tecnicas/README.md). Desde 18.11.2026, do
// estudo do motionsites.ai (producao/estudos/2026-11-18-motionsites/): é a técnica do objeto que gira com a rolagem, do
// voo pela paisagem, do produto que gira no arraste e do retrato que segue o cursor. Sem dependência.
//
// Os três modos:
// - "rolagem": o quadro pelo progresso do alvo (o pai da peça, por padrão) na tela; com a cena presa (o alvo alto e a peça
//   `sticky` dentro dele), `inicio={0} fim={1}`. Decorativo;
// - "ponteiro": o quadro pela posição do cursor na largura da tela, só com ponteiro fino, suavizado. Decorativo;
// - "arrastar": o produto que gira no arraste e no teclado (role="slider", as setas, Home e End, PageUp e PageDown); é
//   conteúdo que a visita manipula, e por isso fica também com movimento reduzido (sem suavização). Pede o `rotulo`.
//
// O que garante:
// - a `reserva` (o pôster: o quadro escolhido, preparado como as fotos, do servidor) dá o lugar e o tamanho (CLS 0) e fica
//   sem script, com a economia de dados e, nos modos decorativos, com movimento reduzido; o canvas entra por cima, absoluto,
//   só depois do primeiro quadro desenhado;
// - a carga pelos quatro casos de lib/carga.ts (no ocioso, na aproximação ou, no "arrastar", na primeira intenção), na
//   ordem de lib/sequencia.ts (as pontas e os meios primeiro), quatro de cada vez, decodificados antes de desenhar;
// - o desenho só quando o quadro muda, num requestAnimationFrame, com a resolução até 2× e nunca acima do quadro; parado
//   fora da tela; o quadro que ainda não chegou é trocado pelo carregado mais perto;
// - o celular com a sua pasta (`celular`), mais leve, abaixo de 64rem;
// - data-sequencia-pronta no invólucro depois do primeiro quadro, e data-quadro com o índice desenhado (a régua e o teste).
//
// Como se usa (servidor):
//   <section className="relative h-[300vh]">
//     <SequenciaDeQuadros modo="rolagem" inicio={0} fim={1} pasta="/videos/biscoito-rolagem" quadros={90} formato="avif"
//       largura={1920} altura={1080} celular={{ pasta: "/videos/biscoito-celular-rolagem", quadros: 60, largura: 1080, altura: 1920 }}
//       className="sticky top-0 h-svh" reserva={<picture>…o pôster…</picture>} />
//   </section>
// Os quadros: node ferramentas/preparar-video.mjs <original> biscoito --tipo=rolagem --quadros=90 (e a do celular, com o
// enquadramento dele e o nome biscoito-celular); o quadros.json da pasta dá `quadros`, `largura` e `formato`.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { aoMudarOMovimento } from "@/components/ilhas/controle-do-movimento";
import { MARGEM_DE_APROXIMACAO, SINAIS_DE_INTENCAO, posicaoDaCena, quandoCarregar, type Posicao } from "@/lib/carga";
import {
  caminhoDoQuadro,
  ordemDeCarga,
  progressoDaRolagem,
  quadroDoArraste,
  quadroDoPonteiro,
  quadroDoProgresso,
  quadroMaisProximo,
  recorteCobrir,
  type Formato,
} from "@/lib/sequencia";

type Fonte = { pasta: string; quadros: number; largura: number; altura: number; formato?: Formato };

const CELULAR = "(max-width: 63.99rem)";
const EM_PARALELO = 4;

export function SequenciaDeQuadros({
  modo,
  pasta,
  quadros,
  largura,
  altura,
  formato = "avif",
  celular,
  reserva,
  inicio = 1,
  fim = 0,
  alvo = "pai",
  suavizar,
  laco = true,
  rotulo,
  modeloDoValor,
  foco = [0.5, 0.5],
  posicao,
  className,
}: {
  modo: "rolagem" | "ponteiro" | "arrastar";
  /** A pasta pública dos quadros (a do preparar-video): /videos/<nome>-rolagem. */
  pasta: string;
  quadros: number;
  /** O tamanho do quadro, em px. */
  largura: number;
  altura: number;
  formato?: Formato;
  /** A sequência do celular (abaixo de 64rem), no enquadramento dele. */
  celular?: Fonte;
  /** O pôster, do servidor: dá o tamanho e fica sem script, com a economia de dados e no reduzido. */
  reserva: ReactNode;
  /** "rolagem": onde começa e acaba, em frações da altura da tela (lib/sequencia.ts, progressoDaRolagem). */
  inicio?: number;
  fim?: number;
  /** "rolagem": o elemento cujo percurso conta, o pai (a seção) ou a própria peça. */
  alvo?: "pai" | "proprio";
  /** De 0 (direto) a 1: quanto do caminho até o quadro novo se anda a cada quadro de tela. */
  suavizar?: number;
  /** "arrastar": dá a volta (o giro de 360°). */
  laco?: boolean;
  /** "arrastar": o nome do controle ("Girar o casaco"). */
  rotulo?: string;
  /** "arrastar": o texto do valor para o leitor de tela, com {n} e {total} ("Vista {n} de {total}"); texto, e não função,
   *  porque a página do servidor passa as props à ilha. */
  modeloDoValor?: string;
  /** O ponto de foco do recorte, de 0 a 1 em x e em y. */
  foco?: [number, number];
  posicao?: Posicao;
  className?: string;
}) {
  const involucro = useRef<HTMLDivElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const [pronta, setPronta] = useState(false);
  const [reduzido, setReduzido] = useState(false);
  const [ativa, setAtiva] = useState(false); // a carga começou (e não é saveData)
  const [indice, setIndice] = useState(0); // o do controle "arrastar" (aria-valuenow)
  const estado = useRef({ fonte: null as Fonte | null, imagens: [] as (HTMLImageElement | null)[], carregados: [] as boolean[], desejado: 0, atual: 0, desenhado: -1, quadro: 0 });
  const decorativo = modo !== "arrastar";

  // A preferência de movimento: nos modos decorativos, o reduzido fica no pôster.
  useEffect(() => aoMudarOMovimento(setReduzido), []);

  // A carga, pelos quatro casos (o "arrastar" só na intenção); a fonte da mesa ou a do celular.
  useEffect(() => {
    const el = involucro.current;
    if (!el || (decorativo && reduzido)) return;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const gatilho = quandoCarregar({ posicao: posicao ?? posicaoDaCena(el.getBoundingClientRect().top + scrollY, innerHeight), gesto: modo === "arrastar", saveData });
    if (gatilho === "nunca") return;
    let vivo = true;
    const buscar = () => {
      if (!vivo) return;
      const fonte: Fonte = celular && matchMedia(CELULAR).matches ? { formato, ...celular } : { pasta, quadros, largura, altura, formato };
      const s = estado.current;
      s.fonte = fonte;
      s.imagens = Array(fonte.quadros).fill(null);
      s.carregados = Array(fonte.quadros).fill(false);
      s.desenhado = -1;
      setAtiva(true);
      const fila = ordemDeCarga(fonte.quadros);
      const trabalhar = async () => {
        while (vivo && fila.length) {
          const i = fila.shift()!;
          const img = new Image();
          img.decoding = "async";
          img.src = caminhoDoQuadro(fonte.pasta, i, fonte.formato ?? "avif");
          try {
            await img.decode();
          } catch {
            continue; // o quadro que falhou fica de fora; o mais perto o cobre
          }
          if (!vivo) return;
          s.imagens[i] = img;
          s.carregados[i] = true;
          pedirDesenho();
        }
      };
      for (let k = 0; k < EM_PARALELO; k++) void trabalhar();
    };
    if (gatilho === "ocioso") {
      const ocioso = () => ("requestIdleCallback" in window ? requestIdleCallback(buscar, { timeout: 3000 }) : setTimeout(buscar, 200));
      if (document.readyState === "complete") ocioso();
      else addEventListener("load", ocioso, { once: true });
      return () => void ((vivo = false), removeEventListener("load", ocioso));
    }
    if (gatilho === "perto") {
      const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && (io.disconnect(), buscar()), { rootMargin: MARGEM_DE_APROXIMACAO });
      io.observe(el);
      return () => ((vivo = false), io.disconnect());
    }
    const intencao = () => {
      for (const sinal of SINAIS_DE_INTENCAO) el.removeEventListener(sinal, intencao);
      buscar();
    };
    for (const sinal of SINAIS_DE_INTENCAO) el.addEventListener(sinal, intencao, { passive: true });
    return () => {
      vivo = false;
      for (const sinal of SINAIS_DE_INTENCAO) el.removeEventListener(sinal, intencao);
    };
    // pedirDesenho é estável (lê só refs)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modo, pasta, quadros, largura, altura, formato, celular, posicao, reduzido, decorativo]);

  // O desenho: só quando o quadro muda, num requestAnimationFrame; com suavização, anda até o desejado.
  const quadroDeTela = useRef(0);
  const passo = suavizar ?? (modo === "ponteiro" ? 0.18 : 0);
  function pedirDesenho() {
    if (!quadroDeTela.current) quadroDeTela.current = requestAnimationFrame(desenhar);
  }
  function desenhar() {
    quadroDeTela.current = 0;
    const s = estado.current;
    const c = tela.current;
    if (!c || !s.fonte) return;
    const p = passo > 0 && !(reduzido && !decorativo) ? Math.min(1, passo) : 1;
    s.atual += (s.desejado - s.atual) * p;
    if (Math.abs(s.desejado - s.atual) < 0.5) s.atual = s.desejado;
    const i = quadroMaisProximo(s.atual, s.carregados);
    if (i >= 0 && i !== s.desenhado) {
      const img = s.imagens[i]!;
      const ctx = c.getContext("2d");
      if (ctx) {
        const r = recorteCobrir(img.naturalWidth, img.naturalHeight, c.width, c.height, foco[0], foco[1]);
        ctx.drawImage(img, r.sx, r.sy, r.sw, r.sh, 0, 0, c.width, c.height);
        s.desenhado = i;
        involucro.current?.setAttribute("data-quadro", String(i));
        if (!pronta) setPronta(true);
      }
    }
    if (s.atual !== s.desejado) pedirDesenho();
  }

  // O tamanho do canvas: o do invólucro × a densidade até 2×, nunca acima do quadro.
  useEffect(() => {
    const el = involucro.current;
    const c = tela.current;
    if (!el || !c || !ativa) return;
    const ro = new ResizeObserver(([e]) => {
      const f = estado.current.fonte;
      const dpr = Math.min(2, devicePixelRatio || 1);
      const { width, height } = e.contentRect;
      const teto = f ? Math.min(1, Math.max(f.largura / (width * dpr), f.altura / (height * dpr))) : 1;
      c.width = Math.max(1, Math.round(width * dpr * teto));
      c.height = Math.max(1, Math.round(height * dpr * teto));
      estado.current.desenhado = -1;
      pedirDesenho();
    });
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ativa]);

  // O que move o quadro: a rolagem do alvo, ou o ponteiro; parado fora da tela.
  useEffect(() => {
    const el = involucro.current;
    if (!el || !ativa || !decorativo || reduzido) return;
    const s = estado.current;
    const total = () => s.fonte?.quadros ?? quadros;
    let aVista = false;
    const io = new IntersectionObserver(([e]) => ((aVista = e.isIntersecting), aVista && mover()), { rootMargin: "50% 0px" });
    io.observe(el);
    const medirRolagem = () => {
      const a = alvo === "pai" ? (el.parentElement ?? el) : el;
      const r = a.getBoundingClientRect();
      return quadroDoProgresso(progressoDaRolagem({ topo: r.top, altura: r.height, alturaDaTela: innerHeight, inicio, fim }), total());
    };
    let ultimoX = innerWidth / 2;
    const mover = () => {
      if (!aVista && modo === "rolagem") return;
      s.desejado = modo === "rolagem" ? medirRolagem() : quadroDoPonteiro(ultimoX, innerWidth, total());
      pedirDesenho();
    };
    const fino = matchMedia("(pointer: fine)").matches;
    const aoPonteiro = (e: globalThis.PointerEvent) => ((ultimoX = e.clientX), aVista && mover());
    if (modo === "rolagem") {
      addEventListener("scroll", mover, { passive: true });
      addEventListener("resize", mover, { passive: true });
    } else if (fino) addEventListener("pointermove", aoPonteiro, { passive: true });
    mover();
    if (modo === "rolagem") s.atual = s.desejado; // a página que abre no meio: sem a corrida desde o primeiro quadro
    return () => {
      io.disconnect();
      removeEventListener("scroll", mover);
      removeEventListener("resize", mover);
      removeEventListener("pointermove", aoPonteiro);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ativa, modo, alvo, inicio, fim, reduzido, decorativo, quadros]);

  // "arrastar": o arraste e o teclado.
  const arraste = useRef<{ x: number; de: number } | null>(null);
  const irPara = (i: number) => {
    const s = estado.current;
    s.desejado = i;
    setIndice(i);
    pedirDesenho();
  };
  const total = () => estado.current.fonte?.quadros ?? quadros;
  const pxPorQuadro = () => (involucro.current?.clientWidth ?? 600) / total();
  const aoDescer = (e: PointerEvent<HTMLDivElement>) => {
    arraste.current = { x: e.clientX, de: estado.current.desejado };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const aoMover = (e: PointerEvent<HTMLDivElement>) => {
    if (!arraste.current) return;
    irPara(quadroDoArraste(arraste.current.de, arraste.current.x - e.clientX, pxPorQuadro(), total(), laco));
  };
  const aoSubir = () => void (arraste.current = null);
  const aoTeclar = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = total();
    const atual = estado.current.desejado;
    const salto = Math.max(1, Math.round(n / 10));
    const mapa: Record<string, number> = {
      ArrowRight: atual + 1,
      ArrowUp: atual + 1,
      ArrowLeft: atual - 1,
      ArrowDown: atual - 1,
      PageUp: atual + salto,
      PageDown: atual - salto,
      Home: 0,
      End: n - 1,
    };
    if (!(e.key in mapa)) return;
    e.preventDefault();
    const alvoI = mapa[e.key];
    irPara(laco && e.key !== "Home" && e.key !== "End" ? ((alvoI % n) + n) % n : Math.min(n - 1, Math.max(0, alvoI)));
  };

  const controle =
    modo === "arrastar"
      ? {
          role: "slider",
          tabIndex: 0,
          "aria-label": rotulo,
          "aria-valuemin": 1,
          "aria-valuemax": total(),
          "aria-valuenow": indice + 1,
          "aria-valuetext": (modeloDoValor ?? "{n} de {total}").replace("{n}", String(indice + 1)).replace("{total}", String(total())),
          onPointerDown: aoDescer,
          onPointerMove: aoMover,
          onPointerUp: aoSubir,
          onPointerCancel: aoSubir,
          onKeyDown: aoTeclar,
          // o arrastar nativo da imagem do pôster cancela o gesto (pointercancel) depois de poucos px
          onDragStart: (e: { preventDefault: () => void }) => e.preventDefault(),
        }
      : {};
  const estilo = modo === "arrastar" ? { position: "relative" as const, touchAction: "pan-y" as const, cursor: "grab", userSelect: "none" as const, WebkitUserSelect: "none" as const } : { position: "relative" as const };

  const mostrarTela = ativa && !(decorativo && reduzido);
  return (
    <div ref={involucro} data-sequencia="" data-sequencia-pronta={pronta ? "" : undefined} className={className} style={estilo} {...controle}>
      {reserva}
      {mostrarTela ? (
        <canvas
          ref={tela}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: pronta ? 1 : 0, pointerEvents: "none" }}
        />
      ) : null}
    </div>
  );
}
