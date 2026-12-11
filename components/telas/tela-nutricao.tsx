import localFont from "next/font/local";

import { fonteDeCartazDaNutricao } from "@/components/nichos/fontes";
import { MolduraDeTela } from "@/components/telas/moldura";
import { nutricao } from "@/conteudo/nichos";

// Tela B: o site da Nutrição Icaraí no celular, a demo nova ("O alimento inteiro", app/demos/nutricao; D20, item 8,
// 11.12.2026; agente construtor, a pedido do condutor simulado, no papel de Matheus Castro Oliveira de Luna Garcia; a
// ratificar pelo condutor real). Uma miniatura fiel das telas do celular aprovadas
// (material/demos/nutricao/painel/site-n9/telas-aprovadas/celular-*.png), sem desenho novo: as peças da demo, nas medidas
// dela a 390 px, juntas numa tela só. O cabeçalho (a placa com o CRN e as três páginas); o h1 da capa com a beterraba
// cortada (as camadas do desenho do celular, na pose aberta, como <img>); a ação do WhatsApp; as três refeições do plano
// em repouso (laranja, abóbora e couve no fio, com a legenda "Desenho" e a ressalva da norma); o consultório (o caminho
// desenhado, o endereço e o formato). Sem preço: o valor só na página Valores (CFN 599/2018, art. 57; D2).
// As cores vêm do tom `nutricao` (app/nichos.css), que leva os valores dos tokens de app/demos/nutricao/nutricao.css; as
// letras, as do acervo, as mesmas da demo: a Fraunces de cartaz (144, 400; components/nichos/fontes.ts) no nome e no
// título e a Newsreader de texto (components/demos/fontes/) no resto. Sem pré-carga: a tela só existe na rota de
// ferramenta (app/ferramentas/telas/[tela]), que a fotografa.
// data-alvo="n" marca o elemento que a nota n aponta (o marcador cai no canto superior direito, que fica livre); a
// ferramenta de captura mede a posição.

