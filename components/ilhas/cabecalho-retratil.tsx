"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Abaixo desta rolagem, o cabeçalho nunca se recolhe. */
const TOPO = 280;
/** Deslocamento mínimo, em px, para contar como mudança de direção. */
const FOLGA = 6;
/** Pontos da linha média da barra onde se lê o que passa por trás: um a cada ~8% da largura. */
const PONTOS = Array.from({ length: 13 }, (_, i) => 0.04 + (i * 0.92) / 12);
/** Intervalo mínimo entre duas leituras, em ms (a leitura vai a getComputedStyle). */
const INTERVALO = 80;

type Fundo = "escuro" | "claro" | "branco" | "misto";

/** Os tons do Atlas (components/estrutura.tsx, Tom). */
const TONS = ["escuro", "claro", "branco"];

/** A transição de página em curso, onde o navegador a expõe (o Chrome; os outros, ainda não). */
const transicaoAtiva = () => (document as Document & { activeViewTransition?: ViewTransition | null }).activeViewTransition;

/**
 * O tom do que está sob um ponto: o [data-tom] mais próximo que tenha um tom do Atlas. O valor que não é tom do Atlas (o
 * nome de um nicho, nos palcos: vitrine.tsx, planos.tsx) cai no [data-tom] de fora; sem nenhum, vale "claro" (o contrato
 * da construção, seção 4.13). Sem [data-tom] nenhum, null: é o fundo da própria página. Desde 19.11.2026; até então, a
 * luminância da cor de fundo, que o canvas da carta (as cenas transparentes do início) enganaria.
 */
function tomDe(elemento: Element | null | undefined): string | null {
  let nicho = false;
  for (let atual = elemento?.closest("[data-tom]") ?? null; atual; atual = atual.parentElement?.closest("[data-tom]") ?? null) {
    const tom = atual.getAttribute("data-tom");
    if (tom && TONS.includes(tom)) return tom;
    nicho = true;
  }
  return nicho ? "claro" : null;
}

/**
 * O que passa por trás da barra, lido nos elementos sob 13 pontos da sua linha média. Um tom só: ele; o claro com o
 * branco: "claro"; o escuro com um claro: "misto", que segue o escuro.
 */
function fundoSob(cabecalho: HTMLElement, barra: HTMLElement): Fundo {
  const caixa = barra.getBoundingClientRect();
  const y = caixa.top + caixa.height / 2;
  if (y < 0) return "escuro";
  // Sob o ponto, de cima para baixo, o primeiro com tom: a camada solta (fora de toda seção) não decide. Sem nenhum, o
  // fundo da página, que é o tom escuro (o :root de app/globals.css; no início, a capa começa abaixo do cabeçalho).
  const tons = new Set(
    PONTOS.map(
      (fracao) =>
        document
          .elementsFromPoint(caixa.left + caixa.width * fracao, y)
          .filter((el) => !cabecalho.contains(el))
          .map(tomDe)
          .find(Boolean) ?? "escuro",
    ),
  );
  if (tons.size === 1) return [...tons][0] as Fundo;
  return tons.has("escuro") ? "misto" : "claro";
}

/**
 * O cabeçalho, como no site de 28/08: no celular e no tablet (até 1023 px),
 * recolhe ao rolar para baixo e volta ao rolar para cima — e, ao voltar,
 * o globo do logotipo dá uma volta (ilhas/giro-do-globo.tsx). Da largura
 * de computador em diante, fica sempre à vista. Volta também quando algo
 * dentro dele recebe foco pelo teclado (:focus-visible). O conteúdo vem
 * desenhado do servidor (secoes/cabecalho.tsx). Sem script, fica fixo e
 * visível, em vidro escuro.
 * A barra de vidro líquido se adapta ao que passa por trás dela, como o
 * vidro da Apple (data-fundo, app/vidro.css): sobre o escuro, vidro escuro
 * e quase transparente, com texto creme; sobre o claro, vidro claro, com
 * texto navy; sobre os dois ao mesmo tempo, vidro navy denso, que mantém o
 * contraste em qualquer ponto; o tom troca por opacidade (app/vidro.css). Lido durante a
 * rolagem (no máximo a cada 80 ms, pelo data-tom do que está sob a barra:
 * escuro, claro, branco ou misto); não grava nada.
 * Fica no layout: a cada troca de página, a leitura recomeça.
 */
