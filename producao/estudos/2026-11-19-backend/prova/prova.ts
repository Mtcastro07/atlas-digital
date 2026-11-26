export {};
// A prova do Prisma 7.10.1 nos dois bancos candidatos: a corrida do estoque, o pedido com vários itens, o webhook repetido
// e a chave de idempotência, a latência e a memória. Uso: npx tsx prova.ts mysql|postgresql
const banco = process.argv[2] as "mysql" | "postgresql";
const t0 = performance.now();
const { PrismaClient } = banco === "mysql" ? await import("./gerado/mysql/client.ts") : await import("./gerado/postgresql/client.ts");
let adapter: unknown;
if (banco === "mysql") {
  const { PrismaMariaDb } = await import("@prisma/adapter-mariadb");
  adapter = new PrismaMariaDb({ host: "127.0.0.1", port: 3317, user: "root", password: "prova", database: "prova", connectionLimit: 10, allowPublicKeyRetrieval: true });
} else {
  const { PrismaPg } = await import("@prisma/adapter-pg");
  adapter = new PrismaPg({ connectionString: "postgresql://postgres:prova@127.0.0.1:5437/prova", max: 10 });
}
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const db: any = new PrismaClient({ adapter });
await db.$queryRawUnsafe("SELECT 1");
const frio = performance.now() - t0;

const res: Array<[string, boolean, string]> = [];
const ok = (nome: string, cond: boolean, info = "") => (res.push([nome, cond, info]), console.log(cond ? "✓" : "✗", nome, info));
const codigo = (e: unknown) => (e as { code?: string })?.code ?? (e as Error)?.message?.slice(0, 60);
let seq = 0;
const chave = () => `${banco}-${process.pid}-${++seq}`;

async function limpar() {
  await db.itemDoPedido.deleteMany();
  await db.eventoDePagamento.deleteMany();
  await db.saida.deleteMany();
  await db.pedido.deleteMany();
  await db.produto.deleteMany();
}

// 1. A corrida ingênua: lê e grava o valor lido (o defeito clássico)
await limpar();
let p = await db.produto.create({ data: { sku: "A", estoque: 10 } });
let vendidos = 0;
await Promise.all(
  Array.from({ length: 50 }, async () => {
    const lido = await db.produto.findUnique({ where: { id: p.id } });
    if (lido.estoque < 1) return;
    await db.produto.update({ where: { id: p.id }, data: { estoque: lido.estoque - 1 } });
    await db.pedido.create({ data: { chave: chave() } });
    vendidos++;
  }),
);
let fim = await db.produto.findUnique({ where: { id: p.id } });
ok("ingênuo: ler e gravar vende mais que o estoque (o defeito aparece)", vendidos > 10, `${vendidos} vendidos de 10; sobra ${fim.estoque}`);

// 2. O decremento atômico com condição, na transação com o pedido
await limpar();
p = await db.produto.create({ data: { sku: "A", estoque: 10 } });
let aceitos = 0, esgotados = 0;
await Promise.all(
  Array.from({ length: 50 }, async () => {
    try {
      await db.$transaction(async (tx: any) => {
        const r = await tx.produto.updateMany({ where: { id: p.id, estoque: { gte: 1 } }, data: { estoque: { decrement: 1 } } });
        if (r.count === 0) throw new Error("ESGOTADO");
        await tx.pedido.create({ data: { chave: chave(), itens: { create: { produtoId: p.id, quantidade: 1 } } } });
        await tx.saida.create({ data: { tipo: "pedido.criado", carga: { produto: p.id } } });
      });
      aceitos++;
    } catch (e) {
      if ((e as Error).message === "ESGOTADO") esgotados++;
      else throw e;
    }
  }),
);
fim = await db.produto.findUnique({ where: { id: p.id } });
const pedidos = await db.pedido.count();
const saidas = await db.saida.count();
ok("atômico: 50 compras de 1 sobre estoque 10 → 10 aceitas, 40 esgotadas, estoque 0", aceitos === 10 && esgotados === 40 && fim.estoque === 0 && pedidos === 10, `${aceitos}/${esgotados}, estoque ${fim.estoque}, ${pedidos} pedidos`);
ok("outbox: uma saída por pedido, na mesma transação", saidas === 10, `${saidas} saídas`);

// 3. O controle otimista (campo de versão), com nova tentativa
await limpar();
p = await db.produto.create({ data: { sku: "A", estoque: 10 } });
let tentativas = 0, ganhos = 0;
await Promise.all(
  Array.from({ length: 30 }, async () => {
    for (let i = 0; i < 50; i++) {
      tentativas++;
      const lido = await db.produto.findUnique({ where: { id: p.id } });
      if (lido.estoque < 1) return;
      const r = await db.produto.updateMany({ where: { id: p.id, versao: lido.versao }, data: { estoque: lido.estoque - 1, versao: { increment: 1 } } });
      if (r.count === 1) return void ganhos++;
    }
  }),
);
fim = await db.produto.findUnique({ where: { id: p.id } });
ok("otimista: a versão impede a venda a mais", ganhos === 10 && fim.estoque === 0, `${ganhos} vendidos, ${tentativas} tentativas para 30 compradores`);

