// components/ilhas/demos/nutricao/ambiente.ts — o que as ilhas da Nutrição Icaraí perguntam ao navegador antes de mover
// alguma coisa (N6, 10.12.2026; agente construtor). O movimento reduzido; a pausa da demo (html.ambiente-pausado: esta demo
// não tem o botão, porque nada nela passa de 5 s, mas respeita a classe, como a rolagem suave das demos); os tokens de
// movimento (app/demos/nutricao/nutricao.css), lidos do elemento.

export const reduzido = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const pausado = () => document.documentElement.classList.contains("ambiente-pausado");
export const token = (el: Element, nome: string) => getComputedStyle(el).getPropertyValue(nome).trim();
/** O elemento à vista no leiaute (a peça só da mesa some no celular, por display: none). */
export const desenhado = (el: Element) => el.getClientRects().length > 0;

/** Uma raiz de partitura feita à mão: cada seletor da cena aponta para os elementos dados (paraWaapi só pede isto). */
export const raizDe = (mapa: Record<string, Element | null | undefined>) => ({
  querySelectorAll: (seletor: string) => (mapa[seletor] ? [mapa[seletor]] : []),
});
