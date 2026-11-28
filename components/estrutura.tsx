import { Lide, Titulo } from "@/components/tipografia";
import type { IdDaSecao } from "@/conteudo/site";
import { cn } from "@/lib/utils";

export type Tom = "escuro" | "claro" | "branco";

type SecaoProps = React.ComponentProps<"section"> & {
  id?: IdDaSecao;
  /** escuro: navy · claro: névoa neutra · branco: superfície limpa. */
  tom?: Tom;
  /** A fatia do mapa de Niterói por trás da seção, no celular (o início; app/globals.css, "O mapa de Niterói"). */
  mapa?: number;
};

/**
 * Faixa vertical da página, com o tom definido por data-tom. Respiro de 96
 * px no celular e 144 px no computador, em cima e embaixo; duas seções
 * seguidas no mesmo tom não somam os dois respiros — a segunda começa sem
 * o de cima (app/globals.css). Assim, todo intervalo entre dois conteúdos
 * no mesmo tom mede o mesmo em todo o site (padronizado em 03/10).
 */
export function Secao({ tom = "escuro", className, mapa, children, ...props }: SecaoProps) {
  return (
    <section data-tom={tom} className={cn("relative py-24 md:py-36", className)} {...props}>
      {children}
      {mapa && <div aria-hidden="true" data-fatia={mapa} />}
    </section>
  );
}

/**
 * Coluna central com largura máxima e margem lateral: 24 px no celular, 40
 * px a partir de 768 px. Até 03/10, 22 px no celular, fora da escala de 4
 * px (regra 2); a margem das galerias de deslizar acompanha
 * (--galeria-margem, app/vidro.css). Desde 14.11.2026, nunca menos que a
 * área segura dos lados: com viewportFit: "cover" (app/layout.tsx), o
 * celular com recorte, na horizontal, punha o texto sob o recorte
 * (13-tecnologia-e-estrutura.md, seção 6).
 */
export function Envelope({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-pagina pr-[max(1.5rem,env(safe-area-inset-right))] pl-[max(1.5rem,env(safe-area-inset-left))] md:pr-[max(2.5rem,env(safe-area-inset-right))] md:pl-[max(2.5rem,env(safe-area-inset-left))]",
        className
      )}
      {...props}
    />
  );
}

type AberturaProps = {
  titulo: readonly string[];
  lide?: string;
  className?: string;
  children?: React.ReactNode;
  /** Na margem: o título à esquerda, na largura toda, e o lide embaixo dele, a partir de 1024 px na metade da direita. */
  margem?: boolean;
};

/**
 * Abertura de seção: título e lide centrados, com respiro abaixo. Sem
 * largura máxima no bloco: as linhas do título são as de `conteudo/` e
 * só quebram se não couberem na coluna; o lide limita a própria medida.
 * `margem` (desde 14/10): a mesma abertura alinhada à esquerda, com o lide
 * embaixo, deslocado para a metade da direita (lado a lado, a linha "uma
 * exigência própria.", de 662 px, não cabia na coluna do título). O
 * cabeçalho centrado estava em 11 das 14 seções, e
 * duas cenas seguidas mudavam só a peça (o crítico de fora, 14/10; a regra
 * de 19-o-padrao-atlas.md, seção 4.3: duas de quatro coisas mudam). Vai
 * nas portas (entre a fundação e a chamada final, as duas centradas). De
 * 14 a 16/10, também na vitrine, quando os públicos de cima eram blocos
 * centrados; desde 16/10, os públicos são linhas na margem, e a vitrine
 * volta ao centro.
 */
export function Abertura({ titulo, lide, className, children, margem = false }: AberturaProps) {
  if (margem)
    return (
      <div className={cn("grid gap-8 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-10", className)}>
        <Titulo linhas={titulo} className="lg:col-span-12" />
        {lide && <Lide className="lg:col-span-6 lg:col-start-7">{lide}</Lide>}
        {children}
      </div>
    );
  // Abaixo de 768 px, à esquerda, como as aberturas das páginas (a parte E, 24.11.2026: centrado, o título e o lide de
  // /planos davam quatro linhas cada).
  return (
    <div className={cn("md:text-center", className)}>
      <Titulo linhas={titulo} className="md:mx-auto" />
      {lide && <Lide className="mt-8 md:mx-auto">{lide}</Lide>}
      {children}
    </div>
  );
}

/**
 * Orbe de luz do bloco com .vd-luz: segue o ponteiro, movido pela ilha
 * LuzDoCursor (components/ilhas/luz-do-cursor.tsx). Decorativo.
 */
export function Orbe() {
  return <span aria-hidden="true" className="vd-orbe" />;
}
