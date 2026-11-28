import { cva, type VariantProps } from "class-variance-authority"

// Botões em pílula. Transições suaves de cor no hover e leve compressão
// no toque (97%). Alvo de toque mínimo de 44 px (contexto de produto,
// seção 7). <Button> é um <button> nativo: o do Base UI custava 17 KB de
// script inicial sem ganho. Para vínculos, use `buttonVariants` num <a>.
// Sem `cn` aqui, de propósito: este arquivo vai ao navegador, e o motor de
// fusão de classes custava ~9 ms de CPU na carga (180 ms com CPU 20×).
// `className` acrescenta layout (largura, margem); não sobrepõe variante.
// Da branchCto (fusão de 01/10): na ação principal, um brilho bronze a
// envolve no hover (sombra de 30 px), e o bronze clareia. A faixa de luz
// que atravessa a pílula (.vd-brilho, app/vidro.css) saiu da variante em
// 14/10 e vai por `className` só às ações que fecham a decisão: o
// "Escolher" do plano recomendado (`plano.destaque`, components/secoes/planos.tsx)
// e o envio pelo WhatsApp do montador (a mesma faixa em toda ação
// em bronze era a marca M7; pedido do usuário, 14/10: "parecendo que você
// está spamando os mesmos componentes"). Desde 16/10, toda "Montar
// orçamento" responde igual, com o hover do sistema: a da capa tinha a
// faixa e o ímã, e a do fim, as letras que rolam (o crítico de fora: a
// mesma ação de três jeitos na mesma página). O brilho e a faixa saíram em 03/10
// pela regra 3 das Diretrizes de Design Premium e voltaram no mesmo dia, a
// pedido do usuário: são parte da identidade do site. `translate` na transição serve
// ao botão magnético ([data-magnetico]: no Atlas, nenhum desde 16/10; a regra e a curva ficam no barbearia.css desde 16/10; o da barbearia
// tem classes próprias). `scale` também entra na
// transição: no Tailwind 4, `active:scale-*` escreve a propriedade
// `scale`, não `transform`, e sem ela na lista o botão estalava para 97% e
// voltava, sem passagem (corrigido em 01/10).
// Desabilitado: o apagado vem da base (app/globals.css); o cursor de "não
// permitido" é repetido aqui porque o `cursor-pointer` do utilitário vence
// a base; e o hover não responde (`not-disabled:`; a faixa de luz não vai
// a <button>: as ações que a levam são vínculos). Até 03/10,
// opacidade 50% e pointer-events: none, que escondia o cursor.
// Na mesa, desde 19.11.2026 (a tela 11; o contrato da construção, seção 4.15), só em lg: só o transform anima, em
// 160 ms; a pílula em bronze passa ao bronze claro e sobe 1 px no ponteiro, sem o brilho; a navy, à meia-luz; a de
// contorno, à névoa; no toque, 0,97; com movimento reduzido, nem transição nem transform. Os tamanhos da mesa
// (mesa-18, mesa-17 e chamada) guardam as classes de hoje fora dela, e o `className` não sobrepõe a variante.
// Desde 22.11.2026, os hovers refinados (app/movimento.css), por `className`, só com ponteiro fino: `hv-botao` na
// pílula (a luz acende por dentro, sem subir nem trocar o fundo; `hv-rolo` no rótulo da ação de decisão) e `hv-vinc`
// no vínculo (o traço que se desenha sob o texto em `hv-tx`). O cabeçalho, a Fundação e o montador ficam sem eles.
// No celular, desde a parte E (24.11.2026; os críticos de fora), o toque responde em 100 ms (`max-lg:active:duration-100`);
// a volta, em 300.
// Com a letra grande (a janela abaixo de 20em, que na letra normal só seria abaixo de 320 px), o rótulo quebra a linha e o
// botão se prende à coluna (Q16; a parte BU, 28.11.2026): a 200% e 390 px, o rótulo sem quebra alargava os cartões de
// /planos além da tela. Na letra normal, de 320 px para cima, nada muda.
// Nas cores forçadas, o fundo some: as pílulas cheias ganham a borda do sistema para continuar com forma de botão (a
// parte AA, 25.11.2026; o crítico de qualidade).
const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap no-underline max-[20em]:max-w-full max-[20em]:text-center max-[20em]:whitespace-normal transition-[background-color,color,border-color,box-shadow,transform,translate,scale] duration-300 ease-atlas select-none active:scale-[0.97] max-lg:active:duration-100 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 lg:transition-[transform,translate,scale] lg:duration-160 lg:motion-reduce:transition-none lg:motion-reduce:active:scale-100",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground forced-colors:border not-disabled:hover:bg-primary-hover not-disabled:hover:shadow-[0_10px_30px_-10px_var(--primary)] lg:not-disabled:hover:shadow-none lg:not-disabled:hover:-translate-y-px lg:not-disabled:active:translate-y-0 lg:motion-reduce:not-disabled:hover:translate-y-0",
        secondary:
          "bg-secondary text-secondary-foreground forced-colors:border not-disabled:hover:bg-secondary/88 lg:font-medium lg:not-disabled:hover:bg-secondary-hover lg:not-disabled:hover:-translate-y-px lg:not-disabled:active:translate-y-0 lg:motion-reduce:not-disabled:hover:translate-y-0",
        // No ponteiro, na mesa, a névoa da rota (rota-a1.css, --a1-campo; a tela 11).
        outline:
          "border border-input bg-transparent text-foreground not-disabled:hover:border-foreground not-disabled:hover:bg-foreground/[0.05] lg:not-disabled:hover:border-input lg:not-disabled:hover:bg-[#f5f3f0] lg:not-disabled:hover:-translate-y-px lg:not-disabled:active:translate-y-0 lg:motion-reduce:not-disabled:hover:translate-y-0",
        vidro: "vd-vidro text-foreground forced-colors:border not-disabled:hover:bg-foreground/[0.08]",
        ghost: "text-muted-foreground not-disabled:hover:text-foreground",
        // Na mesa, o peso 500 das telas 04, 05, 06, 07 e 09 (e da 11), e o sublinhado só no ponteiro e no toque (o
        // no-underline da base o vencia, e o vínculo nunca se sublinhava).
        link: "vd-vinculo rounded-none px-0 active:scale-100 lg:rounded-full lg:font-medium lg:hover:underline lg:active:underline lg:active:scale-100",
      },
      // Texto na escala (regra 1): a ação comum e a do cabeçalho em
      // text-nota (14 px); a ação grande e o vínculo com seta, que andam
      // juntos (capa, fundação, chamada final, 404), em text-corpo (17 px).
      // Até 03/10, as medidas do site de 28/08: 15; 14,5; 16 e 16,5 px.
      // Alturas e recuos mantidos: 48 px (44 no cabeçalho, onde os 20 px
      // de lado fazem a ação concêntrica à pílula).
      size: {
        default: "min-h-12 px-6 py-3 text-nota",
        sm: "min-h-11 px-5 py-2 text-nota",
        lg: "min-h-12 px-7 py-3 text-corpo",
        link: "min-h-11 text-corpo",
        icon: "size-11",
        // A ação da capa e do Orçamento (52 px, 30 px de lado, 18 px), a da Fundação (52 px, 28 px, 17 px) e a do Fim
        // (54 px, 28 px, 18 px, peso 500): as telas 01, 05, 09 e 06. Fora da mesa, o tamanho lg de hoje.
        "mesa-18": "min-h-12 px-7 py-3 text-corpo lg:min-h-13 lg:px-7.5 lg:py-0 lg:text-corpo-mesa",
        "mesa-17": "min-h-12 px-7 py-3 text-corpo lg:min-h-13 lg:py-0",
        chamada: "min-h-12 px-7 py-3 text-corpo lg:min-h-13.5 lg:py-0 lg:text-corpo-mesa lg:font-medium",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  type = "button",
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>) {
  return (
    <button
      data-slot="button"
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  )
}

export { Button, buttonVariants }
