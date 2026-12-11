"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { raizDe, pausado, reduzido } from "./ambiente";
import { paraWaapi, type Cena } from "./cena";
import { trocaDePagina, type Faixa } from "./cenas/troca";
import { estadoDaTroca } from "./estado-da-troca";

// A navegação do cabeçalho da Nutrição Icaraí, com a troca de página aprovada (cenas/troca.ts; D9, item 9; D12): o fio de
// 1 px embaixo do item corrente corre até o item novo (200 ms), a página de antes sai (0–80 ms) e só depois a nova entra
// (80–200 ms, no template: entrada-da-pagina.tsx). Pela tecla (o clique sem ponteiro), com movimento reduzido ou com a
// pausa, a troca é seca: o Link do Next segue sozinho. Sem script, vínculos comuns, com o aria-current do servidor.
// (N6, 10.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real.)
// N8 (D18, item 6): o fundo da troca, no tom da primeira cena da página nova (o data-para diz qual; nutricao.css), acende
// com a saída e fica até a troca terminar, quando a página nova já desenha o mesmo tom. E o roteador parte um quadro antes
// do fim da saída (antes, depois dela): a página nova monta no quadro em que a de antes se apaga, e não um depois, só com o
// fundo (o quadro vazio). A de antes sai da árvore quando a nova entra: os dois títulos nunca juntos.
// D22, item 3: um espaço entre os vínculos, para o texto sem o CSS (o robô) não colar "A consultaValores"; na fila (flex),
// o espaço sozinho entre dois itens não se desenha.

type Item = { id: string; caminho: string; rotulo: string };

const semBarra = (c: string) => (c.length > 1 && c.endsWith("/") ? c.slice(0, -1) : c);
const so = (cena: Cena, alvo: string): Cena => ({ ...cena, batidas: cena.batidas.filter((b) => b.alvo === alvo) });
const QUADRO = 1000 / 60;

export function NavegacaoDaNutricao({ itens, rotulo }: { itens: readonly Item[]; rotulo: string }) {
  const caminho = semBarra(usePathname());
  const router = useRouter();
  const nav = useRef<HTMLElement>(null);
  const fio = useRef<HTMLSpanElement>(null);
  const [trocando, setTrocando] = useState(false);
  const troca = useRef<{ destino: string; fio?: Animation; fundo?: Animation; chegou: boolean; reserva?: number } | null>(null);
  const caminhoAgora = useRef(caminho);

  const encerrar = () => {
    const t = troca.current;
    if (!t) return;
    window.clearTimeout(t.reserva);
    t.fio?.cancel();
    t.fundo?.cancel();
    document.querySelector(".fundo-da-troca")?.removeAttribute("data-para");
    troca.current = null;
    setTrocando(false);
  };

  // A troca termina quando o fio chegou e a página nova já é a do endereço.
  useEffect(() => {
    caminhoAgora.current = caminho;
    const t = troca.current;
    if (t && t.chegou && t.destino === caminho) encerrar();
  }, [caminho]);

  useEffect(() => () => window.clearTimeout(troca.current?.reserva), []);

  function aoClicar(e: React.MouseEvent<HTMLAnchorElement>, item: Item) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (e.detail === 0 || reduzido() || pausado() || troca.current) return;
    const vinculos = Array.from(nav.current?.querySelectorAll("a") ?? []);
    const de = vinculos.find((a) => a.getAttribute("aria-current") === "page");
    const para = e.currentTarget;
    if (!de || de === para || !fio.current) return;
    e.preventDefault();

    const faixa = (a: HTMLElement): Faixa => ({ x: a.offsetLeft, largura: a.offsetWidth });
    const cena = trocaDePagina(faixa(de), faixa(para));
    const pagina = document.querySelector("[data-pagina-da-nutricao]");
    const fundo = document.querySelector<HTMLElement>(".fundo-da-troca");
    flushSync(() => setTrocando(true));
    fundo?.setAttribute("data-para", item.id);
    const [animacaoDoFio] = paraWaapi(so(cena, ".fio-da-navegacao"), raizDe({ ".fio-da-navegacao": fio.current }), { reduzido: false });
    const saida = paraWaapi(so(cena, ".pagina-antes"), raizDe({ ".pagina-antes": pagina }), { reduzido: false });
    const [animacaoDoFundo] = paraWaapi(so(cena, ".fundo-da-troca"), raizDe({ ".fundo-da-troca": fundo }), { reduzido: false });
    const t = { destino: item.caminho, fio: animacaoDoFio, fundo: animacaoDoFundo, chegou: false, reserva: 0 };
    troca.current = t;
    estadoDaTroca.pendente = true;
    estadoDaTroca.inicio = performance.now();
    // A reserva: se a página nova não chegar, a de antes volta e o fio some.
    t.reserva = window.setTimeout(() => {
      if (troca.current !== t) return;
      saida.forEach((a) => a.cancel());
      estadoDaTroca.pendente = false;
      encerrar();
    }, 3000);

    animacaoDoFio?.finished.then(
      () => {
        t.chegou = true;
        if (troca.current === t && caminhoAgora.current === t.destino) encerrar();
      },
      () => {},
    );
    const batidaDaSaida = cena.batidas.find((b) => b.alvo === ".pagina-antes");
    const fimDaSaida = batidaDaSaida ? batidaDaSaida.inicio + batidaDaSaida.duracao : 0;
    // Pelo relógio da própria saída (ela começa um quadro depois do clique): parte quando faltam um quadro e meio para o fim.
    const ir = () => {
      if (troca.current !== t) return;
      const [a] = saida;
      if (!a || a.playState === "finished" || Number(a.currentTime ?? 0) >= fimDaSaida - 1.5 * QUADRO) router.push(item.caminho);
      else requestAnimationFrame(ir);
    };
    requestAnimationFrame(ir);
  }

  return (
    <nav ref={nav} className={`navegacao t-corpo${trocando ? " trocando" : ""}`} aria-label={rotulo} data-ancora="cabecalho-navegacao">
      {itens.map((item, i) => (
        <Fragment key={item.id}>
          {i > 0 && " "}
          <Link href={item.caminho} aria-current={caminho === item.caminho ? "page" : undefined} onClick={(e) => aoClicar(e, item)}>
            {item.rotulo}
          </Link>
        </Fragment>
      ))}
      <span ref={fio} className="fio-da-navegacao" aria-hidden="true" />
    </nav>
  );
}
