"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import type { Refeicao } from "@/conteudo/demos/nutricao";

import { pausado, reduzido, token } from "./ambiente";
import { paraWaapi } from "./cena";
import { LIMIAR_DA_VOLTA, PASSO_DO_TAMBOR, VAI_E_VOLTA, tamborPassoNoCurso, tamborTrocaReduzida, tamborVaiEVolta } from "./cenas/tambor";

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
// D20, item 1 (a porta do rascunho, 11.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor
// real), no lugar da volta de D18/D19: o tambor nunca sai da tela aprovada. O estado (a opção de cada janela, o negrito da
// linha, a legenda) nasce e fica em laranja, abóbora e couve: a hidratação não muda nada, e a volta não muda o estado. A
// volta é ida e volta (cenas/tambor.ts, tamborVaiEVolta): só a faixa anda uma opção e volta, em escada, até 1.680 ms; ela
// dispara com ~35% da cena à vista (na mesa, o tambor; no celular, cada refeição, que dá a sua), sem esperar a rolagem
// parar; se a cena sai da vista no meio, a animação se cancela, e a janela está na aprovada no mesmo quadro. Sem script,
// com movimento reduzido e na pausa (antes ou no meio): parado na aprovada, e não volta mais. Uma vez por visita. O
// "Trocar" no meio da volta cancela a volta daquela janela e dá o passo da pessoa a partir da aprovada. A legenda fala
// (aria-live="polite") desde o servidor: só o "Trocar" a muda.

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
  const raiz = useRef<HTMLDivElement>(null);
  const atuais = useRef(indices);
  atuais.current = indices;
  const emCurso = useRef(new Map<number, Animation>());
  /** As idas e voltas correndo, por janela (fora de `emCurso`: não mudam o estado ao terminar). */
  const emVolta = useRef(new Map<number, Animation>());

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
    const volta = emVolta.current.get(k);
    if (volta) {
      emVolta.current.delete(k);
      volta.cancel(); // a janela volta à aprovada, e o passo da pessoa parte dela
    }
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

  // A ida e volta, uma vez por visita: na mesa, as três janelas juntas, em escada, com ~35% do tambor à vista; no celular,
  // cada refeição com ~35% dela à vista (as que entram juntas, em escada).
  useEffect(() => {
    const el = raiz.current;
    const ks = refeicoes.map((_, k) => k);
    const feita = (k: number) => voltaFeita || voltasFeitas.has(refeicoes[k].id);
    if (!el || ks.every(feita)) return;
    const voltas = emVolta.current;
    const fracao = new Map<Element, number>();
    const fracaoDe = (alvo: Element | null) => (alvo ? (fracao.get(alvo) ?? 0) : 0);
    // A cena sai da vista (ou a pausa, ou o reduzido): a animação se cancela, e a faixa volta ao lugar no mesmo quadro.
    const pousar = (lista: number[]) =>
      lista.forEach((k) => {
        const a = voltas.get(k);
        if (!a) return;
        voltas.delete(k);
        a.cancel();
      });
    let ligado = true;
    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          // A fração à vista da caixa (ou da janela, se a caixa for mais alta que ela).
          const alto = Math.min(e.boundingClientRect.height, e.rootBounds?.height ?? innerHeight);
          fracao.set(e.target, e.isIntersecting && alto > 0 ? e.intersectionRect.height / alto : 0);
        }
        avaliar();
      },
      { threshold: [0, 0.1, 0.2, LIMIAR_DA_VOLTA, 0.5, 0.75, 1] },
    );
    const vigia = new MutationObserver(() => avaliar());
    const preferencia = matchMedia("(prefers-reduced-motion: reduce)");
    const aoMudarAPreferencia = () => avaliar();
    function desligar() {
      if (!ligado) return;
      ligado = false;
      observador.disconnect();
      vigia.disconnect();
      preferencia.removeEventListener("change", aoMudarAPreferencia);
    }
    const curva = token(el, "--cena-curva-tambor");
    const intervalo = parseFloat(token(el, "--tambor-intervalo")) || VAI_E_VOLTA.intervalo;
    const pausa = parseFloat(token(el, "--tambor-pausa-da-volta")) || VAI_E_VOLTA.pausa;
    const voltaDaJanela = (k: number, atraso: number) => {
      const alvo = refeicaoEl(k);
      if (!alvo) return;
      const [animacao] = paraWaapi(tamborVaiEVolta(cursoDe(alvo), atraso, curva, pausa), alvo, { reduzido: false, marca: "linear" });
      if (!animacao) return;
      voltas.set(k, animacao);
      animacao.finished.then(
        () => {
          if (voltas.get(k) === animacao) voltas.delete(k);
          animacao.cancel();
          if (ks.every(feita) && !voltas.size) desligar();
        },
        () => {},
      );
    };
    function avaliar() {
      if (!ligado) return;
      if (reduzido() || pausado()) {
        voltaFeita = true;
        refeicoes.forEach((r) => voltasFeitas.add(r.id));
        pousar(ks);
        return desligar();
      }
      if (noCelular()) {
        ks.forEach((k) => fracaoDe(refeicaoEl(k)) === 0 && pousar([k]));
        const novas = ks.filter((k) => !feita(k) && fracaoDe(refeicaoEl(k)) >= LIMIAR_DA_VOLTA - 0.005);
        novas.forEach((k) => voltasFeitas.add(refeicoes[k].id));
        novas.forEach((k, ordem) => voltaDaJanela(k, ordem * intervalo));
      } else {
        const naCena = fracaoDe(el);
        if (naCena === 0) pousar(ks);
        if (!voltaFeita && naCena >= LIMIAR_DA_VOLTA - 0.005) {
          voltaFeita = true;
          // As janelas que ainda não voltaram (a que a pessoa já trocou fica onde a pessoa a deixou), em escada.
          const aVoltar = ks.filter((k) => !voltasFeitas.has(refeicoes[k].id));
          refeicoes.forEach((r) => voltasFeitas.add(r.id));
          aVoltar.forEach((k, ordem) => voltaDaJanela(k, ordem * intervalo));
        }
      }
      if (ks.every(feita) && !voltas.size) desligar();
    }
    observador.observe(el);
    ks.forEach((k) => {
      const r = refeicaoEl(k);
      if (r) observador.observe(r);
    });
    vigia.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    preferencia.addEventListener("change", aoMudarAPreferencia);
    return () => {
      desligar();
      pousar(ks);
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
            <p className="t-legenda" aria-live="polite">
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
