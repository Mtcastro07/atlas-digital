// lib/escala.ts — a escala tipográfica fixa da direção (producao/esteira/05-tipografia.md, seção 6.0): os oito papéis,
// calculados a partir do caráter da direção, do corpo e das duas larguras das telas-chave, pela conta do Utopia
// (https://utopia.fyi/). A direção preenche app/escala.ts; ferramentas/gerar-escala.mjs (npm run escala) grava
// app/escala.css com o que esta função calcula; testes/escala.test.ts confere a conta contra os valores da seção 6.0.
// Puro e sem dependência (roda no node:test e no gerador, com a remoção de tipos do Node). Desde 08.11.2026.

export type Carater = "sereno" | "editorial" | "expressivo" | "monumental";
export type Papel = "rotulo" | "legenda" | "corpo" | "lide" | "h3" | "h2" | "h1" | "display";
export type Par = { mesa: number; celular: number };

/** O que a direção escreve em app/escala.ts. Só o caráter é obrigatório; o resto tem o padrão da seção 6.0. */
export interface ConfigDaEscala {
  /** O caráter da direção (os adjetivos e o conceito; o style tile da rota escolhida). */
  carater: Carater;
  /** A razão do caráter, só para afinar, com o motivo no identidade.md (padrão: a tabela da seção 6.0, item 1). */
  razao?: Partial<Par>;
  /** O corpo, em px (padrão: 18 na mesa e 16 no celular; o celular nunca abaixo de 16). Da direção, numa faixa (desde
   *  10.11.2026): de 17 a 20 px na mesa e de 16 a 18 no celular; fora dela, aviso (seção 6.0, item 1). */
  corpo?: Partial<Par>;
  /** O degrau do h1, escolhido no espécime do caderno (desde 10.11.2026): o da tabela do caráter ou um vizinho (um acima ou
   *  um abaixo), com o h1 a 4 vezes o corpo ou mais na mesa. Atalho de `degraus.h1`, que vence se os dois vierem. */
  degrauH1?: Partial<Par>;
  /** As larguras das telas-chave, em px (padrão: 390 e 1440). */
  larguras?: Partial<Par>;
  /** O papel display, o evento de cartaz (padrão: sim). */
  display?: boolean;
  /** O degrau de um papel, para afinar (padrão: a tabela da seção 6.0, itens 1 e 3; o display, um acima do h1). */
  degraus?: Partial<Record<Papel, Partial<Par>>>;
  /** A entrelinha de cada papel, afinada no espécime da fonte (item 7). */
  entrelinha?: Partial<Record<Papel, number>>;
  /** O espaçamento entre letras de cada papel, em em (item 7). */
  espacamento?: Partial<Record<Papel, number>>;
  /** Os nomes antigos da base como apelidos dos papéis, para a peça anterior a 08.11.2026 que ainda os use (padrão: sim). */
  apelidos?: boolean;
  /** Tira os tamanhos de fábrica do Tailwind (text-xs a text-9xl), para nenhum tamanho escapar da escala (padrão: sim). */
  soAEscala?: boolean;
}

export const PAPEIS: readonly Papel[] = ["rotulo", "legenda", "corpo", "lide", "h3", "h2", "h1", "display"];

