"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import type { Refeicao } from "@/conteudo/demos/nutricao";

import { pausado, reduzido, token } from "./ambiente";
import { paraWaapi } from "./cena";
import { PASSO_DO_TAMBOR, tamborPassoNoCurso, tamborTrocaReduzida, tamborVoltaDaRefeicao, tamborVoltaNoCurso } from "./cenas/tambor";

// O tambor das trocas, o pico da cena 3 (cenas/tambor.ts; D7, D9 itens 4, 5 e 9): cada refeição é a linha escrita do plano
// e a janela com o desenho de cada opção, o do fio no meio. "Trocar" dá um passo (420 ms, a curva do tambor); pela tecla,
// seco; com movimento reduzido, a troca sem giro (a faixa de antes se dissolve sobre a nova em 150 ms). A volta única (D7,
// B): quando o tambor fica à vista pela primeira vez, com a rolagem parada (200 ms), as três janelas dão um passo cada, a
// 640 ms uma da outra, e param; uma vez por visita, nunca com movimento reduzido nem com a pausa, e a legenda não fala
// durante ela (só a troca da pessoa se anuncia). Sem script, o tambor fica no desenho do fio, sem o "Trocar" (nutricao.css).
// A lógica é a do protótipo da N5 (prototipos/momento-capa/), em React: cada desenho é um <img> com a chave da opção, e o
// passo, ao terminar, troca os lugares e solta a animação no mesmo quadro.
// (N6, 10.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real.)
// N7 (11.12.2026), o celular (identidade.md, "O premium no celular"; D16): as três refeições em linhas, cada uma com o seu
// fio (o .fio-da-refeicao, só do celular); o passo no curso da janela do celular (o token --tambor-curso: 156 px; na
// mesa, 240); a volta única POR REFEIÇÃO: abaixo de 64rem, cada janela dá o seu passo quando fica inteira à vista, com a
// rolagem parada 200 ms, e as que ficam juntas, a 640 ms uma da outra; uma vez por visita cada uma. Sem arrastar a janela.

type Props = {
  rotulo: string;
  refeicoes: readonly Refeicao[];
  /** As peças da linha escrita ("laranja, ou mamão, ou goiaba."), do conteúdo. */
  partes: { separador: string; fim: string };
  /** A pasta dos desenhos: <pasta>/especime-<opção>.svg. */
  pasta: string;
};

/** Uma vez por visita (o documento): a volta não se repete ao voltar ao início por dentro do site. No celular, por
 *  refeição (o id dela). */
let voltaFeita = false;
const voltasFeitas = new Set<string>();
const noCelular = () => !matchMedia("(min-width: 64rem)").matches;
/** O curso de um passo, do CSS (a janela do celular é menor que a da mesa). */
const cursoDe = (el: Element) => parseFloat(token(el, "--tambor-curso")) || PASSO_DO_TAMBOR;

const IconeTrocar = () => (
  <svg className="icone" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M7 16V4M4 7l3-3 3 3M13 4v12M10 13l3 3 3-3" />
  </svg>
);

