import { metadadosDaPagina } from "@/components/demos/nutricao/metadados";
import { AcaoWhatsApp, DESENHOS, EmLinhas, Fio, NovaAba, saida } from "@/components/demos/nutricao/pecas";
import { Rodape } from "@/components/demos/nutricao/rodape";
import { consultorio } from "@/conteudo/demos/nutricao";

export const metadata = metadadosDaPagina("consultorio");

// O Consultório: a abertura da tela aprovada (telas.html, "consultorio-abertura": a imagem como título, o caminho
// desenhado do Campo de São Bento à sala, na metade direita). O desenho com a sala refeita (D13, condição 1: o prédio à
// beira da rua no lugar do quadrado com o anel; direcao/demos/nutricao/ferramentas/gerar-desenhos-n6.mjs). Os rótulos do
// mapa em porcentagem da caixa de 810 × 804 (na mesa, os px da tela). O texto vem antes do desenho na ordem de leitura (o
// h1 primeiro); na tela, o lugar de cada um é o mesmo. Embaixo da abertura, o que a tela não desenha (N6, composto no
// sistema da tela): como chegar, no talão de Valores (o fio em cima de cada linha), o formato, o prazo e a ação.
// (N6, 10.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real.)
// N7 (11.12.2026), o celular pela tela aprovada (D16, a escolha C, composta como em Valores: direcao/demos/nutricao/
// celular-consultorio.html sem a ação no cabeçalho, e a ação só do celular embaixo do lide, antes do endereço): o caminho
// logo abaixo do endereço, em sangria dos dois lados (454 × 450), com os fios e os rótulos da tela do celular. O ponto do
// fio da sala, DENTRO do prédio (a tela o punha na calçada, 40 × 30 unidades ao lado: "o ponto sempre dentro da parte").
// N8 (D18, item 8; D17, itens 3 e 4): o desenho num <picture> (sem fonte alternativa), para o servidor não anunciar o
// pré-carregamento dele às outras páginas, que o recebiam pelo pré-carregamento da navegação e não o usavam (o aviso no
// console); aqui ele continua no HTML, com a prioridade alta. E o título de "Como chegar" com a âncora da tela do celular.
// D22, item 2 (11.12.2026): o horário com os algarismos tabulares, a classe do preço. O item 4, a medida do formato na mesa,
// fica em nutricao.css.

// Na mesa, os rótulos com fio presos pelo fim (onde terminam na tela, a 284,9 e a 496,3 px), para o fio não entrar neles
// quando o desenho encolhe abaixo de 1440 px; a nota da escala, pelo começo. No celular, as posições da tela do celular
// (em % da caixa; `esq`, o rótulo à esquerda do ponto), pelo meio da linha.
const ROTULOS: { texto: string; y: number; x?: number; fim?: number; celular: { x: number; y: number; esq?: boolean } }[] = [
  { texto: consultorio.caminho.campo, fim: 284.9, y: 62, celular: { x: 44.4, y: 9.9 } },
  { texto: consultorio.caminho.sala, fim: 496.3, y: 714, celular: { x: 70.4, y: 83.6, esq: true } },
  { texto: consultorio.caminho.escala, x: 126, y: 762, celular: { x: 13, y: 92 } },
];
const pct = (v: number, total: number) => `${+((v / total) * 100).toFixed(4)}%`;
const posicao = (r: (typeof ROTULOS)[number]) =>
  ({
    "--mesa-x": r.fim === undefined ? pct(r.x ?? 0, 810) : "auto",
    "--mesa-fim": r.fim === undefined ? "auto" : pct(810 - r.fim, 810),
    "--mesa-y": pct(r.y, 804),
    "--celular-x": `${r.celular.x}%`,
    "--celular-y": `${r.celular.y}%`,
  }) as React.CSSProperties;

export default function PaginaDoConsultorio() {
  return (
    <>
      <main id="conteudo" tabIndex={-1} data-displays="0">
        <section className="secao-cena consultorio-abertura grade" data-ancora="consultorio-cena-1" data-abertura="imagem">
          <div className="consultorio-texto">
            <h1 data-ancora="consultorio-titulo">
              <EmLinhas linhas={consultorio.titulo} />
            </h1>
            <p className="t-lide" data-ancora="consultorio-lide">
              {consultorio.lide}
            </p>
            <div className="acao-da-abertura so-celular" data-ancora="consultorio-acao-abertura">
              <AcaoWhatsApp faca />
            </div>
            <p className="t-corpo endereco" data-ancora="consultorio-endereco">
              {consultorio.endereco[0]}
              <br />
              {consultorio.endereco[1]}
            </p>
            <p className="t-corpo horario tabular" data-ancora="consultorio-horario">
              {consultorio.horario[0]}
              <br />
              {consultorio.horario[1]}
            </p>
            <p className="t-corpo mapa" data-ancora="consultorio-mapa">
              <a className="ligacao" href={consultorio.mapa.vinculo} {...saida}>
                {consultorio.mapa.rotulo}
                <NovaAba />
              </a>
            </p>
          </div>
          <figure className="caminho" data-ancora="consultorio-caminho" data-quebra="o caminho desenhado ocupa a metade direita, de cima a baixo, e sangra">
            <picture className="sem-pre-carga">
              <img src={`${DESENHOS}/consultorio-caminho.svg`} alt="" width={810} height={804} fetchPriority="high" />
            </picture>
            <Fio
              className="fios fio-de-chamada so-mesa"
              viewBox="0 0 810 804"
              chamadas={[
                { d: "M310,72 H330 L300,196", ponto: [300, 196] },
                { d: "M536,724 H556 L602,588", ponto: [602, 588] },
              ]}
            />
            <Fio
              className="fios fio-de-chamada so-celular"
              viewBox="0 0 810 804"
              esticado
              raio={5.4}
              chamadas={[
                { d: "M300,196 L330,96 H352", ponto: [300, 196] },
                { d: "M605,566 L600,690 H576", ponto: [605, 566] },
              ]}
            />
            <figcaption>
              {ROTULOS.map((r) => (
                <p key={r.texto} className={`t-legenda rotulo-do-mapa${r.celular.esq ? " esq" : ""}`} style={posicao(r)}>
                  {r.texto}
                </p>
              ))}
            </figcaption>
          </figure>
        </section>
        <section className="secao-cena consultorio-chegar grade" aria-labelledby="como-chegar" data-ancora="consultorio-chegar">
          <h2 id="como-chegar" className="t-h2" data-ancora="consultorio-chegar-titulo">
            {consultorio.comoChegar.titulo}
          </h2>
          <dl className="modos">
            {consultorio.comoChegar.itens.map((m) => (
              <div key={m.id} className="modo">
                <dt className="t-h3">{m.modo}</dt>
                <dd className="t-corpo">{m.texto}</dd>
              </div>
            ))}
          </dl>
          <div className="depois-dos-modos">
            <p className="t-corpo">{consultorio.formato}</p>
            <p className="t-corpo">{consultorio.prazo}</p>
            <AcaoWhatsApp ancora="consultorio-acao" />
          </div>
        </section>
      </main>
      <Rodape atual="consultorio" />
    </>
  );
}
