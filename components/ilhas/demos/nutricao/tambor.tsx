"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import type { Refeicao } from "@/conteudo/demos/nutricao";

import { pausado, reduzido, token } from "./ambiente";
import { paraWaapi } from "./cena";
import { PARTIDA_DA_VOLTA, PASSO_DO_TAMBOR, tamborPassoNoCurso, tamborTrocaReduzida, tamborVoltaDaRefeicao } from "./cenas/tambor";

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
// N8 (D18, item 5, como o condutor a refez; 11.12.2026): a volta termina na tela aprovada (laranja, abóbora e couve) sem
// passar do tempo de D7 (1.700 ms na mesa, a escada de 640 ms; no celular, 420 ms por janela). Ao hidratar, se a volta
// vai rodar, cada janela que ainda não a deu vai à opção antes da aprovada (PARTIDA_DA_VOLTA: goiaba, cenoura e
// espinafre), com a legenda calada; o passo da volta, o mesmo da pessoa, pousa na aprovada. A janela já à vista ao
// hidratar não volta (sem pulo à vista). Sem script, com movimento reduzido e na pausa, a página fica na aprovada: se a
// pausa (ou o reduzido) chega antes da volta, a janela volta à aprovada sem animar; no meio dela, o passo termina ali.
// A legenda nasce calada (aria-live="off", que sem script não muda nada) e fala depois da volta ou do primeiro "Trocar".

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
  const [caladas, setCaladas] = useState<boolean[]>(() => refeicoes.map(() => true));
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
    if (caladas[k]) flushSync(() => setCaladas((v) => v.map((x, j) => (j === k ? false : x))));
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

  // A volta única, à vista e com a rolagem parada: na mesa, as três janelas juntas, em escada; no celular, cada uma ao
  // ficar inteira à vista.
  useEffect(() => {
    const el = raiz.current;
    const ks = refeicoes.map((_, k) => k);
    const calar = (lista: number[], valor: boolean) => setCaladas((v) => v.map((x, j) => (lista.includes(j) ? valor : x)));
    const feita = (k: number) => voltaFeita || voltasFeitas.has(refeicoes[k].id);
    const todasFeitas = () => ks.every(feita);
    if (!el || todasFeitas() || reduzido() || pausado()) return calar(ks, false);
    let espera = 0;
    const volta: Animation[] = [];
    const naTela = (alvo: Element | null | undefined) => {
      const r = alvo?.getBoundingClientRect();
      return !!r && r.height > 0 && r.bottom > 0 && r.top < innerHeight;
    };
    const janelaDe = (k: number) => refeicaoEl(k)?.querySelector(".tambor-janela");
    // A partida: a janela já à vista ao hidratar não volta (o salto da aprovada à partida se veria); as outras vão à
    // opção antes da aprovada, de onde o passo da volta pousa nela.
    const vistas = noCelular() ? ks.filter((k) => naTela(janelaDe(k))) : naTela(el) ? ks : [];
    vistas.forEach((k) => voltasFeitas.add(refeicoes[k].id));
    const pendentes = ks.filter((k) => !feita(k));
    calar(ks.filter((k) => !pendentes.includes(k)), false);
    if (!pendentes.length) return;
    setIndices((v) => v.map((x, j) => (pendentes.includes(j) ? PARTIDA_DA_VOLTA(refeicoes[j].opcoes.length) : x)));

    const aVista = () => {
      const r = el.getBoundingClientRect();
      return r.height > 0 && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) >= Math.min(r.height / 2, innerHeight / 4) - 1;
    };
    const inteiraAVista = (k: number) => {
      const r = janelaDe(k)?.getBoundingClientRect();
      return !!r && r.height > 0 && r.top >= 0 && r.bottom <= innerHeight;
    };
    const intervalo = () => parseFloat(token(el, "--tambor-intervalo")) || 640;
    // O passo da volta de uma janela (o mesmo da pessoa), depois de `atraso`; ao terminar, a troca de lugares pousa a
    // janela na aprovada, e a legenda volta a falar.
    const voltaDaJanela = (k: number, atraso: number) => {
      const alvo = refeicaoEl(k);
      if (!alvo) return calar([k], false);
      const [animacao] = paraWaapi(tamborVoltaDaRefeicao(cursoDe(alvo), atraso), alvo, { reduzido: false, marca: token(el, "--cena-curva-tambor") });
      if (!animacao) return calar([k], false);
      volta.push(animacao);
      aoTerminar(k, animacao);
      animacao.finished.then(
        () => calar([k], false),
        () => calar([k], false),
      );
    };
    const tocarNaMesa = () => {
      if (!aVista()) return;
      // As janelas que ainda não voltaram (a que a pessoa já trocou fica onde a pessoa a deixou), em escada.
      const aVoltar = ks.filter((k) => !voltasFeitas.has(refeicoes[k].id));
      voltaFeita = true;
      refeicoes.forEach((r) => voltasFeitas.add(r.id));
      parar();
      aVoltar.forEach((k, ordem) => voltaDaJanela(k, ordem * intervalo()));
    };
    const tocarNoCelular = () => {
      const aVoltar = ks.filter((k) => !voltasFeitas.has(refeicoes[k].id) && inteiraAVista(k));
      if (!aVoltar.length) return;
      aVoltar.forEach((k) => voltasFeitas.add(refeicoes[k].id));
      if (todasFeitas()) parar();
      aVoltar.forEach((k, ordem) => voltaDaJanela(k, ordem * intervalo()));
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
    // A pausa (ou o movimento reduzido) que chega antes da volta ou no meio dela: o passo em curso (ou à espera da escada)
    // termina ali, na aprovada; a janela que ainda não voltou vai direto à aprovada, sem animar, e não volta mais.
    const aPose = () => {
      if (!pausado() && !reduzido()) return;
      volta.forEach((a) => a.playState === "running" && a.finish());
      const restantes = ks.filter((k) => !voltasFeitas.has(refeicoes[k].id));
      restantes.forEach((k) => voltasFeitas.add(refeicoes[k].id));
      if (restantes.length) {
        setIndices((v) => v.map((x, j) => (restantes.includes(j) ? 0 : x)));
        calar(restantes, false);
      }
      if (todasFeitas()) parar();
    };
    const vigia = new MutationObserver(aPose);
    vigia.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const preferencia = matchMedia("(prefers-reduced-motion: reduce)");
    preferencia.addEventListener("change", aPose);
    function parar() {
      observador.disconnect();
      removeEventListener("scroll", talvez);
      window.clearTimeout(espera);
    }
    return () => {
      parar();
      vigia.disconnect();
      preferencia.removeEventListener("change", aPose);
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
