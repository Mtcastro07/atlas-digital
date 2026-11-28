"use client";

import { useAnimate } from "motion/react-mini";
import Link from "next/link";
import { type CSSProperties, type ReactNode, useEffect, useLayoutEffect, useRef, useState } from "react";

import { IconeSeta, IconeVisto, IconeWhatsApp } from "@/components/icones";
import { Button, buttonVariants } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/spell/copy-button";
import { mensagens } from "@/conteudo/contato";
import { criacaoNaFundacao, modulos, modulosDoMontador, planos } from "@/conteudo/planos";
import { EVENTO_ANCORA, type DetalheDaAncora } from "@/lib/ancoras";
import { menosMovimento } from "@/lib/menos-movimento";
import { reais } from "@/lib/moeda";
import { linkWhatsApp, mensagemDeOrcamento } from "@/lib/whatsapp";

import css from "./montador.module.css";

const SUAVE = [0.22, 1, 0.36, 1] as const;
const CURVA = "cubic-bezier(0.22, 1, 0.36, 1)";

/** A página adicional: cobrada por pedido, fora da soma (conteudo/planos.ts). */
const paginaAdicional = modulos.find((m) => m.porPagina);

/** Se a última ação veio do teclado (o token de 0 ms da ação do teclado, 09-movimento.md): posto pelo Montador. */
let teclado = false;
/** O movimento do montador não anda: com o movimento reduzido, com a pausa do cabeçalho ou pela ação do teclado. */
function parado() {
  return teclado || menosMovimento() || document.documentElement.classList.contains("ambiente-pausado");
}

const DIGITOS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * O rolo de algarismos (da parte F, desde 23.11.2026 nas duas caixas dos totais, em todas as larguras): cada algarismo é
 * uma fita de 0 a 9 que corre por translateY (a transição em montador.module.css); o número se lê da direita, unidade com
 * unidade, e a casa que chega acende subindo. Desenhado só: aria-hidden (o valor vai no texto do leitor, ao lado).
 */
function Rolo({ numero, peca }: { numero: string; peca: string }) {
  const el = useRef<HTMLSpanElement>(null);
  const casas = useRef(numero.length);
  useLayoutEffect(() => {
    const novas = numero.length - casas.current;
    casas.current = numero.length;
    if (novas <= 0 || !el.current || parado()) return;
    for (const c of [...el.current.children].slice(0, novas))
      c.animate([{ opacity: 0, transform: "translateY(0.32em)" }, { opacity: 1, transform: "none" }], { duration: 320, easing: CURVA });
  }, [numero]);
  const chars = [...numero];
  return (
    <span ref={el} aria-hidden="true" data-peca={`rolo-${peca}`} className={css.rolo}>
      {chars.map((ch, i) => {
        const k = chars.length - 1 - i;
        return /\d/.test(ch) ? (
          <span key={`d${k}`} className={css.digito}>
            <span className={css.fita} style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {DIGITOS.map((d) => (
                <i key={d}>{d}</i>
              ))}
            </span>
          </span>
        ) : (
          <span key={`p${k}`} className={css.ponto}>
            {ch}
          </span>
        );
      })}
    </span>
  );
}

/**
 * O valor em reais com o rolo (a adição 16; decisões 28 e 29, 25.11.2026): no botão "Preparar mensagem" e na faixa do pé,
 * o algarismo que muda rola em 0,3 s (montador.module.css, .rapido), e os outros ficam parados. Só desenho, como o Rolo.
 */
function ValorQueRola({ valor, peca }: { valor: number; peca: string }) {
  const texto = reais(valor);
  const i = texto.search(/\d/);
  return (
    <span aria-hidden="true" className={css.rapido}>
      {texto.slice(0, i)}
      <Rolo numero={texto.slice(i)} peca={peca} />
    </span>
  );
}

function somar(planoId: string, moduloIds: string[]) {
  const plano = planos.find((p) => p.id === planoId)!;
  const escolhidos = modulosDoMontador.filter((m) => moduloIds.includes(m.id));
  return {
    plano,
    escolhidos,
    criacao: plano.criacao + escolhidos.reduce((s, m) => s + m.criacao, 0),
    mensal: plano.mensal + escolhidos.reduce((s, m) => s + (m.mensal ?? 0), 0),
  };
}

