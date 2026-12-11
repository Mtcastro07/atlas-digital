// O símbolo de acessibilidade da Nutrição Icaraí (Lei 13.146/2015, art. 63, § 1º: "símbolo de acessibilidade em
// destaque"; D20, item 7). Desenho próprio, no traço da demo (as peças em traço, como a meia beterraba da 404): o anel e a
// figura de braços abertos, a figura do símbolo da ONU, em uma tinta só (currentColor: no rodapé, o claro sobre o vinho,
// 12,4:1). Nada copiado de biblioteca de ícones. 24 px, nunca menos. A forma do símbolo, como no pet shop, fica com o
// advogado (producao/esteira/17-conformidade-e-normas.md, seção 3.3). (11.12.2026; agente construtor, a pedido do condutor
// simulado; a ratificar pelo condutor real.)

/** O símbolo, com o nome dado (role="img"): ele se lê sozinho, antes do vínculo "Acessibilidade", que se chama só pela
 *  palavra (conteudo/demos/nutricao.ts, `legais.simbolo`). */
export function SimboloDeAcessibilidade({ nome, className = "" }: { nome: string; className?: string }) {
  return (
    <svg className={`simbolo-de-acessibilidade ${className}`} viewBox="0 0 24 24" width={24} height={24} role="img" aria-label={nome} focusable="false">
      <circle cx="12" cy="12" r="10.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="6.75" r="1.7" fill="currentColor" />
      <path d="M6.6 9.7 Q12 11.5 17.4 9.7 M12 10.9 V14.3 M9.3 18.5 L12 14.3 L14.7 18.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