/** A tabela da seção 6.0, item 1 (o h2 e o h3 do item 3). O display é sempre um degrau acima do h1. */
export const CARATERES: Record<Carater, { nome: string; razao: Par; h1: Par; h2: Par }> = {
  sereno: { nome: "Sereno", razao: { mesa: 1.25, celular: 1.2 }, h1: { mesa: 7, celular: 7 }, h2: { mesa: 4, celular: 4 } },
  editorial: { nome: "Editorial", razao: { mesa: 1.333, celular: 1.2 }, h1: { mesa: 6, celular: 6 }, h2: { mesa: 4, celular: 4 } },
  expressivo: { nome: "Expressivo", razao: { mesa: 1.5, celular: 1.25 }, h1: { mesa: 4, celular: 5 }, h2: { mesa: 3, celular: 3 } },
  monumental: { nome: "Monumental", razao: { mesa: 1.618, celular: 1.333 }, h1: { mesa: 4, celular: 4 }, h2: { mesa: 3, celular: 3 } },
};
const DEGRAUS_FIXOS: Partial<Record<Papel, number>> = { h3: 2, lide: 1, corpo: 0, legenda: -1, rotulo: -1 };
/** O piso da legenda e do rótulo (item 3): 13 px na mesa e 12 no celular. */
export const PISO: Par = { mesa: 13, celular: 12 };
/** O máximo de cada clamp() sobre o mínimo (seção 6.4: o zoom do WCAG 1.4.4, lei). */
export const TETO_DA_FAIXA = 2.5;
/** O h1 do celular nunca abaixo disto (item 2). */
export const H1_MINIMO_NO_CELULAR = 40;
/** A faixa do corpo da direção, em px (seção 6.0, item 1; desde 10.11.2026). */
export const FAIXA_DO_CORPO: Record<keyof Par, [number, number]> = { mesa: [17, 20], celular: [16, 18] };
/** O salto mínimo entre títulos vizinhos (h1 e h2; h2 e h3), item 3. */
export const SALTO_MINIMO: Par = { mesa: 1.25, celular: 1.2 };

/** Os padrões do item 7, no meio de cada faixa. A legenda e o rótulo têm o mesmo degrau e, por padrão, a mesma
 *  entrelinha (1,4, onde as duas faixas se encontram): com o mesmo tamanho, a conferência da escala não os distingue. */
export const ENTRELINHA_PADRAO: Record<Papel, number> = { display: 0.95, h1: 1, h2: 1.08, h3: 1.2, lide: 1.4, corpo: 1.6, legenda: 1.4, rotulo: 1.4 };
export const ESPACAMENTO_PADRAO: Record<Papel, number> = { display: -0.035, h1: -0.03, h2: -0.02, h3: -0.01, lide: 0, corpo: 0, legenda: 0, rotulo: 0 };
/** As faixas do item 7. O rótulo: 0, ou de +0,04 a +0,08 em, só em caixa-alta curta. */
export const FAIXA_DA_ENTRELINHA: Record<Papel, [number, number]> = {
  display: [0.9, 1], h1: [0.95, 1.05], h2: [1.05, 1.15], h3: [1.15, 1.3], lide: [1.35, 1.45], corpo: [1.5, 1.65], legenda: [1.4, 1.5], rotulo: [1.2, 1.4],
};
export const FAIXA_DO_ESPACAMENTO: Record<Papel, [number, number]> = {
  display: [-0.04, -0.03], h1: [-0.035, -0.02], h2: [-0.025, -0.015], h3: [-0.015, -0.01], lide: [-0.005, 0], corpo: [-0.01, 0.01], legenda: [0, 0.01], rotulo: [0.04, 0.08],
};

/** Os nomes antigos da base (até 08.11.2026) e o papel de que cada um é apelido. */
export const APELIDOS: Record<string, Papel> = { nota: "legenda", destaque: "lide", numero: "h3", titulo: "h2" };

export interface PapelCalculado {
  papel: Papel;
  degrau: Par;
  /** O tamanho em px, na largura do celular e na da mesa. */
  px: Par;
  /** O valor do token: um clamp() entre as duas larguras, ou um rem fixo. */
  valor: string;
  entrelinha: number;
  espacamento: number;
  /** O que a regra ajustou (o degrau que subiu, o piso). */
  ajustes: string[];
}

export interface EscalaCalculada {
  carater: Carater;
  nome: string;
  razao: Par;
  corpo: Par;
  larguras: Par;
  papeis: PapelCalculado[];
  apelidos: boolean;
  soAEscala: boolean;
  /** Ferem uma regra da seção 6.0: o gerador não grava. */
  erros: string[];
  /** Para olhar: podem ter motivo, escrito no identidade.md. */
  avisos: string[];
}

