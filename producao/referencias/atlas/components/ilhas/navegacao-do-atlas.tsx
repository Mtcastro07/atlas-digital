"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Item = { id: string; rotulo: string; caminho: string };

/**
 * O menu do cabeçalho, entre as páginas do site (desde 01/10 cada assunto
 * tem a sua): o item da página aberta fica marcado (aria-current e o traço
 * de bronze, que nos outros só se acende no hover). Desde 03/10, o hover é
 * mínimo (pedido do usuário): o texto clareia e o traço aparece por
 * opacidade, sem letras que rolam nem traço que corre. Fica no cabeçalho, no
 * layout: não remonta na troca de página. A marcação sai certa já do
 * servidor — o caminho de cada página é conhecido na compilação. Entre os
 * itens, 24 px (até 03/10, 26 px, fora da grade de 4 px); o texto, no
 * degrau de interface da escala (text-nota, 14 px). Na mesa, desde
 * 19.11.2026 (a tela 11; o contrato da construção, seções 4.13 e 4.15):
 * peso 400, na tinta apagada, e text-interface (15 px) a partir de 1280 px
 * (a 1024, os 15 px não cabem na pílula); no ponteiro, só a
 * cor, sem transição; no toque, a opacidade a 0,72 (160 ms); o traço de
 * 1,5 px só na página aberta; o anel do foco em pílula.
 */
export function NavegacaoDoAtlas({ itens }: { itens: Item[] }) {
  const caminho = usePathname();
  return (
    <nav aria-label="Páginas do site" className="hidden items-center gap-6 lg:flex xl:gap-[25px]">
      {itens.map((item) => (
        <Link
          key={item.id}
          href={item.caminho}
          aria-current={caminho === item.caminho ? "page" : undefined}
          className="relative flex min-h-11 min-w-11 items-center justify-center text-nota font-medium whitespace-nowrap text-foreground/75 no-underline transition-colors duration-300 ease-atlas after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:bg-accent after:opacity-0 after:transition-opacity after:duration-300 after:ease-atlas hover:text-foreground hover:after:opacity-100 aria-[current=page]:text-foreground aria-[current=page]:after:opacity-100 lg:rounded-full xl:text-interface lg:font-normal lg:text-muted-foreground lg:transition-opacity lg:duration-160 lg:after:bottom-0.5 lg:after:h-[1.5px] lg:after:rounded-[2px] lg:after:transition-none lg:hover:text-foreground lg:hover:after:opacity-0 lg:active:opacity-72 lg:aria-[current=page]:text-foreground lg:aria-[current=page]:after:opacity-100 lg:motion-reduce:transition-none"
        >
          {item.rotulo}{" "}
        </Link>
      ))}
    </nav>
  );
}
