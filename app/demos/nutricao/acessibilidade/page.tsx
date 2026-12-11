import { metadadosDaPaginaLegal } from "@/components/demos/nutricao/metadados";
import { PaginaLegal } from "@/components/demos/nutricao/texto-legal";
import { declaracaoDeAcessibilidade } from "@/conteudo/demos/nutricao";

// A declaração de acessibilidade da Nutrição Icaraí (D20, item 7; Lei 13.146/2015, art. 63; producao/esteira/
// 17-conformidade-e-normas.md, seção 3.3): o texto em conteudo/demos/nutricao.ts, na composição de Valores
// (components/demos/nutricao/texto-legal.tsx). Não conta no limite de três páginas; o vínculo, com o símbolo de
// acessibilidade, fica no rodapé de toda página. (11.12.2026; agente construtor, a pedido do condutor simulado; a
// ratificar pelo condutor real.)

export const metadata = metadadosDaPaginaLegal("acessibilidade");

export default function PaginaDeAcessibilidade() {
  return <PaginaLegal id="acessibilidade" texto={declaracaoDeAcessibilidade} />;
}