const arredondar = (n: number) => String(+n.toFixed(4));
const NA: Record<keyof Par, string> = { mesa: "na mesa", celular: "no celular" };
const px = (n: number) => `${+n.toFixed(2)}`.replace(".", ",");

/** O clamp() do Utopia: o tamanho `a` na largura `l0` (o celular) e `b` na largura `l1` (a mesa), em rem e vw. */
export function clampFluido(a: number, b: number, l0: number, l1: number): string {
  if (Math.abs(a - b) < 0.005) return `${arredondar(a / 16)}rem`;
  const inclinacao = (b - a) / (l1 - l0);
  const intercepto = a - inclinacao * l0;
  const termo = `${arredondar(intercepto / 16)}rem ${inclinacao < 0 ? "-" : "+"} ${arredondar(Math.abs(inclinacao) * 100)}vw`;
  return `clamp(${arredondar(Math.min(a, b) / 16)}rem, ${termo}, ${arredondar(Math.max(a, b) / 16)}rem)`;
}

/** Os oito papéis da escala, a partir da configuração da direção, com os ajustes e as conferências da seção 6.0. */
export function calcularEscala(config: ConfigDaEscala): EscalaCalculada {
  const erros: string[] = [];
  const avisos: string[] = [];
  const base = CARATERES[config.carater];
  if (!base) throw new Error(`escala: caráter desconhecido "${config.carater}" (sereno, editorial, expressivo ou monumental)`);
  const razao: Par = { mesa: config.razao?.mesa ?? base.razao.mesa, celular: config.razao?.celular ?? base.razao.celular };
  const corpo: Par = { mesa: config.corpo?.mesa ?? 18, celular: config.corpo?.celular ?? 16 };
  const larguras: Par = { mesa: config.larguras?.mesa ?? 1440, celular: config.larguras?.celular ?? 390 };
  const comDisplay = config.display ?? true;

  if (razao.mesa !== base.razao.mesa || razao.celular !== base.razao.celular) {
    avisos.push(`a razão (${razao.mesa} na mesa, ${razao.celular} no celular) não é a do caráter ${base.nome} (${base.razao.mesa} e ${base.razao.celular}): escreva o motivo no identidade.md`);
  }
  if (!(razao.mesa > 1 && razao.celular > 1)) erros.push("a razão precisa ser maior que 1, na mesa e no celular");
  if (corpo.celular < 16) erros.push(`o corpo do celular a ${corpo.celular} px: nunca abaixo de 16 px (seção 6.0, item 3; seção 8)`);
  if (!(larguras.mesa > larguras.celular)) erros.push("a largura da mesa precisa ser maior que a do celular");

  // O corpo e o degrau do h1 são da direção, numa faixa (seção 6.0, item 1; desde 10.11.2026): fora dela, aviso, com o
  // motivo no identidade.md. A razão do h1 sobre o corpo continua na conferência da postura, abaixo.
  for (const onde of ["mesa", "celular"] as const) {
    const [min, max] = FAIXA_DO_CORPO[onde];
    if (corpo[onde] < min || corpo[onde] > max) avisos.push(`o corpo ${NA[onde]} a ${px(corpo[onde])} px, fora da faixa de ${min} a ${max} px (seção 6.0, item 1)`);
  }
  const h1Escolhido: Par = { mesa: config.degrauH1?.mesa ?? base.h1.mesa, celular: config.degrauH1?.celular ?? base.h1.celular };
  for (const onde of ["mesa", "celular"] as const) {
    const escolhido = config.degraus?.h1?.[onde] ?? h1Escolhido[onde];
    if (Math.abs(escolhido - base.h1[onde]) > 1) avisos.push(`o degrau do h1 ${NA[onde]}, ${escolhido}, longe do ${base.h1[onde]} do caráter ${base.nome}: o vizinho, um acima ou um abaixo (seção 6.0, item 1)`);
  }
  const degrausPadrao: Partial<Record<Papel, Par>> = { h1: h1Escolhido, h2: base.h2 };
  const calculados = new Map<Papel, PapelCalculado>();
  const ordem: Papel[] = ["corpo", "lide", "h3", "h2", "h1", "display", "legenda", "rotulo"];
  for (const papel of ordem) {
    if (papel === "display" && !comDisplay) continue;
    const ajustes: string[] = [];
    const fixo = DEGRAUS_FIXOS[papel];
    const h1 = calculados.get("h1");
    const padrao: Par = papel === "display" && h1 ? { mesa: h1.degrau.mesa + 1, celular: h1.degrau.celular + 1 } : (degrausPadrao[papel] ?? { mesa: fixo ?? 0, celular: fixo ?? 0 });
    const degrau: Par = { mesa: config.degraus?.[papel]?.mesa ?? padrao.mesa, celular: config.degraus?.[papel]?.celular ?? padrao.celular };
    const tamanho = (d: Par): Par => {
      let mesa = corpo.mesa * razao.mesa ** d.mesa;
      let celular = corpo.celular * razao.celular ** d.celular;
      if (papel === "legenda" || papel === "rotulo") {
        mesa = Math.max(mesa, PISO.mesa);
        celular = Math.max(celular, PISO.celular);
      }
      return { mesa, celular };
    };
    let t = tamanho(degrau);
    if ((papel === "legenda" || papel === "rotulo") && (t.mesa === PISO.mesa || t.celular === PISO.celular)) {
      ajustes.push(`o piso de ${PISO.mesa} px na mesa e ${PISO.celular} no celular`);
    }
    // Item 2: o h1 do celular abaixo de 40 px, ou a faixa acima de 2,5 vezes, sobe o papel um degrau no celular.
    for (let volta = 0; volta < 12; volta++) {
      const baixo = papel === "h1" && t.celular < H1_MINIMO_NO_CELULAR;
      const largo = Math.max(t.mesa, t.celular) / Math.min(t.mesa, t.celular) > TETO_DA_FAIXA && t.celular < t.mesa;
      if (!baixo && !largo) break;
      degrau.celular += 1;
      t = tamanho(degrau);
      ajustes.push(`o degrau do celular subiu para ${degrau.celular} (${baixo ? `o h1 abaixo de ${H1_MINIMO_NO_CELULAR} px` : `a faixa acima de ${TETO_DA_FAIXA} vezes`})`);
    }
    const entrelinha = config.entrelinha?.[papel] ?? ENTRELINHA_PADRAO[papel];
    const espacamento = config.espacamento?.[papel] ?? ESPACAMENTO_PADRAO[papel];
    const [eMin, eMax] = FAIXA_DA_ENTRELINHA[papel];
    if (entrelinha < eMin - 1e-9 || entrelinha > eMax + 1e-9) avisos.push(`a entrelinha do ${papel}, ${entrelinha}, fora da faixa ${eMin} a ${eMax} (item 7): confira no espécime e no teste do WCAG 1.4.12`);
    const [sMin, sMax] = FAIXA_DO_ESPACAMENTO[papel];
    const espacamentoNaFaixa = (papel === "rotulo" && espacamento === 0) || (espacamento >= sMin - 1e-9 && espacamento <= sMax + 1e-9);
    if (!espacamentoNaFaixa) avisos.push(`o espaçamento do ${papel}, ${espacamento} em, fora da faixa ${sMin} a ${sMax} em (item 7)`);
    calculados.set(papel, {
      papel, degrau, px: t, valor: clampFluido(t.celular, t.mesa, larguras.celular, larguras.mesa), entrelinha, espacamento, ajustes,
    });
  }

  const papeis = PAPEIS.filter((p) => calculados.has(p)).map((p) => calculados.get(p) as PapelCalculado);
  const de = (p: Papel) => calculados.get(p);
  // A ordem dos papéis: o rótulo e a legenda podem coincidir; dali para cima, cada papel maior que o de baixo.
  const subida: Papel[] = ["legenda", "corpo", "lide", "h3", "h2", "h1", ...(comDisplay ? (["display"] as Papel[]) : [])];
  for (let i = 1; i < subida.length; i++) {
    const [baixo, alto] = [de(subida[i - 1]), de(subida[i])];
    if (!baixo || !alto) continue;
    for (const onde of ["mesa", "celular"] as const) {
      if (!(alto.px[onde] > baixo.px[onde] + 0.01)) erros.push(`${NA[onde]}, o ${alto.papel} (${px(alto.px[onde])} px) não é maior que o ${baixo.papel} (${px(baixo.px[onde])} px)`);
    }
  }
  const rotulo = de("rotulo");
  const legenda = de("legenda");
  if (rotulo && legenda && (rotulo.px.mesa > legenda.px.mesa + 0.01 || rotulo.px.celular > legenda.px.celular + 0.01)) erros.push("o rótulo maior que a legenda");
  // O salto entre os títulos vizinhos (item 3).
  for (const [alto, baixo] of [["h1", "h2"], ["h2", "h3"]] as const) {
    const [a, b] = [de(alto), de(baixo)];
    if (!a || !b) continue;
    for (const onde of ["mesa", "celular"] as const) {
      const salto = a.px[onde] / b.px[onde];
      if (salto < SALTO_MINIMO[onde] - 1e-6) erros.push(`${NA[onde]}, o salto do ${baixo} ao ${alto} é ${salto.toFixed(3).replace(".", ",")}: o mínimo é ${String(SALTO_MINIMO[onde]).replace(".", ",")} (item 3)`);
    }
  }
  // As faixas e o h1 do celular, depois dos ajustes (só o degrau escrito à mão as fere).
  for (const p of papeis) {
    const faixa = Math.max(p.px.mesa, p.px.celular) / Math.min(p.px.mesa, p.px.celular);
    if (faixa > TETO_DA_FAIXA + 1e-6) erros.push(`a faixa do ${p.papel} vai a ${faixa.toFixed(2)} vezes: o teto é ${TETO_DA_FAIXA} (seção 6.4)`);
  }
  const h1 = de("h1");
  if (h1 && h1.px.celular < H1_MINIMO_NO_CELULAR) erros.push(`o h1 do celular a ${px(h1.px.celular)} px: o mínimo é ${H1_MINIMO_NO_CELULAR} (item 2)`);
  // A postura (seção 6.3): o h1 da capa com 4 vezes o corpo ou mais, na mesa.
  if (h1 && h1.px.mesa / corpo.mesa < 4) avisos.push(`o h1 da mesa tem ${(h1.px.mesa / corpo.mesa).toFixed(2)} vezes o corpo: abaixo de 4, a capa não se compromete (seção 6.3)`);

  return {
    carater: config.carater, nome: base.nome, razao, corpo, larguras, papeis,
    apelidos: config.apelidos ?? true, soAEscala: config.soAEscala ?? true, erros, avisos,
  };
}

