---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "Cada item segue exatamente esta forma, porque os arquivos se juntam num PDF com o antes e o depois lado a lado."
---

# O modelo de cada correção (para os seis arquivos de `correcoes/`)

Cada item segue exatamente esta forma, porque os arquivos se juntam num PDF com o antes e o depois lado a lado. Não mude os títulos de nível 3 e 4 nem a ordem dos campos.

```
### <ID> · <título curto do limitante ou da lacuna>

- **Frente:** <direção e visual | movimento e técnica | processo e ferramentas> · **Gravidade:** <alta | média | baixa> · **Natureza:** <obrigação (lei, conselho, LGPD, WCAG, imagem, licença): contorna-se, não se afrouxa | escolha do Atlas>
- **Onde:** <arquivos e seções do kit que mudam, com o caminho a partir de producao/>

#### Antes
<O texto vigente do kit, citado literalmente entre aspas (até ~80 palavras; corte com [...]), ou "[lacuna: não existe]". Depois, numa frase, o efeito: o que isso impede ou atrasa na produção de um site de nível premiado.>

#### Depois
<A correção pronta para entrar no kit: o texto novo da regra, em português formal, como ficaria no documento, ou a peça, a ferramenta ou o modelo novos, com o caminho, o que fazem e como se usam. Seja concreto: valores, nomes de arquivo, o passo do roteiro. Uma correção por item, a melhor; se houver uma alternativa forte, uma linha "Alternativa:" no fim.>

- **Por que melhora:** <o efeito na produção (tempo, qualidade, risco) e o critério do júri que sobe (design, usabilidade, criatividade, conteúdo); os conceitos da esteira que a correção usa (o mundo da marca, as cenas, a estratégia de cor, a interface desenhada, o momento de cada página, a peça-assinatura, o menos é mais, a ficha da troca, a repetição como sistema, os tokens de movimento, os tipos de capa, o fundo com tarefa, etc.)>
- **Referência premiada:** <site, prêmio e data, endereço, e o que ele faz que a correção permite; [V] se conferido nesta pesquisa ou no estudo citado, [NV] se não. "—" se não couber>
- **Conformidade:** <o que continua protegido e como (a lei, a norma do CFN, a LGPD, a WCAG 2.2 AA, o movimento reduzido, o direito de imagem, a licença, nada inventado)>
- **Custo e risco:** <pequeno | médio | grande>; <o que depende de outro item (pelo ID)>; <o que se mede depois de aplicar>
- **Decisão de:** <o condutor | os sócios | Matheus Azevedo Abreu (jurídico)>
```

**Regras para quem escreve:**
- Leia o item no arquivo da frente (`../01-direcao-e-visual.md`, `../02-movimento-e-tecnica.md` ou `../03-processo-e-ferramentas.md`) e confira o "Antes" no próprio kit: a citação tem de ser do texto que está lá hoje.
- O que é obrigação legal ou ética não se afrouxa: contorna-se com técnica ou com documento (termo, parecer). A vedação de imagem de pessoa gerada por IA no site, a vedação de inventar fatos e a de alterar o rosto da cliente ficam.
- A pesquisa, quando o item ganha com ela, mira um site premiado (Awwwards, FWA, CSS Design Awards) ou uma fonte primária (documentação, norma). Antes, use o que o estudo de percepção premium (`../../2026-11-10-percepcao-premium/`) e o kit já trazem. Não contorne bloqueio de robô. Não invente números.
- Itens que se sobrepõem: a regra (D, T, P, F) diz o que muda na norma; a lacuna (LD, L, G) entrega a peça, a ferramenta ou o modelo. Remeta pelo ID em vez de repetir.
- A seção 11.8 de `qualidade/11-design-e-anti-ia.md` foi reescrita em 10.11.2026 (as metas por plano, a margem, o teto de rodadas e o cegamento). Leia-a antes de propor algo sobre o júri.
- Há dois sócios chamados Matheus: use o nome completo (Matheus Azevedo Abreu; Matheus Castro Oliveira de Luna Garcia).
