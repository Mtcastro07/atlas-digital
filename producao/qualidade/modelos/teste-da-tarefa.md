<!--
Modelo: registros/teste-da-tarefa--<aaaa-mm-dd>.md, no repositório do cliente (desde 10.11.2026, pelo condutor, Matheus Castro Oliveira de Luna Garcia).
A conferência manual, item 9 (`producao/qualidade/14-ciclo-de-qa.md`, seção 4), antes da publicação. Apague este comentário ao copiar.
-->

# O teste da tarefa · <cliente> · <aaaa-mm-dd>

**Para que serve.** O teste de cinco segundos mede a capa no caderno. Este mede o site construído: uma pessoa de fora faz a tarefa principal do plano, e alguém observa sem ajudar. A usabilidade pesa 30% na nota do júri, e o júri simulado não substitui pessoas.

**Como se faz**
1. **Quem:** de três a cinco pessoas de fora do projeto. Se forem do público com a dor, melhor; se não forem, diga isso no resultado. Com zero pessoas, o resultado é "não feito", com o motivo, e nunca "feito pelo júri".
2. **Onde:** o site no endereço temporário do rascunho (etapa 8), no celular da pessoa e numa mesa. Os dados de teste são inventados: nenhum dado real de paciente, e a reserva de teste se cancela ao fim.
3. **A tarefa,** dita uma vez e nunca explicada: a ação principal do plano. Por exemplo: "marque uma consulta para a próxima semana"; "descubra como chegar"; "mande uma mensagem pedindo o preço".
4. **O observador** anota, sem ajudar nem responder: o tempo até concluir, onde a pessoa hesitou (mais de 3 s parada), o que ela tocou que não era vínculo e o que ela disse em voz alta.
5. **Ao fim,** uma pergunta: "o que foi mais difícil?".
6. **Nada se grava** além das anotações: nenhuma gravação de tela nem de voz sem a autorização escrita da pessoa.

**O resultado**

| Pessoa (sem nome) | Do público? | Aparelho | Concluiu? | Tempo | Onde hesitou | O que disse |
|---|---|---|---|---|---|---|
| P1 | <sim · não> | <celular · mesa> | <sim · não · com ajuda> | <s> | <a tela e o elemento> | <a frase> |

**A leitura**
- **A porta:** cada hesitação que aparece em duas pessoas ou mais é um defeito S2 (`producao/qualidade/01-metodologia.md`, seção 8). Ela se corrige ou recebe uma decisão escrita antes da publicação.
- **Para onde vai:** o resultado entra na conferência manual do relatório de QA da publicação e vai aos críticos de fora como insumo da usabilidade. Também alimenta o aprendizado do kit (`registros/aprendizado-do-kit.md`, seção 2).
- **Quem faz:** o teste é de pessoa. O condutor organiza ou autoriza, e o relatório diz quem observou.