// A escala do painel (diretrizes de 03/10, CLAUDE.md da raiz). Texto em
// três degraus: rótulo (12 px: capitulares, a nota de privacidade), nota
// (14 px: pílulas, conta, descrições, a mensagem) e número (24 a 36 px: os
// dois totais, em Archivo Black, como no site de 28/08; de 03 a 05/10, na
// família do texto, em 600). Até 03/10, nove tamanhos soltos, de 11,5 a
// 15 px, e os totais de 23 a 35 px. Recuos em três
// medidas: o painel com 24 px dos lados no celular e 32 px a partir de
// 640 px (40 px na tabela completa, de duas colunas, a partir de 1024 px);
// as caixas de dentro (totais, mensagem, plano, condição) todas com 16 px
// dos lados e 20 px em cima e embaixo; as pílulas com 16 px. Até 03/10,
// seis combinações, de 18, 20 e 30 px. Os 16 px nas caixas dos totais
// também deixam "R$ 1.500" caber na caixa a partir de 375 px de tela.

/**
 * As pílulas de escolha da tabela de 28/08. Desde 23.11.2026 (a parte T), a escolhida fica em "contorno e véu", com o
 * "✓" (montador.module.css, .pilula); em repouso, o filete.
 */
const PILULA = `inline-flex min-h-11 cursor-pointer items-center rounded-full border border-border bg-transparent py-2.5 text-nota font-medium text-foreground ${css.pilula}`;

/** O conteúdo da pílula: o "✓" (só desenho) e o nome. */
function NaPilula({ nome }: { nome: string }) {
  return (
    <span className={css.dentro}>
      <IconeVisto className={css.visto} />
      {nome}
    </span>
  );
}

const ROTULO = "mb-2.5 block text-nota font-semibold";
// Em caixa normal desde a parte D (24.11.2026; o condutor): era em maiúsculas, com o espaço largo, só aqui no site.
const CAPITULAR = "text-rotulo font-semibold text-muted-foreground";
/** As caixas de dentro do painel: os totais e a mensagem (até 16/10, também o plano escolhido e a condição de fundação). */
const CAIXA = "rounded-[1.25rem] px-4 py-5";

/** Total da tabela: o rolo de algarismos (aria-hidden) e o valor, para o leitor, ao lado. */
function Total({ rotulo, valor, cheio, ancora, peca }: { rotulo: string; valor: number; cheio?: number; ancora: string; peca: string }) {
  const texto = reais(valor);
  const i = texto.search(/\d/);
  return (
    <div data-ancora={ancora} className={`${CAIXA} min-w-0 ${css.caixa}`}>
      <dt data-peca="rotulo-da-conta" className={CAPITULAR}>
        {rotulo}
      </dt>
      <dd className="mt-1.5 font-display tracking-titulo text-numero whitespace-nowrap tabular-nums">
        {/* o valor cheio riscado ao lado do valor com o desconto: uma leitura só do preço (a decisão 54, P1, 28.11.2026) */}
        {cheio !== undefined && (
          <s aria-hidden="true" data-peca={`cheio-${peca}`} className={`${css.cheio} text-muted-foreground`}>
            {reais(cheio)}
          </s>
        )}
        <span aria-hidden="true" className={css.moeda}>
          {texto.slice(0, i)}
        </span>
        <Rolo numero={texto.slice(i)} peca={peca} />
        <span data-peca={`texto-${peca}`} className="sr-only">
          {cheio === undefined ? texto : `de ${reais(cheio)} por ${texto}`}
        </span>
      </dd>
    </div>
  );
}

/** Linha da conta: o que é, à esquerda; criação e mensalidade, à direita. */
function Linha({ rotulo, valor, detalhe, forte, className = "" }: { rotulo: string; valor: string; detalhe?: string; forte?: boolean; className?: string }) {
  return (
    <div data-peca="linha-da-conta" className={`flex items-baseline justify-between gap-4 py-2.5 text-nota ${className}`}>
      <dt className={forte ? "font-semibold" : "text-muted-foreground"}>{rotulo}</dt>
      <dd className="text-right tabular-nums">
        <span className="font-semibold">{valor}</span>
        {detalhe && <span className="text-muted-foreground">{detalhe}</span>}
      </dd>
    </div>
  );
}

/**
 * As faces das chapas da maquete: a página (o cabeçalho, a capa e duas linhas), a Agenda (a grade dos horários, três
 * marcados) e a Presença (as cinco estrelas e o alfinete no mapa). O desenho é o da maquete da mesa da parte F
 * (patches/F.patch, que a parte T tirou), na escala da tela m11-a; a Presença, que a m11-a não desenha, vem da parte F.
 */