const NOMES: Record<Papel, string> = {
  rotulo: "o rótulo", legenda: "a legenda", corpo: "o corpo", lide: "o lide", h3: "o h3", h2: "o h2", h1: "o h1", display: "o display",
};
const virgula = (n: number) => String(n).replace(".", ",");

/** O app/escala.css que a escala calculada gera: o bloco @theme dos papéis, com a tabela no comentário. */
export function cssDaEscala(e: EscalaCalculada): string {
  const linhas: string[] = [];
  const largura = (p: PapelCalculado) => `${px(p.px.celular)} → ${px(p.px.mesa)} px`;
  linhas.push(
    "/* app/escala.css — GERADO por ferramentas/gerar-escala.mjs a partir de app/escala.ts (npm run escala). Não edite à mão:",
    "   mude app/escala.ts e gere de novo; o prebuild e o npm run pronto recusam a folha que não confere com ele.",
    "   A escala fixa da direção (producao/esteira/05-tipografia.md, seção 6.0; producao/03-da-identidade-ao-codigo.md, seção 3):",
    `   o caráter ${e.nome}, a razão ${virgula(e.razao.mesa)} na mesa e ${virgula(e.razao.celular)} no celular, o corpo de ${virgula(e.corpo.mesa)} e ${virgula(e.corpo.celular)} px,`,
    `   fluida de ${e.larguras.celular} a ${e.larguras.mesa} px pela conta do Utopia. Um tamanho por papel; nenhum tamanho fora deles.`,
    "",
    "   Papel      Degrau (celular, mesa)   Celular → mesa",
  );
  for (const p of e.papeis) {
    linhas.push(`   ${p.papel.padEnd(10)} ${`${p.degrau.celular}, ${p.degrau.mesa}`.padEnd(24)} ${largura(p)}${p.ajustes.length ? ` (${p.ajustes.join("; ")})` : ""}`);
  }
  linhas.push("*/", "", "@theme {");
  if (e.soAEscala) {
    linhas.push(
      "  /* Os tamanhos de fábrica do Tailwind saem: text-sm, text-xl e afins não existem neste site (seção 6.0, item 8). */",
      "  " + ["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl", "8xl", "9xl"].map((n) => `--text-${n}: initial;`).join(" "),
      "",
    );
  }
  for (const p of e.papeis) {
    const extra = p.papel === "display" ? '; só com data-papel="display", no máximo um por página' : p.papel === "h1" ? `; ${(p.px.mesa / e.corpo.mesa).toFixed(1).replace(".", ",")} vezes o corpo na mesa` : "";
    linhas.push(`  --text-${p.papel}: ${p.valor}; /* ${NOMES[p.papel]}, degrau ${p.degrau.celular} e ${p.degrau.mesa}: ${largura(p)}${extra} */`);
    linhas.push(`  --text-${p.papel}--line-height: ${p.entrelinha};`);
    if (p.espacamento !== 0) linhas.push(`  --text-${p.papel}--letter-spacing: ${p.espacamento}em;`);
  }
  if (e.apelidos) {
    linhas.push(
      "",
      "  /* Os apelidos dos nomes antigos da base (até 08.11.2026: text-nota, text-destaque, text-numero, text-titulo), para",
      "     a peça ou a página anterior que ainda os use; a base e os módulos do kit já usam os papéis. Saem quando o site",
      "     não os usar mais (apelidos: false em app/escala.ts). O text-display antigo já é o papel display. */",
    );
    for (const [antigo, papel] of Object.entries(APELIDOS)) {
      const p = e.papeis.find((x) => x.papel === papel);
      if (!p) continue;
      linhas.push(`  --text-${antigo}: var(--text-${papel});`, `  --text-${antigo}--line-height: var(--text-${papel}--line-height);`);
      if (p.espacamento !== 0) linhas.push(`  --text-${antigo}--letter-spacing: var(--text-${papel}--letter-spacing);`);
    }
    if (!e.papeis.some((p) => p.papel === "display")) {
      linhas.push("  --text-display: var(--text-h1);", "  --text-display--line-height: var(--text-h1--line-height);");
    }
  }
  linhas.push("}", "");
  // Os degraus da razão, para a composição tipográfica (05-tipografia.md, seção 6.0, item 3, "A composição tipográfica";
  // desde 10.11.2026): o corpo vezes a razão elevada a n, inclusive os degraus que nenhum papel usa, até o maior papel.
  // Fora do @theme (não viram utilidade nem papel) e só dentro de data-papel="composicao": a conferir-escala os aceita ali,
  // e só ali.
  const topo = Math.max(...e.papeis.map((p) => p.degrau.mesa));
  linhas.push(
    "/* Os degraus da razão, só para a composição tipográfica (data-papel=\"composicao\", uma por cena): font-size: var(--degrau-5). */",
    ":root {",
  );
  for (let n = -1; n <= topo; n++) {
    const celular = e.corpo.celular * e.razao.celular ** n;
    const mesa = e.corpo.mesa * e.razao.mesa ** n;
    linhas.push(`  --degrau-${n < 0 ? `menos-${-n}` : n}: ${clampFluido(celular, mesa, e.larguras.celular, e.larguras.mesa)}; /* ${px(celular)} → ${px(mesa)} px */`);
  }
  linhas.push("}", "");
  return linhas.join("\n");
}