export function TamborDasTrocas({ rotulo, refeicoes, partes, pasta }: Props) {
  const [indices, setIndices] = useState<number[]>(() => refeicoes.map(() => 0));
  const [antes, setAntes] = useState<(number | null)[]>(() => refeicoes.map(() => null));
  const [caladas, setCaladas] = useState<boolean[]>(() => refeicoes.map(() => false));
  const raiz = useRef<HTMLDivElement>(null);
  const atuais = useRef(indices);
  atuais.current = indices;
  const emCurso = useRef(new Map<number, Animation>());

  const fixar = (k: number, valor: number | null) => setAntes((v) => v.map((x, j) => (j === k ? valor : x)));
  const avancar = (k: number) => flushSync(() => setIndices((v) => v.map((x, j) => (j === k ? (x + 1) % refeicoes[k].opcoes.length : x))));
  const refeicaoEl = (k: number) => raiz.current?.querySelector<HTMLElement>(`[data-refeicao="${refeicoes[k].id}"]`) ?? null;

  function interromper(k: number) {
    const corrente = emCurso.current.get(k);
    if (!corrente) return;
    emCurso.current.delete(k);
    corrente.cancel();
    avancar(k);
  }
  function aoTerminar(k: number, animacao: Animation) {
    emCurso.current.set(k, animacao);
    animacao.finished.then(
      () => {
        if (emCurso.current.get(k) !== animacao) return;
        emCurso.current.delete(k);
        avancar(k);
        animacao.cancel();
      },
      () => {},
    );
  }

  function passo(k: number, teclado: boolean) {
    voltasFeitas.add(refeicoes[k].id); // quem já trocou não precisa da volta que mostra a troca
    interromper(k);
    const el = refeicaoEl(k);
    if (teclado || !el) return avancar(k);
    if (reduzido()) {
      const de = atuais.current[k];
      flushSync(() => {
        fixar(k, de);
        setIndices((v) => v.map((x, j) => (j === k ? (x + 1) % refeicoes[k].opcoes.length : x)));
      });
      const animacoes = paraWaapi(tamborTrocaReduzida, el, { reduzido: false });
      Promise.all(animacoes.map((a) => a.finished)).then(
        () => {
          flushSync(() => fixar(k, null));
          animacoes.forEach((a) => a.cancel());
        },
        () => {},
      );
      return;
    }
    const [animacao] = paraWaapi(tamborPassoNoCurso(cursoDe(el)), el, { reduzido: false, marca: token(el, "--cena-curva-tambor") });
    if (animacao) aoTerminar(k, animacao);
  }

  // A volta única, à vista e com a rolagem parada: na mesa, as três janelas juntas; no celular, cada uma ao ficar inteira
  // à vista.
  useEffect(() => {
    const el = raiz.current;
    const todasFeitas = () => voltaFeita || refeicoes.every((r) => voltasFeitas.has(r.id));
    if (!el || todasFeitas()) return;
    let espera = 0;
    const volta: Animation[] = [];
    const calar = (ks: number[], valor: boolean) => setCaladas((v) => v.map((x, j) => (ks.includes(j) ? valor : x)));
    const aVista = () => {
      const r = el.getBoundingClientRect();
      return r.height > 0 && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= Math.min(r.height / 2, innerHeight / 4) - 1;
    };
    const inteiraAVista = (k: number) => {
      const janela = refeicaoEl(k)?.querySelector(".tambor-janela");
      const r = janela?.getBoundingClientRect();
      return !!r && r.height > 0 && r.top >= 0 && r.bottom <= innerHeight;
    };
    const tocarNaMesa = () => {
      if (!aVista()) return;
      voltaFeita = true;
      refeicoes.forEach((r) => voltasFeitas.add(r.id));
      parar();
      const ks = refeicoes.map((_, k) => k);
      flushSync(() => calar(ks, true));
      const animacoes = paraWaapi(tamborVoltaNoCurso(cursoDe(el)), el, { reduzido: false, marca: token(el, "--cena-curva-tambor") });
      volta.push(...animacoes);
      animacoes.forEach((a, k) => aoTerminar(k, a));
      Promise.allSettled(animacoes.map((a) => a.finished)).then(() => calar(ks, false));
    };
    const tocarNoCelular = () => {
      const intervalo = parseFloat(token(el, "--tambor-intervalo")) || 640;
      const ks = refeicoes.map((_, k) => k).filter((k) => !voltasFeitas.has(refeicoes[k].id) && inteiraAVista(k));
      if (!ks.length) return;
      ks.forEach((k) => voltasFeitas.add(refeicoes[k].id));
      if (todasFeitas()) parar();
      flushSync(() => calar(ks, true));
      ks.forEach((k, ordem) => {
        const alvo = refeicaoEl(k);
        if (!alvo) return;
        const [animacao] = paraWaapi(tamborVoltaDaRefeicao(cursoDe(alvo), ordem * intervalo), alvo, { reduzido: false, marca: token(el, "--cena-curva-tambor") });
        if (!animacao) return;
        volta.push(animacao);
        aoTerminar(k, animacao);
        animacao.finished.then(
          () => calar([k], false),
          () => calar([k], false),
        );
      });
    };
    const tocar = () => {
      if (todasFeitas() || reduzido() || pausado()) return;
      if (noCelular()) tocarNoCelular();
      else tocarNaMesa();
    };
    const talvez = () => {
      window.clearTimeout(espera);
      espera = window.setTimeout(tocar, parseFloat(token(el, "--tambor-espera-da-rolagem")) || 200);
    };
    const observador = new IntersectionObserver(talvez, { threshold: [0, 0.5, 1] });
    observador.observe(el);
    el.querySelectorAll(".tambor-janela").forEach((j) => observador.observe(j));
    addEventListener("scroll", talvez, { passive: true });
    // A pausa que chega no meio da volta: ela termina na pose (e o que não começou não começa).
    const vigia = new MutationObserver(() => pausado() && volta.forEach((a) => a.finish()));
    vigia.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    function parar() {
      observador.disconnect();
      removeEventListener("scroll", talvez);
      window.clearTimeout(espera);
    }
    return () => {
      parar();
      vigia.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const desenho = (id: string) => `${pasta}/especime-${id}.svg`;
  const faixa = (r: Refeicao, i: number, classe: "faixa" | "faixa-antes") => {
    const n = r.opcoes.length;
    const lugares = [
      { op: r.opcoes[(i + n - 1) % n], lugar: "acima" },
      { op: r.opcoes[i], lugar: "no-fio" },
      { op: r.opcoes[(i + 1) % n], lugar: "abaixo" },
    ];
    const depois = r.opcoes[(i + n - 1) % n];
    return (
      <div className={classe}>
        {lugares.map(({ op, lugar }) => (
          <img key={op.id} className={lugar} src={desenho(op.id)} alt="" width={220} height={220} decoding="async" />
        ))}
        <img key={`depois-${depois.id}`} className="depois" src={desenho(depois.id)} alt="" width={220} height={220} decoding="async" />
      </div>
    );
  };

  return (
    <div ref={raiz} className="tambor" role="group" aria-label={rotulo} data-ancora="tambor">
      {refeicoes.map((r, k) => {
        const i = indices[k];
        const atual = r.opcoes[i];
        const anterior = antes[k];
        return (
          <div key={r.id} className="refeicao" data-ancora={`tambor-${r.id}`} data-refeicao={r.id}>
            <div className="refeicao-topo">
              <h3 className="t-h3">{r.titulo}</h3>
              <p className="t-lide linha-do-plano" data-ancora={`tambor-${r.id}-linha`}>
                {r.opcoes.map((o, j) => (
                  <Fragment key={o.id}>
                    {j > 0 && partes.separador}
                    <span className={j === i ? "opcao atual" : "opcao"} data-opcao={o.id}>
                      {o.nome}
                    </span>
                  </Fragment>
                ))}
                {partes.fim}
              </p>
            </div>
            <div className="tambor-janela">
              {faixa(r, i, "faixa")}
              {anterior !== null && faixa(r, anterior, "faixa-antes")}
            </div>
            <span className="fio-da-refeicao so-celular" aria-hidden="true" />
            <p className="t-legenda" aria-live={caladas[k] ? "off" : "polite"}>
              {atual.legenda.vista}
            </p>
            <button className="trocar" type="button" aria-label={r.trocar.nomeAcessivel} onClick={(e) => passo(k, e.detail === 0)}>
              <IconeTrocar />
              {r.trocar.rotulo}
            </button>
          </div>
        );
      })}
      <span className="fio-do-plano" aria-hidden="true" data-ancora="tambor-fio" />
    </div>
  );
}