export function CabecalhoRetratil({ children }: { children: React.ReactNode }) {
  const [recolhido, setRecolhido] = useState(false);
  const cabecalho = useRef<HTMLElement>(null);
  const caminho = usePathname();

  useEffect(() => {
    const elemento = cabecalho.current;
    const barra = elemento?.querySelector<HTMLElement>(".vd-barra");
    let anterior = 0; // lido na primeira leitura (abaixo), fora do commit da página nova
    let quadro = 0;
    let lida = 0;
    let pendente = 0;

    const lerFundo = () => {
      if (!elemento || !barra) return;
      lida = performance.now();
      const fundo = fundoSob(elemento, barra);
      if (elemento.dataset.fundo !== fundo) elemento.dataset.fundo = fundo;
      // Uma ação principal só (a parte AB; decisões.md, item 25): com as ações da capa à vista, a do cabeçalho fica em
      // contorno (app/globals.css); fora delas, volta ao bronze cheio.
      const acoes = document.querySelector("[data-ancora='capa-acoes']")?.getBoundingClientRect();
      elemento.toggleAttribute("data-fora-da-capa", !acoes || acoes.bottom <= 0 || acoes.top >= innerHeight);
    };
    // No máximo uma leitura a cada INTERVALO ms; a última posição é sempre lida. Durante a transição de página, nenhuma
    // (a rolagem ao topo da página nova cai nela): o fim da transição lê (abaixo).
    const agendarLeitura = () => {
      if (transicaoAtiva()) return;
      const espera = INTERVALO - (performance.now() - lida);
      window.clearTimeout(pendente);
      if (espera <= 0) lerFundo();
      else pendente = window.setTimeout(lerFundo, espera);
    };

    const aoRolar = () => {
      if (quadro) return;
      quadro = requestAnimationFrame(() => {
        quadro = 0;
        agendarLeitura();
        const y = window.scrollY;
        const delta = y - anterior;
        if (Math.abs(delta) < FOLGA) return;
        anterior = y;
        setRecolhido(delta > 0 && y > TOPO);
      });
    };

    // Na troca de página, o que está sob a barra é a camada da transição, não a página (lia-se "escuro" sobre a página
    // clara, até a primeira rolagem; o crítico de fora, 14/10). Enquanto ela dura, vale o tom da abertura da página nova,
    // que fica sob o cabeçalho no topo; quando acaba, a leitura de verdade. Sem activeViewTransition, relê aos 900 ms.
    const transicao = transicaoAtiva();
    let viva = true;
    if (transicao && elemento) {
      anterior = window.scrollY;
      elemento.dataset.fundo = tomDe(document.querySelector("main [data-tom]")) ?? "escuro";
      transicao.finished.finally(() => viva && lerFundo());
    } else
      // numa tarefa depois do commit (a parte BE): a leitura força o leiaute da página nova, e dentro do commit somava
      // de 50 a 90 ms a 4× à mesma tarefa da troca de página
      pendente = window.setTimeout(() => {
        anterior = window.scrollY;
        lerFundo();
        if (!("activeViewTransition" in document)) pendente = window.setTimeout(lerFundo, 900);
      });
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRolar, { passive: true });
    return () => {
      viva = false;
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRolar);
      cancelAnimationFrame(quadro);
      window.clearTimeout(pendente);
    };
  }, [caminho]);

  return (
    // A faixa do <header> é transparente e não recebe o ponteiro: o que se
    // vê é a pílula de vidro dentro dela (secoes/cabecalho.tsx). Recolhido,
    // sobe a própria altura e mais 2 rem: a sombra da pílula desce até 30 px
    // abaixo da faixa e ficava no topo da tela (14/10). Com movimento reduzido, recolhe sem deslizar (14/10).
    <header
      ref={cabecalho}
      data-fundo="escuro"
      data-recolhido={recolhido || undefined}
      className="pointer-events-none sticky top-0 z-40 transition-transform duration-300 ease-atlas motion-reduce:transition-none max-lg:data-recolhido:[&:not(:has(:focus-visible))]:-translate-y-[calc(100%+2rem)]"
    >
      {children}
    </header>
  );
}
