import { EntradaDaPagina } from "@/components/ilhas/entrada-da-pagina";

// O template remonta a cada navegação (o layout, não): é aqui que a página entra. Desde 14.11.2026, pela entrada por
// CSS do kit (producao/esteira/13-tecnologia-e-estrutura.md, seção 3.7, regra 4), no lugar do <ViewTransition>, que
// reprova os 60 quadros no celular (15-desempenho.md, seção 5.15). Os sites de demonstração seguem com o deles.

export default function Modelo({ children }: { children: React.ReactNode }) {
  return <EntradaDaPagina>{children}</EntradaDaPagina>;
}
