"use client";

import { useEffect } from "react";

import { EVENTO_DO_MOVIMENTO, menosMovimento } from "@/lib/menos-movimento";

// O meridiano do celular (N7.2, a parte K; as telas m02 e m03-a de direcao/telas-celular/): abaixo de 1024 px, em cada
// cena com [data-meridiano-cena], a parada ([data-meridiano-parada]) que a linha de leitura (55% da tela) já passou ganha
// data-chegou (o CSS troca a tinta por opacidade). Desde a parte U (24.11.2026; decisoes.md, item 15), o ponto e o trecho
// andado não são mais escritos aqui: são os do trilho ([data-trilho], secoes/passos.tsx), uma linha só, de logo abaixo
// do globo da capa ao pé de O trabalho, presos por sticky na mesma linha de leitura; daqui só vêm o alto e a altura dele,
// medidos no DOM (no começo e quando o leiaute muda), e a fase da escala gráfica de cada cena (a parte Y). Parado (a pausa,
// o movimento reduzido), as paradas seguem marcadas até a posição, sem transição (o CSS a tira); na mesa,
// nada (o motor da mesa é outro: ilhas/carta-viva.tsx). Também o pouso único ([data-pouso], o ponto do Fim, a tela m07):
// à espera ("espera") até a peça chegar à metade dela na tela, e então "feito", uma vez; parado ou na mesa, "feito" de
// saída. Não recebe texto: só desenha.

const LEITURA = 0.55; // a linha de leitura, a 55% da tela (a mesma do sticky do trilho)
const FOLGA_DO_GLOBO = 8; // o trilho começa 8 px abaixo do globo (o mesmo do .palco::after de capa.module.css)
const PASSO = 66; // o período da escala gráfica (app/globals.css, --escala-imagens: 33 px cheios e 33 vazados)

type Cena = { el: HTMLElement; paradas: HTMLElement[]; topo: number; ys: number[]; chegou: number };

export function Meridiano() {
  useEffect(() => {
    const html = document.documentElement;
    const celular = window.matchMedia("(width < 64rem)");
    const reduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cenas: Cena[] = [...document.querySelectorAll<HTMLElement>("[data-meridiano-cena]")].map((el) => ({
      el,
      paradas: [...el.querySelectorAll<HTMLElement>("[data-meridiano-parada]")],
      topo: 0,
      ys: [],
      chegou: -1,
    }));
    const trilho = document.querySelector<HTMLElement>("[data-trilho]");
    const globo = document.querySelector<HTMLElement>("[data-ancora='esfera']");
    let pedido = 0;
    const parado = () => menosMovimento() || html.classList.contains("ambiente-pausado");

    const medir = () => {
      for (const c of cenas) {
        const r = c.el.getBoundingClientRect();
        c.topo = r.top + window.scrollY;
        c.ys = c.paradas.map((p) => {
          const q = p.getBoundingClientRect();
          return q.top + q.height / 2 - r.top;
        });
      }
      // o trilho: do pé do globo ao pé da cena dele (a de O trabalho), na coordenada da cena
      const cena = trilho?.offsetParent;
      if (trilho && globo && cena) {
        const c = cena.getBoundingClientRect();
        // com a viagem do globo ao balcão (secoes/viagem.tsx, a parte AS) entre a capa e os Destaques, o trilho começa no pé
        // dela: não passa sobre a viagem nem sobre o balcão parado
        const viagem = document.querySelector("[data-carta-cena='viagem']");
        const topo = (viagem ? viagem.getBoundingClientRect().bottom : globo.getBoundingClientRect().bottom + FOLGA_DO_GLOBO) - c.top;
        trilho.style.top = `${topo.toFixed(1)}px`;
        trilho.style.height = `${Math.max(0, c.height - topo).toFixed(1)}px`;
        // a fase da escala gráfica (a parte Y): cada cena começa o desenho onde o trilho o deixou
        const inicio = c.top + window.scrollY + topo;
        for (const k of cenas) k.el.style.setProperty("--fase", `${((((k.topo - inicio) % PASSO) + PASSO) % PASSO).toFixed(1)}px`);
      }
    };

    const marcar = (c: Cena, k: number) => {
      if (k === c.chegou) return;
      c.chegou = k;
      c.paradas.forEach((p, i) => p.toggleAttribute("data-chegou", i <= k));
    };

    const quadro = () => {
      pedido = 0;
      if (!celular.matches) return;
      for (const c of cenas) {
        if (!c.ys.length) continue;
        const leitura = window.scrollY + window.innerHeight * LEITURA - c.topo;
        let k = 0;
        for (let i = 1; i < c.ys.length; i++) if (leitura >= c.ys[i] - 1) k = i;
        marcar(c, k);
      }
    };
    const pedir = () => {
      if (!pedido) pedido = requestAnimationFrame(quadro);
    };
    const aoRolar = () => {
      if (celular.matches) pedir();
    };

    const limpar = () => {
      for (const c of cenas) {
        c.paradas.forEach((p) => p.removeAttribute("data-chegou"));
        c.chegou = -1;
      }
    };
    const aplicar = () => {
      if (!celular.matches) {
        limpar();
        armar();
        return;
      }
      medir();
      pedir();
    };

    const pousos = [...document.querySelectorAll<HTMLElement>("[data-pouso]")];
    const io = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-pouso", "feito");
          io.unobserve(e.target);
        }
      },
      { threshold: 0.5 }
    );
    const armar = () => {
      for (const p of pousos) {
        if (p.dataset.pouso === "feito") continue;
        if (!celular.matches || parado()) {
          p.dataset.pouso = "feito";
          io.unobserve(p);
        } else if (p.dataset.pouso !== "espera") {
          p.dataset.pouso = "espera";
          io.observe(p);
        }
      }
    };
    const aoMudarModo = () => {
      armar();
      pedir();
    };
    armar();

    const ro = new ResizeObserver(aplicar);
    for (const c of cenas) ro.observe(c.el);
    const main = document.getElementById("conteudo"); // o que muda acima das cenas (a capa, as imagens) muda o topo delas
    if (main) ro.observe(main);
    const observador = new MutationObserver(aoMudarModo);
    observador.observe(html, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener(EVENTO_DO_MOVIMENTO, aoMudarModo);
    reduzido.addEventListener("change", aoMudarModo);
    celular.addEventListener("change", aplicar);
    document.fonts?.ready.then(aplicar);
    aplicar();

    return () => {
      cancelAnimationFrame(pedido);
      ro.disconnect();
      observador.disconnect();
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener(EVENTO_DO_MOVIMENTO, aoMudarModo);
      reduzido.removeEventListener("change", aoMudarModo);
      io.disconnect();
      celular.removeEventListener("change", aplicar);
      limpar();
    };
  }, []);

  return null;
}
