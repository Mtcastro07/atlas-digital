import { Fragment } from "react";

import { vinculoDoWhatsapp } from "@/conteudo/demos/comum";
import { acao, type Linhas } from "@/conteudo/demos/nutricao";

// As peças repetidas da Nutrição Icaraí, de servidor (N6, 10.12.2026; agente construtor, a pedido do condutor simulado;
// a ratificar pelo condutor real): a seta da ação, a ação do WhatsApp, o fio de chamada e o título em linhas.

/** A pasta dos desenhos (public/demos/nutricao/desenhos/; direcao/demos/nutricao/ferramentas/gerar-desenhos-n6.mjs). */
export const DESENHOS = "/demos/nutricao/desenhos";

/** A seta, só na ação (K3). */
export const Seta = () => (
  <svg className="seta" viewBox="0 0 34 12" aria-hidden="true">
    <path d="M0 6h32M27 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/** O vínculo que sai do site: abre em nova aba, e o nome acessível diz isso. */
export const saida = { target: "_blank", rel: "noopener noreferrer" } as const;
export const NovaAba = () => <span className="so-leitor">{acao.novaAba}</span>;

/**
 * A ação principal: o WhatsApp com a mensagem pronta. `pequena`, a do cabeçalho (sem seta, só a cor sob o ponteiro);
 * `faca`, a faca sob o rótulo, só na capa e na cena 6 (D9, item 8).
 */
export function AcaoWhatsApp({ pequena = false, faca = false, ancora }: { pequena?: boolean; faca?: boolean; ancora?: string }) {
  const classe = ["acao", pequena && "pequena", faca && "com-faca"].filter(Boolean).join(" ");
  return (
    <a className={classe} href={vinculoDoWhatsapp(acao.mensagem)} {...saida} data-ancora={ancora} data-acao="">
      {acao.rotulo}
      {!pequena && <Seta />}
      <NovaAba />
    </a>
  );
}

/** O número à vista, vínculo também (a saída de quem está na mesa sem o WhatsApp). */
export function NumeroDoWhatsapp({ className = "ligacao", ancora }: { className?: string; ancora?: string }) {
  return (
    <a className={className} href={vinculoDoWhatsapp(acao.mensagem)} {...saida} data-ancora={ancora}>
      {acao.numero}
      <NovaAba />
    </a>
  );
}

/** Um título desenhado em linhas: cada linha um bloco (a quebra da tela, sem <br> no texto). Entre as linhas, um espaço
 *  (D22, item 3): o texto sem o CSS (o robô) lê "Comer bem não é virar", e não "Comer bemnão é virar"; entre dois blocos,
 *  o espaço sozinho não se desenha. */
export const EmLinhas = ({ linhas }: { linhas: Linhas }) => (
  <>
    {linhas.map((l, i) => (
      <Fragment key={l}>
        {i > 0 && " "}
        <span className="linha">{l}</span>
      </Fragment>
    ))}
  </>
);

/** Um título com a quebra desenhada só na mesa (D18, item 3): cada linha um bloco a partir de 64rem; no celular, as linhas
 *  correm juntas, separadas por um espaço, e quebram onde a largura pedir. */
export const EmLinhasNaMesa = ({ linhas }: { linhas: Linhas }) => (
  <>
    {linhas.map((l, i) => (
      <span key={l} className="linha-na-mesa">
        {i > 0 && " "}
        {l}
      </span>
    ))}
  </>
);

/** Um fio de chamada: cada caminho com o halo por baixo e o ponto na ponta que toca a parte. `esticado` e `raio`, os do
 *  celular (N7): o desenho da peça mostrado em outra escala (preserveAspectRatio="none", o traço sem escala pelo CSS) e o
 *  ponto no raio da caixa da peça, para dar os 3 px da tela. */
export type Chamada = { d: string; ponto: readonly [number, number] };
export function Fio({ className, viewBox, chamadas, largura, altura, esticado = false, raio = 3 }: { className: string; viewBox: string; chamadas: readonly Chamada[]; largura?: number; altura?: number; esticado?: boolean; raio?: number }) {
  return (
    <svg className={className} viewBox={viewBox} width={largura} height={altura} preserveAspectRatio={esticado ? "none" : undefined} aria-hidden="true">
      {chamadas.map(({ d, ponto }) => (
        <g key={d}>
          <path className="halo" d={d} />
          <path d={d} />
          <circle cx={ponto[0]} cy={ponto[1]} r={raio} />
        </g>
      ))}
    </svg>
  );
}

/** O nome de uma parte numa peça do celular (E4, N7): em % da caixa da peça, ao lado do fio (`esq`, à esquerda dele). Com
 *  um espaço antes (D22, item 3): o texto sem o CSS (o robô) não cola "pescoçocavidade"; antes de uma caixa posta por cima
 *  (position: absolute), o espaço sozinho não se desenha. */
export const ParteNaPeca = ({ nome, x, y, tom = "escuro", esq = false }: { nome: string; x: number; y: number; tom?: "claro" | "escuro"; esq?: boolean }) => (
  <>
    {" "}
    <span className={`t-legenda nome-da-parte na-peca so-celular ${tom}${esq ? " esq" : ""}`} style={{ left: `${x}%`, top: `${y}%` }}>
      {nome}
    </span>
  </>
);
