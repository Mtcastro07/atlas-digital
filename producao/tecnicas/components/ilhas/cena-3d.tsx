"use client";
// tecnicas/components/ilhas/cena-3d.tsx — a ilha da cena 3D (producao/esteira/09-movimento.md, seções 7 e 15.5;
// producao/tecnicas/README.md). Desde 10.11.2026. Pede o three, o @react-three/fiber e o @react-three/drei, da lista aprovada
// (13-tecnologia-e-estrutura.md, seção 10.0), instalados no site; a base não os tem.
//
// O que faz:
// - mostra a `reserva` (o pôster assado da cena, do servidor: ferramentas/assar-poster.mjs) no lugar e no tamanho da cena,
//   e é ela que dá o tamanho (CLS 0); o canvas entra por cima, absoluto, e só aparece pronto;
// - carrega a tela (cena-3d-tela.tsx) e a cena do site (`carregar`) pelos quatro casos de lib/carga.ts: no ocioso (a
//   primeira tela e a seguinte, em fila), pela aproximação (as demais) ou no primeiro sinal de intenção (`gesto`); com a
//   economia de dados, nunca;
// - para o laço fora da tela (data-fora) e na pausa (ambiente-pausado na <html>), pela ilha de pausa da base; com
//   movimento reduzido (do sistema ou do "Reduzir movimento"), uma renderização só, na pose final (`reduzido` na cena);
// - na perda de contexto (webglcontextlost), volta à reserva;
// - põe data-cena-pronta no invólucro depois de dois quadros com as fontes carregadas: o sinal que o assar-poster espera.
//
// Como se usa (a função `carregar` não atravessa do servidor para o cliente: o site faz uma ilha fina por cena):
//   // components/ilhas/cena-capa.tsx
//   "use client";
//   import { Cena3D } from "@/components/ilhas/cena-3d";
//   export function CenaCapa({ reserva }: { reserva: React.ReactNode }) {
//     return <Cena3D nome="capa" reserva={reserva} carregar={() => import("@/components/cenas/capa")} />;
//   }
//   // app/page.tsx (servidor): <CenaCapa reserva={<picture>…o pôster assado…</picture>} />
// A cena do site (components/cenas/capa.tsx) exporta por padrão um componente ({ reduzido }) => <>…malhas…</>, que roda
// dentro do <Canvas>; os ativos vêm do domínio (useGLTF(caminho, "/draco/")), com o bloco da política de
// 13-tecnologia-e-estrutura.md, seção 5.4.
import { useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { aoMudarOMovimento } from "@/components/ilhas/controle-do-movimento";
import { MARGEM_DE_APROXIMACAO, SINAIS_DE_INTENCAO, posicaoDaCena, quandoCarregar, type Posicao } from "@/lib/carga";
import type { PropsDaTela } from "./cena-3d-tela";

export type CenaDoSite = ComponentType<{ reduzido: boolean }>;

// A fila do ocioso: a cena seguinte só começa depois da primeira.
let fila: Promise<unknown> = Promise.resolve();
const depoisDoLoad = () => new Promise<void>((r) => (document.readyState === "complete" ? r() : addEventListener("load", () => r(), { once: true })));
const noOcioso = () => new Promise<void>((r) => ("requestIdleCallback" in window ? requestIdleCallback(() => r(), { timeout: 3000 }) : setTimeout(r, 200)));

export function Cena3D({
  nome,
  reserva,
  carregar,
  posicao,
  gesto = false,
  rotulo,
  className,
}: {
  /** O nome da cena (o mesmo do pôster: public/cenas/<nome>-<largura>.avif). */
  nome: string;
  /** O pôster ou a reserva desenhada, do servidor: dá o tamanho e fica sem script, na carga e na perda de contexto. */
  reserva: ReactNode;
  /** O import() da cena do site. */
  carregar: () => Promise<{ default: CenaDoSite }>;
  /** A posição na página; sem ela, medida pelo topo do invólucro na carga. */
  posicao?: Posicao;
  /** A peça que só abre por gesto (a cena dentro de um diálogo, o configurador). */
  gesto?: boolean;
  /** Só quando a cena informa: o nome do canvas (role="img"); o equivalente em HTML fica na página. Sem ele, aria-hidden. */
  rotulo?: string;
  className?: string;
}) {
  const involucro = useRef<HTMLDivElement>(null);
  // A função de carga numa referência: a ilha fina do site a recria a cada renderização, e a carga só corre uma vez.
  const carga = useRef(carregar);
  useEffect(() => void (carga.current = carregar));
  const [motor, setMotor] = useState<{ Tela: ComponentType<PropsDaTela>; Cena: CenaDoSite } | null>(null);
  const [perdeu, setPerdeu] = useState(false);
  const [pronta, setPronta] = useState(false);
  const [parada, setParada] = useState(false);
  const [reduzido, setReduzido] = useState(false);

  // A carga, pelos quatro casos.
  useEffect(() => {
    const el = involucro.current;
    if (!el) return;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const gatilho = quandoCarregar({ posicao: posicao ?? posicaoDaCena(el.getBoundingClientRect().top + scrollY, innerHeight), gesto, saveData });
    if (gatilho === "nunca") return;
    let vivo = true;
    const buscar = () =>
      Promise.all([import("./cena-3d-tela"), carga.current()]).then(([tela, cena]) => vivo && setMotor({ Tela: tela.default, Cena: cena.default }));
    if (gatilho === "ocioso") {
      fila = fila.then(depoisDoLoad).then(noOcioso).then(buscar).catch(() => undefined);
      return () => void (vivo = false);
    }
    if (gatilho === "perto") {
      const io = new IntersectionObserver((e) => e.some((x) => x.isIntersecting) && (io.disconnect(), buscar()), { rootMargin: MARGEM_DE_APROXIMACAO });
      io.observe(el);
      return () => ((vivo = false), io.disconnect());
    }
    const intencao = () => {
      for (const s of SINAIS_DE_INTENCAO) el.removeEventListener(s, intencao);
      buscar();
    };
    for (const s of SINAIS_DE_INTENCAO) el.addEventListener(s, intencao, { passive: true });
    return () => {
      vivo = false;
      for (const s of SINAIS_DE_INTENCAO) el.removeEventListener(s, intencao);
    };
  }, [posicao, gesto]);

  // O laço: parado fora da tela e na pausa; o reduzido, pela preferência do sistema ou do controle.
  useEffect(() => {
    const el = involucro.current;
    if (!el) return;
    const html = document.documentElement;
    let fora = false;
    const atualizar = () => setParada(fora || html.classList.contains("ambiente-pausado"));
    const io = new IntersectionObserver(([e]) => ((fora = !e.isIntersecting), atualizar()));
    io.observe(el);
    const mo = new MutationObserver(atualizar);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    const parar = aoMudarOMovimento(setReduzido);
    return () => (io.disconnect(), mo.disconnect(), parar());
  }, []);

  // O sinal para o assar-poster: dois quadros depois de a tela ficar pronta, com as fontes carregadas.
  useEffect(() => {
    if (!pronta) return;
    let vivo = true;
    document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(() => vivo && involucro.current?.setAttribute("data-cena-pronta", ""))));
    return () => void (vivo = false);
  }, [pronta]);

  const { Tela, Cena } = motor ?? {};
  return (
    <div ref={involucro} data-cena={nome} data-ambiente="" className={`relative ${className ?? ""}`}>
      {reserva}
      {Tela && Cena && !perdeu && (
        <div
          className="absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none"
          style={{ opacity: pronta ? 1 : 0 }}
          {...(rotulo ? { role: "img", "aria-label": rotulo } : { "aria-hidden": true })}
        >
          <Tela
            Cena={Cena}
            frameloop={parada ? "never" : reduzido ? "demand" : "always"}
            reduzido={reduzido}
            aoFicarPronta={() => setPronta(true)}
            aoPerderContexto={() => (setPronta(false), setPerdeu(true), involucro.current?.removeAttribute("data-cena-pronta"))}
          />
        </div>
      )}
    </div>
  );
}
