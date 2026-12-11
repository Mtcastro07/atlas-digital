// components/ilhas/demos/nutricao/cena.ts — a cópia de producao/base/lib/cena.ts (de 10.11.2026), sem mudar o que ela faz,
// para as partituras da Nutrição Icaraí (./cenas/). Por que cópia: o kit diz que a N6 importa o mesmo arquivo da N5, mas o
// repositório não tem lib/cena.ts nem lib/movimento.ts na raiz, producao/ fica fora do build e direcao/ fica fora do git
// (o atrito, na devolução da N6). Fica de fora só paraLinhaDoTempo (a do GSAP, que a demo não usa); as curvas, de
// producao/base/lib/movimento.ts, vêm junto, iguais (as mesmas de --mov-curva-* em app/demos/nutricao/nutricao.css).
// (10.12.2026; agente construtor, a pedido do condutor simulado; a ratificar pelo condutor real.)

/** As curvas da base, pelo papel (producao/base/lib/movimento.ts; 09-movimento.md, seção 3). */
export const curva = {
  entrada: [0.05, 0.7, 0.1, 1],
  entradaViva: [0.23, 1, 0.32, 1],
  saida: [0.3, 0, 0.8, 0.15],
  move: [0.2, 0, 0, 1],
  recolhe: [0.2, 0, 0, 1],
  moveLongo: [0.77, 0, 0.175, 1],
  folha: [0.32, 0.72, 0, 1],
  produtivo: [0.2, 0, 0.38, 0.9],
  expressivo: [0.4, 0.14, 0.3, 1],
} as const;

export type NomeDaCurva = keyof typeof curva;
export type Propriedade = "transform" | "opacity" | "clip-path" | "mask" | "filter";
/** Um quadro-chave da Web Animations API, só com as propriedades declaradas na batida. */
export type Quadro = Record<string, string | number>;

export type Batida = {
  /** O seletor, dentro da raiz da cena. */
  alvo: string;
  /** O início e a duração, em ms (no gatilho de rolagem, em milésimos do curso: 0 a 1000). */
  inicio: number;
  duracao: number;
  curva: "marca" | NomeDaCurva;
  propriedades: Propriedade[];
  /** Os quadros-chave, do primeiro ao último (dois ou mais). */
  quadros: Quadro[];
  /** Com movimento reduzido: "final" (o último quadro, sem tempo) ou "dissolve" (só a opacidade, até 150 ms). */
  reduzido: "final" | "dissolve";
};

export type Cena = {
  nome: string;
  gatilho: "carga" | "visivel" | "rolagem" | "presa" | "ponteiro";
  batidas: Batida[];
  /** O teto da cena inteira, em ms; sem ele, a abertura (1.400 ms) na carga e na entrada em tela. */
  teto?: number;
  /** O seletor do elemento do LCP, quando a cena o contém: ele nunca parte de opacidade 0. */
  lcp?: string;
};

/** Os tetos de partida (09, seção 2): a abertura da capa e a peça de interface declarada como cena. */
export const tetoDaCena = { abertura: 1400, interfaceMesa: 900, interfaceCelular: 700 } as const;
/** A dissolução do movimento reduzido (09, seção 2: "menos e mais suave, não zero"). */
export const DISSOLUCAO_REDUZIDA = 150;

const PROPRIEDADES: readonly Propriedade[] = ["transform", "opacity", "clip-path", "mask", "filter"];
/** As chaves de quadro que pertencem a cada propriedade declarada. */
const DONO: Record<string, Propriedade> = {
  transform: "transform",
  translate: "transform",
  rotate: "transform",
  scale: "transform",
  opacity: "opacity",
  clipPath: "clip-path",
  "clip-path": "clip-path",
  mask: "mask",
  maskPosition: "mask",
  maskSize: "mask",
  "mask-position": "mask",
  "mask-size": "mask",
  filter: "filter",
};
const CHAVES_DE_CONTROLE = new Set(["offset", "easing", "composite"]);

/** O fim da cena: a maior soma de início e duração. */
export const fimDaCena = (c: Cena) => Math.max(0, ...c.batidas.map((b) => b.inicio + b.duracao));