/** A Newsreader de texto, do acervo (SIL Open Font License 1.1; components/demos/fontes/OFL-newsreader.txt). */
const textoDaTela = localFont({
  src: [
    { path: "../demos/fontes/newsreader-texto.woff2", weight: "400 600", style: "normal" },
    { path: "../demos/fontes/newsreader-texto-italico.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-tela-texto",
  display: "swap",
  preload: false,
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const DESENHOS = "/demos/nutricao/desenhos";
const TITULO = "font-[family-name:var(--font-exibicao)] font-normal";
const LEGENDA = "text-[13.33px] leading-[1.42] tracking-[0.004em] italic text-muted-foreground";

/** As camadas de cada metade da beterraba (app/demos/nutricao/page.tsx, CAMADAS): a base, os anéis e o brilho. */
const CAMADAS = ["base", "aneis-fora", "aneis-meio", "aneis-dentro", "brilho"] as const;

/**
 * A beterraba cortada da capa do celular, na pose aberta (app/demos/nutricao/nutricao.css, seção 8, "Cena 1"): a caixa de
 * 340 × 372, as duas metades giradas em torno do centro do corte, a caixa que recorta embaixo. `escala` a reduz inteira.
 */
function BeterrabaCortada({ escala, className }: { escala: number; className: string }) {
  const metades = [
    { n: 1, pose: "translate(-21.03px, -21.03px) rotate(-5deg)" },
    { n: 2, pose: "translate(27.5px, 35.58px) rotate(4deg)" },
  ];
  return (
    <div aria-hidden="true" className={className} style={{ width: 340 * escala, height: 372 * escala }}>
      <div className="relative h-[372px] w-[340px] origin-top-left overflow-clip" style={{ transform: `scale(${escala})` }}>
        {metades.map(({ n, pose }) => (
          <div key={n} className="absolute inset-0" style={{ transformOrigin: "226.6px 194.1px", transform: pose }}>
            {CAMADAS.map((camada) => (
              <img key={camada} src={`${DESENHOS}/celular-metade-${n}-${camada}.svg`} alt="" width={340} height={372} className="absolute top-0 left-0 h-[372px] w-[340px] max-w-none" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** O fio de chamada da demo: a linha de 1 px no vinho, o halo claro por baixo e o ponto de 3 px na ponta. */
function FioDeChamada({ d, ponto, viewBox, className }: { d: string; ponto: [number, number]; viewBox: string; className: string }) {
  return (
    <svg aria-hidden="true" viewBox={viewBox} className={className} fill="none">
      <path d={d} stroke="var(--background)" strokeWidth="3" />
      <path d={d} stroke="var(--foreground)" strokeWidth="1" />
      <circle cx={ponto[0]} cy={ponto[1]} r="3" fill="var(--foreground)" stroke="var(--background)" strokeWidth="1.5" />
    </svg>
  );
}

export function TelaNutricao() {
  const { tela } = nutricao;
  const { separador, fim } = tela.partes;

  return (
    <MolduraDeTela tom="nutricao" fonte={`${textoDaTela.variable} ${fonteDeCartazDaNutricao.variable}`}>
      <div className="relative flex flex-1 flex-col font-[family-name:var(--font-tela-texto)] text-[16px] leading-[1.6]">
        {/* O cabeçalho do celular: a placa (o nome e quem atende, com o CRN) e as três páginas numa linha, sem "Menu". */}
        <header className="relative z-[2] flex-none px-5">
          <div data-alvo="1" className="flex h-[58px] flex-col justify-center gap-[2px]">
            <span className={`${TITULO} text-[19.2px] leading-[1.38] tracking-[-0.01em]`}>{nutricao.casa}</span>
            <span className="text-[13.33px] leading-[1.3]">{tela.credencial}</span>
          </div>
          <nav className="flex h-[48px] items-start justify-between">
            {tela.paginas.map((pagina, i) => (
              <span key={pagina} className="relative inline-flex min-h-[48px] items-center">
                {pagina}
                {i === 0 && <span className="absolute inset-x-0 bottom-[9px] h-px bg-current" />}
              </span>
            ))}
          </nav>
        </header>

        {/* A capa: o h1 na quebra desenhada; a beterraba cortada sangra à direita, com a legenda e o fio pela esquerda. */}
        <div className="relative flex-none px-5">
          <BeterrabaCortada escala={0.62} className="pointer-events-none absolute top-[-28px] right-[-39px] z-[1]" />
          <h1 className={`${TITULO} relative z-[2] mt-2 text-[47.78px] leading-[0.96] tracking-[-0.024em] [word-spacing:0.06em]`}>
            {tela.titulo.map((linha) => (
              <span key={linha} className="block">
                {linha}
              </span>
            ))}
          </h1>
          {/* A legenda numa linha, e o fio dela até a casca da metade de baixo, sem riscá-la (D10). */}
          <div className="relative z-[2] h-[52px]">
            <p className={`${LEGENDA} absolute top-[22px] left-0 whitespace-nowrap`}>{tela.legenda}</p>
            <FioDeChamada viewBox="0 0 96 12" d="M0,6 H76" ponto={[76, 6]} className="absolute top-[26px] left-[224px] h-[12px] w-[96px] overflow-visible" />
          </div>
          <span
            data-alvo="2"
            className="relative z-[2] mt-1 flex min-h-[52px] items-center justify-center gap-[14px] rounded-[6px] bg-primary px-[22px] text-[16px] font-medium text-primary-foreground"
          >
            {tela.acao}
            <svg viewBox="0 0 34 12" aria-hidden="true" className="h-3 w-[34px] flex-none">
              <path d="M0 6h32M27 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </span>
        </div>

        {/* O plano em repouso: cada refeição na linha escrita do plano (a opção da janela em destaque), o desenho no fio e
            a legenda embaixo dele; a ressalva da norma no fim. */}
        <div data-alvo="3" className="relative mx-5 mt-5 flex-none">
          {tela.refeicoes.map((refeicao) => (
            <div key={refeicao.id} className="relative h-[88px]">
              <div className="absolute top-0 left-0 z-[2] w-[250px]">
                <h3 className="font-[family-name:var(--font-tela-texto)] text-[23.04px] leading-[1.18] font-medium tracking-[-0.01em]">{refeicao.titulo}</h3>
                <p className="text-[16px] leading-[1.45] text-muted-foreground">
                  {refeicao.opcoes.map((opcao, j) => (
                    <span key={opcao}>
                      {j > 0 && separador}
                      <span className={j === 0 ? "font-semibold text-foreground" : undefined}>{opcao}</span>
                    </span>
                  ))}
                  {fim}
                </p>
              </div>
              <span aria-hidden="true" className="absolute top-[57px] right-[-20px] left-0 h-px bg-foreground" />
              <p className={`${LEGENDA} absolute top-[61px] left-0 z-[2]`}>{refeicao.legenda}</p>
              <img src={`${DESENHOS}/especime-${refeicao.desenho}.svg`} alt="" width={72} height={72} className="absolute top-[21px] left-[256px] z-[1] size-[72px] max-w-none" />
            </div>
          ))}
          <p className={`${LEGENDA} mt-1`}>{tela.ressalva}</p>
        </div>

        {/* O consultório: o título da página, o endereço e o formato; à direita, o caminho desenhado (o Campo de São Bento e
            a sala). */}
        <div data-alvo="4" className="relative mx-5 mt-auto mb-[22px] flex flex-none border-t border-foreground pt-2">
          <div className="min-w-0 flex-1">
            <p className={`${TITULO} text-[23px] leading-[1.18] tracking-[-0.01em]`}>{tela.local.titulo.join(" ")}</p>
            <p className="mt-1 text-[13.33px] leading-[1.3]">{tela.local.endereco}</p>
            <p className="text-[13.33px] leading-[1.3] text-muted-foreground">{tela.local.lugar.join(" ")}</p>
          </div>
          <img src={`${DESENHOS}/consultorio-caminho.svg`} alt="" width={810} height={804} className="h-[72px] w-[104px] max-w-none flex-none object-cover object-[30%_40%]" />
        </div>
      </div>
    </MolduraDeTela>
  );
}
