import { EntradaDaPagina } from "@/components/ilhas/demos/nutricao/entrada-da-pagina";

// O template remonta a cada navegação (o layout, não): o invólucro da página, que sai e entra pela troca de página
// aprovada (components/ilhas/demos/nutricao/cenas/troca.ts), e não pela transição do Atlas. (N6, 10.12.2026.)

export default function Modelo({ children }: { children: React.ReactNode }) {
  return <EntradaDaPagina>{children}</EntradaDaPagina>;
}