// 4. Vários itens: a ordem dos bloqueios (sem ordenar e ordenado), sem nova tentativa
async function pedidoDeItens(ids: number[], ordenar: boolean) {
  const lista = ordenar ? [...ids].sort((a, b) => a - b) : ids;
  await db.$transaction(async (tx: any) => {
    for (const id of lista) {
      const r = await tx.produto.updateMany({ where: { id, estoque: { gte: 1 } }, data: { estoque: { decrement: 1 } } });
      if (r.count === 0) throw new Error("ESGOTADO");
      await new Promise((r) => setTimeout(r, 3));
    }
    await tx.pedido.create({ data: { chave: chave() } });
  });
}
for (const ordenar of [false, true]) {
  await limpar();
  const a = await db.produto.create({ data: { sku: "A", estoque: 1000 } });
  const b = await db.produto.create({ data: { sku: "B", estoque: 1000 } });
  const erros: Record<string, number> = {};
  let feitos = 0;
  await Promise.all(
    Array.from({ length: 40 }, async (_, i) => {
      try {
        await pedidoDeItens(i % 2 ? [a.id, b.id] : [b.id, a.id], ordenar);
        feitos++;
      } catch (e) {
        const c = String(codigo(e));
        erros[c] = (erros[c] ?? 0) + 1;
      }
    }),
  );
  const ea = (await db.produto.findUnique({ where: { id: a.id } })).estoque;
  const eb = (await db.produto.findUnique({ where: { id: b.id } })).estoque;
  const coerente = ea === 1000 - feitos && eb === 1000 - feitos;
  if (ordenar) ok("vários itens, bloqueios na ordem do id: nenhum impasse", feitos === 40 && coerente, `${feitos} de 40; erros ${JSON.stringify(erros)}`);
  else ok("vários itens, sem ordenar: o impasse aparece (e o banco desfaz sem perder estoque)", feitos < 40 && coerente, `${feitos} de 40; erros ${JSON.stringify(erros)}; estoque coerente: ${coerente}`);
}

// 5. O webhook entregue 30 vezes ao mesmo tempo: aplicado uma vez
await limpar();
const pedido = await db.pedido.create({ data: { chave: chave() } });
let aplicados = 0, repetidos = 0;
await Promise.all(
  Array.from({ length: 30 }, async () => {
    try {
      await db.$transaction(async (tx: any) => {
        await tx.eventoDePagamento.create({ data: { provedor: "mp", idExterno: "pay_123", pedidoId: pedido.id } });
        await tx.pedido.update({ where: { id: pedido.id }, data: { estado: "pago" } });
        await tx.saida.create({ data: { tipo: "pedido.pago", carga: { pedido: pedido.id } } });
      });
      aplicados++;
    } catch (e) {
      if (codigo(e) === "P2002") repetidos++;
      else throw e;
    }
  }),
);
ok("webhook repetido: aplicado uma vez, 29 reconhecidos pela chave única (P2002)", aplicados === 1 && repetidos === 29 && (await db.saida.count()) === 1, `${aplicados} aplicado, ${repetidos} repetidos`);

// 6. A chave de idempotência do pedido (o botão clicado 20 vezes)
await limpar();
let criados = 0, devolvidos = 0;
await Promise.all(
  Array.from({ length: 20 }, async () => {
    try {
      await db.pedido.create({ data: { chave: "clique-unico" } });
      criados++;
    } catch (e) {
      if (codigo(e) === "P2002") devolvidos++;
      else throw e;
    }
  }),
);
ok("idempotência: 20 envios com a mesma chave → 1 pedido", criados === 1 && devolvidos === 19 && (await db.pedido.count()) === 1, `${criados} criado, ${devolvidos} devolvidos`);

// 7. A latência e a vazão do pedido atômico
await limpar();
p = await db.produto.create({ data: { sku: "A", estoque: 1_000_000 } });
const umPedido = (espera?: number) =>
  db.$transaction(async (tx: any) => {
    const r = await tx.produto.updateMany({ where: { id: p.id, estoque: { gte: 1 } }, data: { estoque: { decrement: 1 } } });
    if (r.count === 0) throw new Error("ESGOTADO");
    await tx.pedido.create({ data: { chave: chave(), itens: { create: { produtoId: p.id, quantidade: 1 } } } });
  }, espera ? { maxWait: espera, timeout: espera } : undefined);
for (let i = 0; i < 30; i++) await umPedido();
const tempos: number[] = [];
for (let i = 0; i < 300; i++) {
  const s = performance.now();
  await umPedido();
  tempos.push(performance.now() - s);
}
tempos.sort((a, b) => a - b);
const pct = (q: number) => tempos[Math.floor(q * (tempos.length - 1))].toFixed(1);
async function vazaoCom(espera?: number) {
  const s0 = performance.now();
  let fila = 0, falhas = 0;
  await Promise.all(Array.from({ length: 20 }, async () => { while (fila < 1000) { fila++; try { await umPedido(espera); } catch (e) { if (codigo(e) === "P2028") falhas++; else throw e; } } }));
  return { porSegundo: ((1000 - falhas) / ((performance.now() - s0) / 1000)).toFixed(0), falhas };
}
const padrao = await vazaoCom();
ok("o mesmo produto disputado por 20, com a espera padrão (maxWait 2 s): nenhuma transação recusada", padrao.falhas === 0, `${padrao.falhas} de 1000 recusadas (P2028), ${padrao.porSegundo} pedidos/s`);
const longa = await vazaoCom(10_000);
const vazao = longa.porSegundo;
ok("com maxWait e timeout de 10 s: nenhuma recusada", longa.falhas === 0, `${longa.falhas} de 1000`);
const mem = (process.memoryUsage().rss / 1048576).toFixed(0);
ok("latência e vazão (medidas, sem limite)", true, `p50 ${pct(0.5)} ms · p95 ${pct(0.95)} ms · ${vazao} pedidos/s com 20 em paralelo e 10 conexões · memória ${mem} MiB · primeira consulta ${frio.toFixed(0)} ms`);

await db.$disconnect();
console.log(`\n${banco}: ${res.filter((r) => r[1]).length} de ${res.length} aprovam`);
