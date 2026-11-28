import { contato } from "@/conteudo/contato";
import { fundacaoNaConta, mensalidadeNaMensagem } from "@/conteudo/planos";
import { reais } from "@/lib/moeda";

/** Endereço wa.me com a mensagem já escrita. Nada passa por servidor. */
export function linkWhatsApp(mensagem?: string) {
  const base = `https://wa.me/${contato.whatsapp}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}

type Orcamento = {
  plano: string;
  modulos: string[];
  criacao: number;
  mensal: number;
  /** A criação na condição de fundação: o total, com a criação do plano pela metade (conteudo/planos.ts, criacaoNaFundacao). */
  fundacao: number;
};

/** Mensagem impessoal gerada pelo montador (contexto de produto, seção 2). */
export function mensagemDeOrcamento({ plano, modulos, criacao, mensal, fundacao }: Orcamento) {
  const partes = [`Orçamento composto no site. Plano ${plano}.`];
  if (modulos.length === 1) partes.push(`Módulo: ${modulos[0]}.`);
  if (modulos.length > 1) partes.push(`Módulos: ${modulos.join(" e ")}.`);
  // a mesma leitura do montador (a decisão 54, P1): o cheio riscado vira "de … por …", e as duas parcelas
  partes.push(`Criação: de ${reais(criacao)} por ${reais(fundacao)} na ${fundacaoNaConta.rotulo.toLowerCase()}, ${fundacaoNaConta.vaga}, em duas parcelas de ${reais(fundacao / 2)}.`);
  partes.push(`Mensalidade: ${reais(mensal)}, ${mensalidadeNaMensagem}.`);
  partes.push("Contato solicitado por esta mensagem.");
  return partes.join(" ");
}