const ESTRELA = "M8 1.2l2.1 4.3 4.7.7-3.4 3.3.8 4.7L8 12l-4.2 2.2.8-4.7L1.2 6.2l4.7-.7z";
const FACES: Record<string, ReactNode> = {
  site: (
    <>
      <i />
      <i />
      <i />
      <i />
    </>
  ),
  agenda: (
    <>
      <i />
      {Array.from({ length: 18 }, (_, k) => (
        <b key={k} data-marcado={[2, 7, 13].includes(k) || undefined} />
      ))}
    </>
  ),
  presenca: (
    <>
      <i />
      <span className={css.estrelas}>
        {[0, 1, 2, 3, 4].map((k) => (
          <svg key={k} viewBox="0 0 16 16">
            <path d={ESTRELA} />
          </svg>
        ))}
      </span>
      <span className={css.mapa}>
        <svg viewBox="0 0 24 24">
          <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" fillRule="evenodd" />
        </svg>
      </span>
    </>
  ),
};

/**
 * A maquete do site (a tela m11-a; decisoes.md, item 14, e o pedido do condutor de 24.11.2026: "as
 * ilustrações da Agenda e da Presença"): as páginas como chapas empilhadas, numa cor. O plano acende de três a cinco
 * páginas; cada módulo escolhido põe a chapa dele na frente. Cada chapa recua um degrau por chapa acesa à frente dela; a
 * que entra sobe 9 px e acende, a que sai desce e apaga (só transform e opacity; parado, troca sem deslocamento).
 * Desde a decisão 45 (26.11.2026), em todas as larguras, na página Orçamento, no alto da coluna da conta (item E). Desde a
 * decisão 49 (27.11.2026), só ali (o início ficou sem ela), e a chapa da frente do site mostra o site de exemplo do plano;
 * as de trás ficam só no traço.
 */
function Maquete({ paginas, escolhidos, site }: { paginas: number; escolhidos: string[]; site?: string }) {
  const chapas = [
    ...[4, 3, 2, 1, 0].map((k) => ({ chave: `pagina-${k}`, face: "site", acesa: k < paginas })),
    ...modulosDoMontador.map((m) => ({ chave: m.id, face: m.id, acesa: escolhidos.includes(m.id) })),
  ];
  return (
    <div aria-hidden="true" data-peca="maquete" className={css.maquete}>
      {chapas.map((c, i) => {
        const fundo = chapas.slice(i + 1).filter((x) => x.acesa).length;
        return (
          <span
            key={c.chave}
            data-acesa={c.acesa || undefined}
            data-frente={(c.acesa && fundo === 0) || undefined}
            className={`${css.chapa} ${css[c.face] ?? ""}`}
            style={{ "--fundo": fundo } as CSSProperties}
          >
            {c.chave === "pagina-0" && site ? (
              <img src={`/simulador/${site}-computador-360.webp`} alt="" width={360} height={225} loading="lazy" decoding="async" />
            ) : (
              FACES[c.face]
            )}
          </span>
        );
      })}
    </div>
  );
}

type TextosDaTabelaCompleta = {
  inclui: string;
  siteDoPlano: string;
  resumo: string;
  pagamento: string;
  noBriefing: string;
  naPublicacao: string;
  inicioDaMensalidade: string;
  mensalidadeCompreende: string;
  paginaAdicional: string;
  aviso: string;
  fundacao: { texto: string; rotulo: string; destino: string };
};

type Props = {
  privacidade: string;
  /**
   * A tabela completa da página Orçamento: além das escolhas e dos totais,
   * o que o plano inclui e o site feito nele, o que cada módulo faz, a
   * conta item a item, as duas parcelas e o que a mensalidade compreende.
   */
  completo?: { textos: TextosDaTabelaCompleta; sites: { plano: string; nome: string; caminho: string }[] };
  /** O montador do início: a maquete, ao lado do painel na mesa e acima dele no celular (a decisão 45, item D). */
  inicio?: boolean;
};

