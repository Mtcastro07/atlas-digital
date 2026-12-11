import { metadadosDaPaginaLegal } from "@/components/demos/nutricao/metadados";
import { PaginaLegal } from "@/components/demos/nutricao/texto-legal";
import { avisoDePrivacidade } from "@/conteudo/demos/nutricao";

// O aviso de privacidade da Nutrição Icaraí (D20, item 7; producao/esteira/17-conformidade-e-normas.md, seção 3.3): o
// texto em conteudo/demos/nutricao.ts, na composição de Valores (components/demos/nutricao/texto-legal.tsx). Não conta no
// limite de três páginas; o vínculo fica no rodapé de toda página. (11.12.2026; agente construtor, a pedido do condutor
// simulado; a ratificar pelo condutor real.)

export const metadata = metadadosDaPaginaLegal("privacidade");

export default function PaginaDePrivacidade() {
  return <PaginaLegal id="privacidade" texto={avisoDePrivacidade} />;
}
