---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "O pedido do condutor (Matheus Castro Oliveira de Luna Garcia, 10.11.2026): \"Você pode implementar todas [as correções] que envolvem apenas [a mim], o condutor, sem nenhuma restrição, mas [...] a parte que envolve os sócios e [Matheus…"
---

# A aplicação das correções ao kit (10.11.2026): o que vale para todo agente

**O pedido do condutor** (Matheus Castro Oliveira de Luna Garcia, 10.11.2026): "Você pode implementar todas [as correções] que envolvem apenas [a mim], o condutor, sem nenhuma restrição, mas [...] a parte que envolve os sócios e [Matheus Azevedo Abreu], quero deixar em stand-by. Ao finalizar [...], desenvolva um novo md e pdf, mas apenas com as partes restantes dos sócios e de Matheus Azevedo Abreu."

**A fonte de cada correção:** os arquivos `../01-D-direcao-e-visual.md` a `../06-F-G-ferramentas-e-lacunas.md` (o campo "Depois" é o que se aplica; o "Decisão de" diz de quem é). O kit fica em `/Users/Matheus/Projetos/andreia-meireles-nutricao/producao/`.

## O que se aplica

- **Item só do condutor:** aplique o "Depois" inteiro, no kit, como está escrito. Ajuste ao texto de hoje se o trecho mudou (outro agente pode ter editado o mesmo arquivo; a seção 11.8 de `qualidade/11-design-e-anti-ia.md` foi reescrita em 10.11.2026). Peça nova (ferramenta, componente, modelo, comando) se cria de verdade, funcionando, com o README da pasta atualizado.
- **Item misto:** aplique só a parte do condutor. A parte dos sócios ou de Matheus Azevedo Abreu não entra no kit; se a regra aplicada ficar incompleta sem ela, deixe uma linha: "Pendente de decisão dos sócios" (ou "de Matheus Azevedo Abreu"), "(`estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`)", e o que vale até lá (o que já vale hoje).
- **Item só dos sócios ou do jurídico:** nada no kit.

## O que não muda, em nenhum caso

- A lei, a norma do CFN, a LGPD, a WCAG 2.2 AA, o movimento reduzido, o direito de imagem, as licenças; a vedação de imagem de pessoa gerada por IA no site, de fato inventado e de alterar o rosto do cliente.
- O site da raiz do repositório (o de Andreia Meireles) está parado: não toque em nada fora de `producao/`. Não leia `material/painel-do-prototipo.txt` nem `.env.local`.
- Nenhuma dependência nova em `base/package.json`. Peça que pede pacote (three, Rive, Lottie, a transição) vira receita fora da compilação da base (por exemplo, `producao/tecnicas/<nome>/`, com README, a linha de origem, a licença e a instrução de instalar no site quando a direção pedir), ou entra em `gestos/` seguindo o padrão dele.
- Não edite `esteira/99-rastreabilidade.md` nem `producao/README.md`: quem conduz registra tudo no fim.
- Nenhum commit, push ou publicação.

## Como editar sem atropelar os outros cinco agentes

- Edite com trechos pequenos e únicos (a ferramenta Edit). Nunca regrave um arquivo que já existe por inteiro.
- Se a edição falhar porque o arquivo mudou, leia de novo só a região e refaça.
- Para o `01-roteiro-da-sessao.md` e para os documentos grandes, acrescente no lugar certo; não reorganize.
- **O build e a régua:** antes de rodar `npm run build` em `producao/base`, pegue a trava com `mkdir /private/tmp/claude-501/-Users-Matheus-Projetos-andreia-meireles-nutricao/d6a86fbc-44d5-428b-a5bf-672e24172461/scratchpad/trava-build`. Se ela já existir, espere e tente de novo. Depois do build e da régua, solte-a com `rmdir` no mesmo caminho. Use a sua porta (escrita no seu lote). O `npm test` e o `npx tsc --noEmit` rodam sem trava. Quem conduz faz a verificação final.
- O Chrome e a rede pedem o sandbox desligado.

## O que cada agente entrega

1. **As mudanças no kit,** com os testes da base passando (`npm test` em `producao/base`) e, se mexeu em código, o `npx tsc --noEmit` sem erro.
2. **O arquivo do lote,** em `correcoes/aplicacao/<lote>.md`, com:
   - **Uma tabela:** ID | aplicado (inteiro, em parte, em espera) | arquivos e seções mudados | como foi conferido (o teste, o comando, a medida).
   - **"A parte em espera":** para cada item em parte ou em espera, um bloco no formato de `../MODELO.md`. O título é `### <ID> · <título> (a parte em espera)`. O "Antes" é o texto do kit DEPOIS da sua aplicação. O "Depois" é só a parte dos sócios ou de Matheus Azevedo Abreu. O "Decisão de" diz só os sócios ou Matheus Azevedo Abreu.
3. **A resposta final, em até 200 palavras:**
   - quantos itens ficaram inteiros, em parte e em espera;
   - os arquivos de código criados;
   - o que não conseguiu aplicar, e por quê.

Português brasileiro formal. Há dois sócios chamados Matheus: use o nome completo.
