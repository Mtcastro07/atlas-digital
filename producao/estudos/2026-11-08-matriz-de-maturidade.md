---
tipo: estudo
estado: historico
atualizado: 2026-11-08
descricao: "Objetivo. Medir quanto a esteira de produção leva um site ao nível dos melhores sites premiados, antes e depois da reforma pedida pelo condutor em 08.11.2026. O resultado é o percentual de melhora."
---

# A matriz de maturidade da esteira (08.11.2026)

**Objetivo.** Medir quanto a esteira de produção leva um site ao nível dos melhores sites premiados, antes e depois da
reforma pedida pelo condutor em 08.11.2026. O resultado é o percentual de melhora.

**O que o número é, e o que não é.** É um índice de cobertura: diz quanto a esteira manda fazer, e confere, o que os
melhores sites fazem. Não é uma previsão da nota do júri do Awwwards, que só um site pronto pode receber.

**Por que a matriz foi fixada antes.** Ela foi escrita antes de qualquer mudança no kit, para que a régua não se ajuste ao
resultado. As versões medidas são duas:
- **o kit de antes:** `producao/` no commit `aa82b25` (`git show aa82b25:producao/<arquivo>`);
- **o kit de depois:** a pasta `producao/` reformada.

## A escala de cada critério (de 0 a 4)

| Nota | O que significa |
|---|---|
| 0 | Ausente, ou o kit manda o contrário |
| 1 | Mencionado, sem regra que obrigue |
| 2 | Regra parcial: cobre parte do critério, ou com limites que o enfraquecem |
| 3 | Regra completa, sem conferência (nenhuma régua, teste, portão ou parada de aprovação a verifica) |
| 4 | Regra completa e conferida por régua, teste, portão ou parada de aprovação do condutor |

Toda nota cita a prova: o arquivo e a linha do kit. Sem prova, a nota é 0.

## Os vinte critérios e os pesos (somam 100)

### Design (35)

| N.º | Critério | Peso |
|---|---|---|
| 1 | A direção de arte visual como etapa principal, feita antes do código a partir do negócio, do público e do objetivo da marca, com telas desenhadas e aprovadas | 7 |
| 2 | As referências premiadas e o repertório de inspiração como fonte da direção | 5 |
| 3 | A cor: teoria, harmonia, papéis e proporção, e a adaptação de paletas oferecidas | 5 |
| 4 | A tipografia: escala fixa, com critérios ligados à direção | 4 |
| 5 | A grade, a composição e o ritmo de espaço | 5 |
| 6 | A qualidade de imagem: o recebimento dos originais, o portão de resolução e a densidade de tela | 5 |
| 7 | O acabamento e o detalhe: o que se espera de um site premiado, além da ausência de defeitos | 4 |

### Usabilidade (20)

| N.º | Critério | Peso |
|---|---|---|
| 8 | O público e as dores dele: a jornada e a conversão | 6 |
| 9 | A acessibilidade e o movimento reduzido | 5 |
| 10 | O desempenho, sem sacrificar a imagem | 4 |
| 11 | A mesa primeiro e o celular depois, no mesmo nível | 5 |

### Criatividade (20)

| N.º | Critério | Peso |
|---|---|---|
| 12 | A liberdade de técnica: a rolagem, o movimento, o 3D e as dependências | 6 |
| 13 | O anti-IA que substitui e enriquece, e não só retira | 6 |
| 14 | O repertório de recursos: ícones, ilustrações, fotos, movimento, 3D, mockups, fontes e paletas | 4 |
| 15 | O "menos é mais" bem-feito: a contenção com elevação da escala e do acabamento | 4 |

### Conteúdo (10)

| N.º | Critério | Peso |
|---|---|---|
| 16 | A voz, o objetivo da marca e o conteúdo do cliente | 5 |
| 17 | A conformidade legal e a privacidade | 5 |

### Condução e avaliação (15)

| N.º | Critério | Peso |
|---|---|---|
| 18 | Os críticos justos: a calibração, as capturas a dpr 2, a direção como referência fixa e a pergunta "o que acrescentar" | 6 |
| 19 | O modelo de condução: a ordem das etapas, e os alertas e as decisões de marca com o condutor | 5 |
| 20 | O júri do Awwwards como régua final das avaliações | 4 |

## O cálculo

- **O índice de uma versão:** Σ (peso × nota ÷ 4). Vai de 0 a 100.
- **A melhora em pontos:** o índice de depois menos o índice de antes.
- **A melhora relativa:** (depois − antes) ÷ antes × 100%.
- **Os avaliadores:** dois agentes independentes, que não conhecem as notas um do outro. Cada um pontua as duas versões.
- **O resultado:** a média dos dois. A diferença entre eles é registrada, e um critério em que discordam por mais de uma
  nota é relido e justificado no relatório.