/**
 * Montador de orçamento com o desenho da tabela do site de 28/08 (pedido
 * do usuário, 03/10: "prefiro a tabela do site antigo"): num painel
 * branco, as pílulas do plano e dos módulos, os dois totais em caixas,
 * "Preparar mensagem" e a prévia, com o envio pelo WhatsApp e a cópia.
 * No início, essa é a tabela inteira; na página Orçamento (`completo`), o
 * mesmo painel ganha uma segunda coluna com a conta item a item, as duas
 * parcelas da criação, o que a mensalidade compreende e a condição de
 * fundação, e a primeira mostra o que o plano inclui e o que cada módulo
 * faz. Tudo acontece no aparelho — soma, mensagem e vínculo para o
 * WhatsApp. Nada é enviado a servidor algum.
 * O plano pode chegar marcado pelo vínculo "Escolher <plano>" da página
 * Planos ou do simulador (/orcamento#orcamento-<id>, lido do endereço na
 * chegada à página do orçamento): a navegação interna não guarda a âncora
 * no endereço e avisa o destino pelo evento EVENTO_ANCORA (lib/ancoras.ts).
 * Sem plano no vínculo, chega marcado o recomendado (o Profissional; ata
 * v3.0, IV.2): o ponto de partida é o plano indicado, não o menor preço.
 * Desde 23.11.2026 (a parte T; registros/atlas/decisoes.md, telas do
 * celular, item 4): a estrutura do site publicado em todas as larguras,
 * com a pílula em contorno e véu, o total no botão, as duas parcelas em
 * colunas e o rolo nos totais.
 */
