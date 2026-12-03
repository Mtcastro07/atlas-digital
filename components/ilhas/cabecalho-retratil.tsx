"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Abaixo desta rolagem, o cabeçalho nunca se recolhe. */
const TOPO = 280;
/** Deslocamento mínimo, em px, para contar como mudança de direção. */
const FOLGA = 6;
/** Pontos da linha média da barra onde se lê o que passa por trás: um a cada ~8% da largura. */
const PONTOS = Array.from({ length: 13 }, (_, i) => 0.04 + (i * 0.92) / 12);

type Fundo = "escuro" | "claro" | "branco" | "misto";

/** Os tons do Atlas (components/estrutura.tsx, Tom). */
const TONS = ["escuro", "claro", "branco"];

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
 * O que passa por trás da barra, lido nos elementos sob 13 pontos da sua linha média, `y` (a da barra no lugar em que o
 * cabeçalho fica preso). Um tom só: ele; o claro com o branco: "claro"; o escuro com um claro: "misto", que segue o
 * escuro. Só se lê quando um [data-tom] cruza a linha (`observarFundo`) e quando a rolagem para, e não a cada intervalo dela.
 */
function fundoSob(cabecalho: HTMLElement, barra: HTMLElement, y: number): Fundo {
  const caixa = barra.getBoundingClientRect();
  // Sob o ponto, de cima para baixo, o primeiro com tom: a camada solta (fora de toda seção) não decide, e o que está por
  // cima do tom (a barra fixa de uma tabela, por exemplo) decide por ele. Sem nenhum, o fundo da página, que é o tom
  // escuro (o :root de app/globals.css; no início, a capa começa abaixo do cabeçalho).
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
 * A linha média da barra, em px da janela, onde o cabeçalho fica preso (top-0): vem da barra dentro do cabeçalho, e não da
 * caixa na tela, porque com o cabeçalho recolhido (deslocado para cima) a linha continua onde a barra estará ao voltar.
 */
function linhaDaBarra(cabecalho: HTMLElement, barra: HTMLElement) {
  return Math.round(barra.getBoundingClientRect().top - cabecalho.getBoundingClientRect().top + barra.offsetHeight / 2);
}

/**
 * Avisa quando um [data-tom] entra na faixa de 2 px da linha média da barra ou sai dela (um IntersectionObserver com a
 * raiz recortada pelo rootMargin): é só então que o tom sob a barra pode ter mudado, e `aoMudar` lê (`fundoSob`). Antes,
 * a leitura corria a cada ~80 ms de rolagem. Chama também uma vez na observação inicial. Devolve quem desliga.
 * `y` é a linha média da barra (`linhaDaBarra`).
 */
function observarFundo(cabecalho: HTMLElement, y: number, aoMudar: () => void) {
  const observador = new IntersectionObserver(aoMudar, { rootMargin: `${1 - y}px 0px ${1 + y - innerHeight}px 0px` });
  for (const alvo of document.querySelectorAll("[data-tom]")) if (!cabecalho.contains(alvo)) observador.observe(alvo);
  return () => observador.disconnect();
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
 * contraste em qualquer ponto; o tom troca por opacidade (app/vidro.css). O tom vem do
 * data-tom do que está sob a barra (escuro, claro, branco ou misto), lido quando um tom cruza a
 * linha média dela (um IntersectionObserver, `observarFundo`, desde 01.12.2026; até então, a
 * leitura corria a cada ~80 ms de rolagem); não grava nada. A rolagem só decide o recolher.
 * Fica no layout: a cada troca de página, a observação recomeça.
 */
export function CabecalhoRetratil({ children }: { children: React.ReactNode }) {
  const [recolhido, setRecolhido] = useState(false);
  const cabecalho = useRef<HTMLElement>(null);
  const caminho = usePathname();

  useEffect(() => {
    // A cada troca de página, o cabeçalho volta à vista (a decisão 95, 03.12.2026): o estado ficava o da página anterior, e
    // a nova, que abre no alto, não move a rolagem o bastante para o refazer. No celular, depois de um vínculo do rodapé, a
    // página nova abria sem a barra (e sem o Menu) até a pessoa rolar.
    setRecolhido(false);
    const elemento = cabecalho.current;
    const barra = elemento?.querySelector<HTMLElement>(".vd-barra");
    let anterior = 0; // lido na primeira leitura (abaixo), fora do commit da página nova
    let quadro = 0;
    let pendente = 0;
    let depois = 0;
    let lerNoRepouso: (() => void) | undefined;
    let desligar: (() => void) | undefined;
    let desligarCapa: (() => void) | undefined;

    // Uma ação principal só (a parte AB; decisões.md, item 25): com as ações da capa à vista, a do cabeçalho fica em
    // contorno (app/globals.css); fora delas, volta ao bronze cheio. As ações da capa, no mesmo observador de antes: à
    // vista, ou fora (e fora também onde a página não as tem).
    const observarCapa = () => {
      if (!elemento) return () => undefined;
      const acoes = document.querySelector("[data-ancora='capa-acoes']");
      elemento.toggleAttribute("data-fora-da-capa", true);
      if (!acoes) return () => undefined;
      const observador = new IntersectionObserver((entradas) => {
        for (const entrada of entradas) elemento.toggleAttribute("data-fora-da-capa", !entrada.isIntersecting);
      });
      observador.observe(acoes);
      return () => observador.disconnect();
    };
    const ligar = () => {
      if (!elemento || !barra) return;
      desligar?.();
      const ler = (y: number) => {
        const fundo = fundoSob(elemento, barra, y);
        if (elemento.dataset.fundo !== fundo) elemento.dataset.fundo = fundo;
      };
      // Durante a rolagem, quem manda é o aviso do observador (um tom entrou na faixa ou saiu dela). Um tom que só cobre
      // mais ou menos a faixa, sem entrar nem sair (a borda de um cartão que já a tocava), não avisa: por isso a rolagem
      // também agenda uma leitura 150 ms depois do último movimento (`lerNoRepouso`), e a posição de repouso é a que vale
      // (a leitura antiga também lia sempre a última posição, e a rolagem suave ainda anda alguns pixels depois do aviso).
      const y = linhaDaBarra(elemento, barra);
      lerNoRepouso = () => {
        window.clearTimeout(depois);
        depois = window.setTimeout(() => ler(y), 150);
      };
      desligar = observarFundo(elemento, y, () => {
        ler(y);
        lerNoRepouso?.();
      });
    };

    const aoRolar = () => {
      if (quadro) return;
      quadro = requestAnimationFrame(() => {
        quadro = 0;
        lerNoRepouso?.();
        const y = window.scrollY;
        const delta = y - anterior;
        if (Math.abs(delta) < FOLGA) return;
        anterior = y;
        setRecolhido(delta > 0 && y > TOPO);
      });
    };
    // A faixa lida depende da altura da janela (o rootMargin): refeita quando ela muda.
    const aoRedimensionar = () => {
      window.clearTimeout(pendente);
      pendente = window.setTimeout(ligar, 120);
      aoRolar();
    };

    // Numa tarefa depois do commit (a parte BE): ler a posição da barra força o leiaute da página nova, e dentro do
    // commit somava de 50 a 90 ms a 4× à mesma tarefa da troca de página. A transição de página não pede cuidado aqui: o
    // observador lê a árvore do documento, e não o que está pintado (a camada da transição enganava a leitura por pontos).
    pendente = window.setTimeout(() => {
      anterior = window.scrollY;
      desligarCapa = observarCapa();
      ligar();
    });
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("resize", aoRedimensionar, { passive: true });
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", aoRedimensionar);
      cancelAnimationFrame(quadro);
      window.clearTimeout(pendente);
      window.clearTimeout(depois);
      desligar?.();
      desligarCapa?.();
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