/** A curva em texto de CSS; a da marca vem do token (--cena-curva-marca) ou, sem ele, da expressiva. */
export const curvaEmCss = (nome: Batida["curva"], marca?: string) =>
  nome === "marca"
    ? marca?.trim() || `cubic-bezier(${curva.expressivo.join(", ")})`
    : `cubic-bezier(${curva[nome].join(", ")})`;

/** Os problemas da partitura; a lista vazia é a cena que se pode tocar. */
export function validarCena(c: Cena): string[] {
  const problemas: string[] = [];
  if (!c.batidas.length) problemas.push(`${c.nome}: a cena não tem batidas`);
  const temTempo = c.gatilho === "carga" || c.gatilho === "visivel";
  const teto = c.teto ?? (temTempo ? tetoDaCena.abertura : 1000);
  const fim = fimDaCena(c);
  if (fim > teto) problemas.push(`${c.nome}: a cena termina em ${fim} ms, acima do teto de ${teto} ms`);
  c.batidas.forEach((b, i) => {
    const qual = `${c.nome}, batida ${i + 1} (${b.alvo})`;
    if (!(b.inicio >= 0) || !(b.duracao > 0)) problemas.push(`${qual}: o início ou a duração inválidos`);
    if (b.curva !== "marca" && !(b.curva in curva)) problemas.push(`${qual}: a curva "${b.curva}" não é token`);
    if (b.reduzido !== "final" && b.reduzido !== "dissolve") problemas.push(`${qual}: o movimento reduzido não declarado`);
    for (const p of b.propriedades) if (!PROPRIEDADES.includes(p)) problemas.push(`${qual}: a propriedade "${p}" fora da lista`);
    if (!Array.isArray(b.quadros) || b.quadros.length < 2) problemas.push(`${qual}: são precisos dois quadros ou mais`);
    for (const q of b.quadros ?? [])
      for (const chave of Object.keys(q)) {
        if (CHAVES_DE_CONTROLE.has(chave)) continue;
        const dono = DONO[chave];
        if (!dono) problemas.push(`${qual}: "${chave}" refaz o leiaute ou não é das propriedades da cena`);
        else if (!b.propriedades.includes(dono)) problemas.push(`${qual}: "${chave}" anima sem estar em propriedades`);
      }
    if (c.lcp && b.alvo === c.lcp) {
      const primeiro = b.quadros?.[0];
      if (primeiro && Number(primeiro.opacity) === 0) problemas.push(`${qual}: o LCP parte de opacidade 0`);
      if (b.reduzido !== "final") problemas.push(`${qual}: o LCP, com movimento reduzido, fica no estado final`);
    }
  });
  return problemas;
}

type Tocavel = { animate(quadros: Keyframe[], opcoes: KeyframeAnimationOptions): Animation };
type Raiz = { querySelectorAll(seletor: string): ArrayLike<unknown> };

/**
 * Toca a cena pela Web Animations API, sem biblioteca. Devolve as animações (para pausar, terminar ou cancelar).
 * Com movimento reduzido, a batida "final" vai ao último quadro sem tempo, e a "dissolve" entra só pela opacidade.
 */
export function paraWaapi(
  c: Cena,
  raiz: Raiz,
  { reduzido, marca }: { reduzido?: boolean; marca?: string } = {},
): Animation[] {
  const doc = (globalThis as { document?: Document }).document;
  const semMovimento = reduzido ?? globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  const curvaDaMarca =
    marca ?? (doc ? getComputedStyle(doc.documentElement).getPropertyValue("--cena-curva-marca") : undefined);
  const animacoes: Animation[] = [];
  for (const b of c.batidas) {
    const alvos = Array.from(raiz.querySelectorAll(b.alvo)) as Tocavel[];
    for (const el of alvos) {
      if (semMovimento && b.reduzido === "final") {
        animacoes.push(el.animate([b.quadros[b.quadros.length - 1]], { duration: 0, fill: "both" }));
      } else if (semMovimento) {
        const ultimo = b.quadros[b.quadros.length - 1];
        animacoes.push(el.animate([{ ...ultimo, opacity: 0 }, ultimo], { duration: DISSOLUCAO_REDUZIDA, fill: "both" }));
      } else {
        animacoes.push(
          el.animate(b.quadros, {
            delay: b.inicio,
            duration: b.duracao,
            easing: curvaEmCss(b.curva, curvaDaMarca),
            fill: "both",
          }),
        );
      }
    }
  }
  return animacoes;
}