export function Montador({ privacidade, completo, inicio }: Props) {
  const [planoId, setPlanoId] = useState((planos.find((p) => p.destaque) ?? planos[0]).id);
  const [moduloIds, setModuloIds] = useState<string[]>([]);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [previa, animate] = useAnimate<HTMLDivElement>();
  const colunaDasEscolhas = useRef<HTMLDivElement>(null);
  const caixaDosTotais = useRef<HTMLDListElement>(null);
  const [faixa, setFaixa] = useState(false);
  // O estado novo vai seco (sem transição) quando a ação não deve animar; e o aviso ao leitor, só depois da 1.ª escolha.
  const [seco, setSeco] = useState(true);
  const [anunciar, setAnunciar] = useState(false);

  const { plano, escolhidos, criacao, mensal } = somar(planoId, moduloIds);
  // na condição de fundação, só a criação do plano sai pela metade; os módulos ficam cheios (a decisão 26)
  const criacaoFinal = criacao - criacaoNaFundacao(plano);

  // A ação do teclado (o token de 0 ms): a tecla marca, o ponteiro desmarca.
  useEffect(() => {
    const tecla = (e: KeyboardEvent) => {
      if (!e.metaKey && !e.ctrlKey) teclado = true;
    };
    const ponteiro = () => {
      teclado = false;
    };
    window.addEventListener("keydown", tecla, true);
    window.addEventListener("pointerdown", ponteiro, true);
    return () => {
      window.removeEventListener("keydown", tecla, true);
      window.removeEventListener("pointerdown", ponteiro, true);
    };
  }, []);

  // "Escolher Profissional" (página Planos) aponta para /orcamento#orcamento-profissional.
  // O destino chega pelo evento da navegação interna (ou pelo endereço, na chegada).
  useEffect(() => {
    const aplicar = (destino: string | undefined) => {
      const pedido = /^orcamento-(.+)$/.exec(destino ?? "")?.[1];
      if (planos.some((p) => p.id === pedido)) {
        setPlanoId(pedido!);
        setMensagem(null);
      }
    };
    let chegada = "";
    try {
      chegada = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      // Âncora malformada (um vínculo para "/orcamento#%E0"): vale como nenhuma. O
      // decodeURIComponent lançaria dentro do efeito e derrubaria a página.
    }
    aplicar(chegada);
    const aoAncorar = (evento: Event) => aplicar((evento as CustomEvent<DetalheDaAncora>).detail?.id);
    window.addEventListener(EVENTO_ANCORA, aoAncorar);
    return () => window.removeEventListener(EVENTO_ANCORA, aoAncorar);
  }, []);

  // A prévia se abre deslizando (a animação "abre" de 28/08) e, se estiver abaixo da dobra, é trazida à vista.
  useEffect(() => {
    const el = previa.current;
    if (!mensagem || !el) return;
    const reduzir = menosMovimento();
    if (!reduzir) animate(el, { opacity: [0, 1], transform: ["translateY(-8px)", "none"] }, { duration: 0.7, ease: SUAVE });
    el.scrollIntoView({ behavior: reduzir ? "auto" : "smooth", block: "nearest" });
  }, [mensagem, animate, previa]);

  // A faixa do pé, na tabela completa abaixo de 1024 px (16/10, Impeccable): depois do toque num plano, os totais ficavam
  // a ~1.400 px, fora da tela de 844, e o título promete "Dois toques, valor exato". Ela aparece enquanto as escolhas
  // estão na tela e os totais de verdade não; chegando a eles, sai (sem os valores duas vezes à vista).
  useEffect(() => {
    const escolhas = colunaDasEscolhas.current;
    const totais = caixaDosTotais.current;
    if (!completo || !escolhas || !totais) return;
    const vistos = new Map<Element, boolean>();
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) vistos.set(e.target, e.isIntersecting);
      setFaixa(!!vistos.get(escolhas) && !vistos.get(totais));
    });
    observador.observe(escolhas);
    observador.observe(totais);
    return () => observador.disconnect();
  }, [completo]);

  const preparar = () =>
    setMensagem(mensagemDeOrcamento({ plano: plano.nome, modulos: escolhidos.map((m) => m.nome), criacao, mensal, fundacao: criacaoFinal }));

  function escolherPlano(id: string) {
    setPlanoId(id);
    setMensagem(null);
    setSeco(parado());
    setAnunciar(true);
  }

  function alternarModulo(id: string) {
    setModuloIds((atuais) => (atuais.includes(id) ? atuais.filter((m) => m !== id) : [...atuais, id]));
    setMensagem(null);
    setSeco(parado());
    setAnunciar(true);
  }

  const escolhas = (
    <>
      <div className="mb-6">
        <span id="rotulo-plano" className={ROTULO}>
          Plano
        </span>
        <div role="group" aria-labelledby="rotulo-plano" data-ancora="planos" className={`flex flex-wrap gap-2 ${css.degraus}`}>
          {planos.map((p) => (
            <button
              key={p.id}
              type="button"
              id={completo ? `orcamento-${p.id}` : undefined}
              aria-pressed={p.id === planoId}
              aria-describedby={`preco-${p.id}`}
              onClick={() => escolherPlano(p.id)}
              className={`${PILULA} ${css.degrau}`}
            >
              <NaPilula nome={p.nome} />
              {/* O preço, só no cartão do celular (a tela m09-p4; decisoes.md, item 14). Na mesa, display: none. Fora do nome
                  (aria-hidden), e lido como descrição: o nome do controle é o mesmo na mesa e no celular. */}
              <b id={`preco-${p.id}`} aria-hidden="true" className={css.preco}>
                {reais(p.criacao)}
              </b>
            </button>
          ))}
        </div>
        {completo && <DetalheDoPlano plano={plano} textos={completo.textos} site={completo.sites.find((s) => s.plano === plano.id)} />}
      </div>

      <div className="mb-6">
        <span id="rotulo-modulos" className={ROTULO}>
          Módulos <small className="text-rotulo font-medium text-muted-foreground">(opcional)</small>
        </span>
        <div role="group" aria-labelledby="rotulo-modulos" data-ancora="modulos" className={`flex flex-wrap gap-2 ${css.modulos}`}>
          {modulosDoMontador.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={moduloIds.includes(m.id)}
              aria-describedby={`descricao-${m.id}`}
              onClick={() => alternarModulo(m.id)}
              className={`${PILULA} ${css.modulo}`}
            >
              <NaPilula nome={m.nome} />
              {/* A descrição e o "+" que gira a "×", só no cartão do celular (as telas m09-p4 e m11-a). Na mesa, display: none.
                  A descrição sai do nome e é lida como descrição, como o preço do plano. */}
              <span id={`descricao-${m.id}`} aria-hidden="true" className={css.descricao}>
                {m.descricao}
              </span>
              <span aria-hidden="true" className={css.alvo} />
            </button>
          ))}
        </div>
        {completo && (
          <dl className="mt-4 divide-y divide-border border-y border-border">
            {modulosDoMontador.map((m) => (
              <div key={m.id} className={`py-3 max-lg:hidden ${moduloIds.includes(m.id) ? "text-foreground" : "text-muted-foreground"}`}>
                <dt className="flex items-baseline justify-between gap-4 text-nota font-semibold">
                  {m.nome}{" "}
                  <span className="font-normal tabular-nums">
                    + {reais(m.criacao)} e {reais(m.mensal ?? 0)} por mês
                  </span>
                </dt>
                <dd className="mt-0.5 text-nota">{m.descricao}</dd>
              </div>
            ))}
            {paginaAdicional && (
              <div className="py-3 text-muted-foreground">
                <dt className="flex items-baseline justify-between gap-4 text-nota font-semibold">
                  {completo.textos.paginaAdicional}{" "}
                  <span className="font-normal tabular-nums">{reais(paginaAdicional.criacao)} por página</span>
                </dt>
                <dd className="mt-0.5 text-nota">{paginaAdicional.descricao} Sem recorrência, fora desta soma.</dd>
              </div>
            )}
          </dl>
        )}
      </div>
    </>
  );

  const acao = (
    <>
      {/* O total da criação dentro do botão (a parte T). O nome acessível diz o que o número é. */}
      <Button
        variant="secondary"
        data-ancora="preparar"
        data-acao=""
        aria-label={`Preparar mensagem, criação de ${reais(criacaoFinal)}`}
        // Com a letra a 200%, o rótulo quebra em vez de passar da tela (a parte AA, 25.11.2026); na letra normal, cabe.
        className="w-full max-lg:whitespace-normal"
        onClick={preparar}
      >
        Preparar mensagem
        <span aria-hidden="true" className="opacity-70">
          ·
        </span>
        {/* com o desconto de fundação, como a conta e a mensagem (a decisão 49, 27.11.2026, o item 12 da rodada 4): a
            criação do plano pela metade e os módulos cheios */}
        <span data-peca="total-do-botao" className="tabular-nums">
          <ValorQueRola valor={criacaoFinal} peca="botao" />
        </span>
      </Button>

      <div aria-live="polite">
        {mensagem && (
          // scroll-mt: trazida à vista, a prévia não para sob o cabeçalho fixo (72 px).
          <div ref={previa} className={`${CAIXA} mt-4 scroll-mt-28 scroll-mb-6 border border-border bg-background`}>
            <p className={`${CAPITULAR} mb-2`}>Mensagem</p>
            <p className="text-nota">{mensagem}</p>
            {/* No celular, os dois na largura toda, um sobre o outro; a partir de 640 px, lado a lado. */}
            <div className="mt-4 grid gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a href={linkWhatsApp(mensagem)} target="_blank" rel="noopener noreferrer" className={buttonVariants({ className: "vd-brilho" })}>
                <IconeWhatsApp className="size-4.5" />
                Enviar no WhatsApp
                {/* O aviso da aba nova, só para o leitor de tela (16-acessibilidade, seção 5; 14.11.2026). */}
                <span className="sr-only">, abre em nova aba</span>
              </a>
              {/* Spell UI, Copy Button (desde 03/10): confirma só se a cópia deu certo. */}
              <CopyButton valor={mensagem} className={buttonVariants({ variant: "outline" })} />
            </div>
          </div>
        )}
      </div>

      <p data-ancora={inicio ? "privacidade" : undefined} className="mt-4 max-w-[60ch] text-rotulo text-muted-foreground">
        {privacidade}
      </p>
    </>
  );

  // Na mesa, lado a lado, em caixas. Abaixo de 1024 px, desde a parte AA (25.11.2026; decisoes.md, item 23; a tela m11-a):
  // sem as caixas, o rótulo à esquerda e o número grande à direita, a Criação a 54 px e o Por mês a 26 (montador.module.css).
  // lg:mt-0: na coluna da conta da mesa, sem módulo, as caixas começam na altura do "Plano" da coluna ao lado.
  // Os números rolam (aria-hidden); o leitor ouve o aviso, só depois da 1.ª escolha.
  const totais = (
    <>
      <dl
        ref={caixaDosTotais}
        data-ancora="conta"
        // Os totais passam do h1 no celular (54 px): um display (a decisão 38, item 6).
        data-papel="display"
        // Em /orcamento, na mesa, os dois totais numa folha só, como um recibo (a adição 26; decisões 28 e 29, 25.11.2026).
        className={`my-6 grid gap-3 lg:grid-cols-2 ${css.totais} ${completo ? css.recibo : ""} ${completo && !escolhidos.length ? "lg:mt-0" : ""}`}
      >
        <Total rotulo="Criação" valor={criacaoFinal} cheio={criacao} ancora="criacao" peca="criacao" />
        <Total rotulo="Por mês" valor={mensal} ancora="mensalidade" peca="mensal" />
      </dl>
      <p aria-live="polite" className="sr-only">
        {anunciar &&
          `Plano ${plano.nome}${escolhidos.length ? `, com ${escolhidos.map((m) => m.nome).join(" e ")}` : ""}. Criação de ${reais(criacao)} por ${reais(criacaoFinal)}, na condição de fundação, em duas parcelas de ${reais(criacaoFinal / 2)}. Por mês ${reais(mensal)}.`}
      </p>
    </>
  );

  // A sombra de 60 px saiu em 03/10 pela regra 3 das Diretrizes de Design Premium e voltou no mesmo dia,
  // a pedido do usuário: é parte da identidade do site.
  // min-w-0: com a letra a 200% a 390 px, o painel não alarga a página (16/10, Impeccable).
  const painel = "min-w-0 rounded-[2rem] border border-border bg-card px-6 py-8 shadow-[0_24px_60px_rgb(15_42_71/0.1)] sm:px-8";

  if (!completo) {
    return (
      <>
        <div
          data-ancora="montador"
          data-seco={seco || undefined}
          className={`${painel} ${inicio ? "lg:col-start-2" : ""}`}
        >
          {escolhas}
          {totais}
          {acao}
        </div>
      </>
    );
  }

  const { textos } = completo;
  return (
    <div data-ancora="montador" data-seco={seco || undefined} className={`${painel} grid gap-10 lg:grid-cols-2 lg:gap-14 lg:p-10`}>
      <div ref={colunaDasEscolhas} data-ancora="escolhas" className="min-w-0">
        {escolhas}
      </div>
      {/* A faixa presa ao pé da tela, só no celular e no tablet: os dois totais e a ação. Fora de vista, inerte. Desde a
          parte L (23.11.2026), uma ilha de vidro claro, a 10 px das bordas e acima da área segura, com a refração (montador.module.css). */}
      <div
        inert={!faixa}
        data-faixa-do-pe
        data-vidro-liquido
        data-vidro-desfoque="40"
        data-vidro-intensidade="1.8"
        className={`fixed z-40 ${css.faixa} transition-[translate,visibility] duration-300 ease-atlas motion-reduce:transition-none lg:hidden ${faixa ? "visible translate-y-0" : `invisible ${css.faixaFora}`}`}
      >
        <div className="mx-auto flex max-w-xl flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="text-nota tabular-nums">
            {/* o cheio riscado também aqui, como nos totais (a decisão 60, P); a linha pode quebrar entre ele e o valor */}
            <span className="whitespace-nowrap">
              Criação{" "}
              <s aria-hidden="true" data-peca="cheio-faixa" className="text-muted-foreground">
                {reais(criacao)}
              </s>
            </span>{" "}
            <span className="whitespace-nowrap font-semibold">
              <ValorQueRola valor={criacaoFinal} peca="faixa-criacao" />
              <span className="sr-only">{`de ${reais(criacao)} por ${reais(criacaoFinal)}`}</span>
            </span>
            <span aria-hidden="true" className="px-1.5 text-muted-foreground">
              ·
            </span>
            <span className="whitespace-nowrap">
              Por mês{" "}
              <span className="font-semibold">
                <ValorQueRola valor={mensal} peca="faixa-mensal" />
                <span className="sr-only">{reais(mensal)}</span>
              </span>
            </span>
          </p>
          {/* Abaixo de 480 px, as ações descem para a linha de baixo, na largura toda: ao lado dos valores, não cabiam. Desde a
              parte AC (25.11.2026; decisoes.md, item 26, a alternativa b), a pílula do WhatsApp mora aqui, ao lado de "Preparar
              mensagem": até então, flutuava sozinha sobre o texto (ilhas/acao-flutuante.tsx, que saiu). */}
          <div className="flex w-full flex-wrap gap-2 min-[30rem]:w-auto">
            <a
              href={linkWhatsApp(mensagens.flutuante)}
              target="_blank"
              rel="noopener noreferrer"
              data-peca="whatsapp-da-faixa"
              className={buttonVariants({ size: "sm", className: "flex-1 max-lg:whitespace-normal min-[30rem]:flex-none" })}
            >
              <IconeWhatsApp className="size-4.5" />
              WhatsApp
              <span className="sr-only">, abre em nova aba</span>
            </a>
            <Button variant="secondary" size="sm" className="flex-[2_1_auto] max-lg:whitespace-normal min-[30rem]:flex-none" onClick={preparar}>
              Preparar mensagem
            </Button>
          </div>
        </div>
      </div>
      <div data-ancora="conta-e-pagamento" className="min-w-0">
        <Maquete
          paginas={3 + planos.indexOf(plano)}
          escolhidos={moduloIds}
          site={completo.sites.find((s) => s.plano === plano.id)?.caminho.split("/").pop()}
        />
        {/* A conta item a item, só com módulos: sem eles, a única linha (o plano) repetia os dois totais logo abaixo. */}
        {/* No celular (a m11-a; decisoes.md, item 14), a conta fica sempre, com o módulo fora apagado e o "+" no valor. */}
        <div className={escolhidos.length ? undefined : "lg:hidden"}>
          <p className={CAPITULAR}>{textos.resumo}</p>
          {/* O filete em cima de cada linha, e não divide-y: a linha escondida na mesa não deixa filete dobrado. */}
          <dl className="mt-2 border-b border-border">
            <Linha rotulo={`Plano ${plano.nome}`} valor={reais(plano.criacao)} detalhe={` e ${reais(plano.mensal)} por mês`} forte className="border-t border-border" />
            {modulosDoMontador.map((m) => {
              const dentro = moduloIds.includes(m.id);
              return (
                <Linha
                  key={m.id}
                  rotulo={m.nome}
                  valor={`${dentro ? "" : "+ "}${reais(m.criacao)}`}
                  detalhe={` e ${reais(m.mensal ?? 0)} por mês`}
                  className={`border-t border-border ${dentro ? "" : "text-muted-foreground lg:hidden"}`}
                />
              );
            })}
          </dl>
        </div>
        {totais}
        {/* As duas parcelas, iguais, em duas colunas (a parte T; até 23.11.2026, uma linha "No briefing e na publicação",
            com "2 × R$ 750"). */}
        <div data-ancora="pagamento">
          <p className={CAPITULAR}>
            {textos.pagamento}: <span className="tabular-nums">2 × {reais(criacaoFinal / 2)} (de {reais(criacaoFinal)})</span>
          </p>
          <dl className="mt-2 grid grid-cols-2 border-y border-border">
            {[textos.noBriefing, textos.naPublicacao].map((rotulo, i) => (
              <div key={rotulo} className={`py-3 ${i ? "border-l border-border pl-4" : "pr-4"}`}>
                <dt className="text-nota text-muted-foreground">{rotulo}</dt>
                <dd className="mt-0.5 text-controle font-semibold tabular-nums">{reais(criacaoFinal / 2)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p data-ancora="mensalidade-compreende" className="mt-3 text-nota text-muted-foreground">
          {textos.inicioDaMensalidade} {textos.mensalidadeCompreende}
        </p>
        {/* A condição de fundação numa nota, com o vínculo para ela (até 16/10, numa caixa com filete de bronze dentro do painel:
            cartão dentro de cartão, e o terceiro bloco da condição no site, depois do início e de Planos). */}
        <div className="mt-6 mb-6 text-nota">
          {/* sem o rótulo: "Condição de fundação" já abre a nota sob os totais, logo acima (a parte BJ; o rótulo repetido) */}
          <p>{textos.fundacao.texto}</p>
          {/* O vínculo com seta do site (.vd-vinculo): no hover, o sublinhado aparece e a seta avança (até 03/10, não respondia).
              Na linha de baixo: no meio do texto, os 44 px do alvo abriam a entrelinha da última linha. */}
          <Link href={textos.fundacao.destino} className="vd-vinculo min-h-11 gap-1.5 font-semibold">
            Ver a condição
            <IconeSeta className="size-3.5" />
          </Link>
        </div>
        {acao}
      </div>
    </div>
  );
}

/**
 * Na tabela completa, sob as pílulas: o que o plano escolhido inclui e o
 * site feito nele, sob um filete, direto no painel. Até 16/10, numa caixa
 * creme, com o preço em cima: o mesmo valor aparecia três vezes no painel
 * (aqui, na conta e nos totais) e a caixa era um cartão dentro do cartão
 * (o crítico de fora).
 */
function DetalheDoPlano({
  plano,
  textos,
  site,
}: {
  plano: (typeof planos)[number];
  textos: TextosDaTabelaCompleta;
  site?: { nome: string; caminho: string };
}) {
  return (
    <div className="mt-5 border-t border-border pt-4">
      <div data-ancora="o-plano-inclui">
        <p className={CAPITULAR}>{textos.inclui}</p>
        <ul className="mt-2 space-y-2">
          {plano.itens.map((item) => (
            <li key={item} className="flex gap-2.5 text-nota">
              {/* mt-1: o visto de 14 px no meio da primeira linha (21 px), como no simulador. */}
              <IconeVisto className="mt-1 size-3.5 flex-none text-accent" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      {site && (
        <>
          {/* Vínculo comum, não <Link>: o site de exemplo é outro site, e a pré-busca traria as fontes dele. flex-wrap: com a
              letra a 200% a 320 px, a linha inteira alargava a página (a parte AC).
              O vínculo com seta (.vd-vinculo), na cor do texto: no hover, o sublinhado e a seta que avança. */}
          <a href={site.caminho} target="_blank" rel="noopener noreferrer" className="vd-vinculo mt-4 min-h-11 flex-wrap gap-1.5 text-nota text-foreground">
            <span className="text-muted-foreground">{textos.siteDoPlano}:</span>{" "}
            <span className="font-semibold">{site.nome}</span>
            <IconeSeta className="size-3.5 text-accent" />
            <span className="sr-only">, abre em nova aba</span>
          </a>
          <p className="mt-1 text-rotulo text-muted-foreground">{textos.aviso}</p>
        </>
      )}
    </div>
  );
}
