---
tipo: estudo
estado: historico
atualizado: 2026-11-10
descricao: "O pedido (o condutor, Matheus Castro Oliveira de Luna Garcia, em 10.11.2026): reler a esteira atual em busca de limitantes, isto é, de \"fatores que possam atrasar ou diminuir a qualidade dos sites vindos do Atlas, ou qualquer fator que…"
---

# Os limitantes e as lacunas da esteira: a releitura de 10.11.2026

> **O pedido** (o condutor, Matheus Castro Oliveira de Luna Garcia, em 10.11.2026): reler a esteira atual em busca de limitantes, isto é, de "fatores que possam atrasar ou diminuir a qualidade dos sites vindos do Atlas, ou qualquer fator que envolva o desenvolvimento final do site", e ver o que falta para a esteira ficar mais completa. O site da Andreia Meireles está em espera e entrou só como prova do que já aconteceu.
>
> **O método.** Cinco frentes, cada uma lida por um agente à parte, com o arquivo próprio, o que foi conferido [C] separado do que é inferência [I] e a gravidade de cada item:
>
> | Frente | Arquivo | Limitantes | Lacunas |
> |---|---|---|---|
> | O processo e o prazo | `01-processo-e-prazo.md` | 19 [C] e 4 [I] | 13 |
> | A direção de arte e o design | `02-direcao-e-design.md` | 28 [C] e 6 [I] | 16 |
> | O código, a técnica e a publicação | `03-codigo-e-publicacao.md` | 21 [C] e 5 [I] | 14 |
> | A qualidade, a avaliação e a conformidade | `04-qualidade-e-conformidade.md` | 19 [C] e 5 [I] | 13 |
> | O que atrasou de fato, na história do projeto | `05-o-que-atrasou-de-fato.md` | 15, pelo custo | 18 |
>
> Este relatório junta as cinco, funde o que se repete e ordena pela gravidade. Os achados que decidem uma ação foram conferidos de novo na fonte por quem escreveu este relatório: estão marcados **[C, reconferido]**.

---

## 1. Os defeitos da aplicação de hoje (10.11.2026), achados pela releitura

A releitura achou defeitos nas mudanças que entraram hoje, depois do estudo da percepção premium. Dois já foram corrigidos; os outros pedem decisão ou trabalho.

| # | O defeito | Estado |
|---|---|---|
| D1 | A reserva do `gestos.css` escrevia `cubic-bezier(` por extenso, e o teste novo reprovaria todo site que copiasse os gestos para `app/` (`02`, A8) | **Corrigido:** a reserva saiu, e os gestos pedem a base de 10.11.2026; o teste roda com os gestos copiados para `app/`: 7 de 7 |
| D2 | A dependência circular: os originais paravam a direção antes da N4, mas a sessão de fotos se planeja pelas telas da N4 (`02`, A3) | **Corrigido:** a N4 desenha com molduras provisórias, que planejam a sessão, e o portão passa à aprovação do caderno (`esteira/08`, seção 3; `esteira/04`, passo 6.1; o roteiro, N1) |
| D3 | Os seis tipos de capa contra a regra do `19`, seção 4, item 7: "A capa mostra o objeto mais característico do negócio [...] em sangria total". A capa tipográfica e a de interação nascem contra a regra que o crítico aplica [C, reconferido] | **Pede decisão:** a regra do `19` passa a valer para a capa de foto, de objeto e de cena, ou os tipos se reduzem aos que mostram o objeto |
| D4 | Os acréscimos de hoje bloqueiam a porta do rascunho, mas não estão no caderno, nos doze critérios da aprovação, na conferência da seção 7 de `04` nem no modelo do `identidade.md`: o retrabalho aparece depois do código (`02`, A6) | **A fazer:** levar os seis acréscimos aos quatro lugares |
| D5 | A capa do celular na N4 contra o "nunca os dois juntos" de `00-principios.md`, seção 5 (`02`, A9) | **A fazer:** escrever a exceção também no `00` |
| D6 | O teste de 5 s aceita o júri simulado, mas `04`, passo 6.3, diz que o júri não mede os cinco segundos (`02`, A10) | **A fazer:** o teste de 5 s só com pessoa; sem pessoa, registrado como não feito |
| D7 | As telas do pico e do fim aumentam o escopo do Essencial sem mudar a contagem das telas (`02`, A11) | **Pede decisão:** contá-las nas telas do plano, ou fazê-las só no [P] e no [C] |
| D8 | Seis itens [M] da checagem de 20 não têm instrumento, e o item 7 cita uma regra do axe que pode não estar na régua (`04`, 8) | **Já registrado** como "O que falta" na seção 12 de `qualidade/11`; a conferir o item 7 |

---

## 2. Os limitantes, em ordem de gravidade

### 2.1 · A meta da nota: três valores, inalcançável por padrão, sem regra de parada [C, reconferido]

- **Três valores convivem.** 7,5, sem critério abaixo de 7, em dez lugares (o roteiro, `esteira/01-processo.md`, `esteira/03-planos.md`, `esteira/04`, passo 6.3, `esteira/12`, seção 3.7, o `/verificar`, `qualidade/11`, seção 11.2); a nota Atlas 9, isto é, 7,7 no júri, em dois (`qualidade/14`, item 11; `qualidade/11`, seção 11.8); e o piso de 6,5 em três. Pela regra de convivência do kit, vale o 7,5 da esteira, que o condutor revogou em 09.11.2026 (`01`, C1; `02`, A1; `04`, 1).
- **O 7,7 é o teto do nicho, e vale para todo plano:** é "o melhor Site do Dia de saúde verificado". Um Essencial precisa empatar com ele (`01`, C1; `02`, A2).
- **A meta cai dentro do ruído do painel.** Na direção combinada, de 8,94 a 9,04 foram 0,05 no júri, e a seção 11.4 chama isso de ruído; "abaixo de 9, a rodada continua", sem teto de rodadas (`04`, 2; `01`, C6).
- **O cegamento se quebra.** Os críticos leem a seção 11.2, que traz a meta ("7,5 na média ponderada") e a nota anterior do site ("~6,9 na mesa", na rodada 19) [C, reconferido] (`04`, 3).
- **O efeito:** atraso sem teto e uma porta que mede o próprio ruído. Na história, a direção combinada gastou duas das quatro rodadas dentro da margem (`05`, seção 3).
- **A correção proposta:** uma meta só, num lugar (`qualidade/11`, seção 11.8), por plano (por exemplo, o [E] na faixa do Site do Dia do nicho, e a nota Atlas 9 no [C] e na vitrine); um teto de rodadas por passe (três) e a regra de envio quando duas rodadas seguidas melhoram menos que a margem; uma "folha do jurado" sem a meta, sem o nome do cliente e sem as notas anteriores. **Decisão do condutor.**

### 2.2 · A segurança: o Next 16.3.8 da base tem duas falhas críticas [C, reconferido]

- `npm audit --omit=dev` na base: **duas críticas**, de execução remota de código sem autenticação (GHSA-2464-fhr4-w9xw, na otimização de imagens com SVG; GHSA-673q-mjm6-r5xr, no `use cache`), e **uma alta**, de negação de serviço nas Server Actions (GHSA-p3m5-59mp-jv5r). As três afetam até a 16.4.0 (`03`, A1).
- **A versão corrigida:** a 16.4.5 saiu em 03.11.2026 e passa a quarentena de 7 dias do kit; a 16.4.6 saiu em 09.11.2026 e ainda não passa.
- **O efeito:** pela regra de `esteira/18`, seção 2, nenhum site em modo servidor deveria ir ao ar. O site da Andreia está na mesma versão (o "Estado" registra "1 crítica, a decidir antes da etapa 7" desde 04.11.2026).
- **A correção proposta:** a base para o 16.4.5, com o `npm test`, o build e a régua; a troca no site da Andreia fica para quando ele sair da espera. **Decisão do condutor** (muda a pilha fixada em `esteira/13`, seção 1).

### 2.3 · O site com coleta não vai ao ar sem o CNPJ do Atlas, e o pacote jurídico espera advogado [C]

- O contrato de operador depende do CNPJ do Atlas, que depende do contador, parado desde agosto de 2026. Isso pega todo [P] e todo [C] com formulário e todo site com a Agenda; outros dez pontos de `esteira/17`, seção 10, esperam o advogado (`01`, C4; `04`, 4 e 5).
- **A correção proposta:** uma data para o contador, na pauta dos sócios, e, até lá, uma saída escrita com parecer de Matheus Azevedo Abreu. **Decisão dos sócios.**

### 2.4 · O prazo: dois relógios, uma janela de verificação que não comporta a porta e o polimento em dois lugares [C]

- **As 24 horas têm dois marcos:** a ata conta do briefing, e a regra nova, da aprovação do caderno. Os contratos em curso seguem a ata e nascem atrasados (`01`, C2; `02`, A5).
- **A janela da verificação** tem 3 horas para doze itens, e é "H+18 a H+21" num documento e "H+16 a H+20" no outro (`01`, C7; `04`, 6). Uma rodada completa custa, pela estimativa de `04`, seção 1, de 1,5 a 2 horas de máquina e de 3 a 4 horas de pessoa [I].
- **O polimento (N8)** fica antes das portas no roteiro e no `/construir` (dentro das 24 horas) e depois do rascunho na seção 3 do roteiro e no processo (`01`, C5).
- **O Essencial não cabe em 2 dias úteis** se as quatro paradas esperarem de verdade [I] (`01`, seção 3).
- **A correção proposta:** a data da revisão da ata (IV.4); o relógio recalculado por plano, com os doze itens; uma rodada só por passe dentro das 24 horas, e as outras na etapa 9. **Decisão do condutor e dos sócios.**

### 2.5 · O condutor é o único aprovador, sem prazo de resposta [C]

- Quatro paradas na direção e mais três dentro das 24 horas; o substituto ("outro sócio de desenvolvimento") não existe na prática, e a cláusula não foi ratificada (`01`, C3; `02`, B4; `05`, 15).
- **A correção proposta:** um prazo de resposta por parada (por exemplo, 4 horas úteis); as paradas N1 e N2 juntas por padrão; a delegação escrita quando o condutor está fora. **Decisão do condutor.**

### 2.6 · O custo das rodadas de crítica, que ninguém mede [C e I]

- Uma rodada completa: de 20 a 60 agentes, ~280 capturas e de 3 a 5 milhões de tokens [I, estimado em `04`, seção 1]; o protocolo das capturas passa da janela de contexto de um crítico (~1,3 milhão de tokens) (`04`, 20 e 21).
- A rodada, que é o passo mais repetido, não tem comando: é montada à mão a cada vez (`01`, I3). Na história, foram 19 rodadas na construção, a ~0,1 ponto por rodada (`05`, seção 3), e o site acumulou 102 roteiros avulsos em `material/roteiros/` (`05`, lacunas).
- **A correção proposta:** um comando `/lapidar` (as capturas no tamanho do contexto do crítico, os três críticos com a folha do jurado, as notas gravadas, a comparação com a rodada anterior e o custo registrado).

### 2.7 · A hospedagem e a publicação nunca foram provadas por inteiro [C]

- **Não há integração contínua:** nenhum fluxo, nenhum Dependabot, e a Hostinger publica cada envio para a `main` (`03`, A2).
- **A cota de web apps Node** é de cerca de 5 (a confirmar no hPanel), e o [P] e o [C] exigem servidor (`03`, A3).
- **As tarefas agendadas da Agenda** (o lembrete, a eliminação dos dados vencidos) dependem de um recurso que o kit não sabe se existe para web app Node (`03`, A4).
- **A publicação estática nunca foi feita** com um site em Next (`03`, A6).
- **O standalone muda de lugar** quando há um `package-lock.json` numa pasta acima, e o `preparar-standalone` copia `public/` para o lugar errado sem acusar (`03`, A7).
- **O e-mail** da Agenda e do formulário nunca foi entregue de verdade (`03`, A12).
- **A correção proposta:** um ensaio de publicação de ponta a ponta com a base, nos dois modos, antes do próximo cliente, e o fluxo de integração contínua.

### 2.8 · Os módulos se instalam à mão, em 12 passos [C]

Um dos passos troca um arquivo de código na publicação (`cp destino.producao.ts destino.ts`); esquecido, o formulário não envia e a Agenda se recusa a funcionar (`03`, A5). **A correção proposta:** um instalador dos módulos, e a troca de destino pela variável de ambiente.

### 2.9 · A carga de leitura e o histórico dentro das regras [C]

- O `/direcao-de-arte` manda ler onze arquivos que somam 117.483 palavras (cerca de 160 a 200 mil tokens); os documentos da direção somam 754 KB (`01`, C13; `02`, A7).
- O histórico das revisões fica no corpo das regras (o parágrafo "Atualizado em" do `README.md` tem 619 palavras), e o "Estado" do `CLAUDE.md` cresce sem limite, carregado em toda sessão (`01`, C14 e C15).
- **O efeito:** o agente lê por cima ou compacta, e as regras do começo se perdem.
- **A correção proposta:** um "cartão da etapa" por sub-etapa, de uma a duas páginas, com os ponteiros; o histórico para a rastreabilidade; o "Estado" com as cinco últimas linhas.

### 2.10 · As contradições entre documentos que param o agente [C]

- A porta do rascunho tem três listas: 12 itens no ciclo de QA, 10 no `/verificar` (sem o Impeccable e sem a checagem de 20) e outra numeração no roteiro (`01`, C8; `04`, 9).
- O Impeccable é porta, mas não está na base nem na lista aprovada (`01`, C9; `04`, 10).
- O peso da marca anti-IA, que decide a porta, tem duas definições (`04`, 7); duas marcas de IA contradizem as regras novas (`02`, A17).
- Os caminhos das réguas da direção variam entre `ferramentas/regua/` e `producao/qualidade/regua/` (`01`, C16).
- O critério 7 da aprovação do caderno exige a peça-assinatura em todo plano, e ela é só do [C] (`01`, C17).
- Instruções velhas: `npm start` no modo `standalone`, "9 testes" (a base tem 25), o `--movimento` sem efeito (`01`, C18).

### 2.11 · O material do cliente continua sendo o teto [C]

Na história, o logotipo chegou depois da identidade, as fotos chegaram em 07.11.2026 a 1280 px, e os originais ainda faltam; o crítico estimou o teto sem fotos em 7,0 a 7,5 (`05`, 2). O portão de hoje corrige em parte, mas a porta da imagem não tem saída quando o material não vem (`04`, 15), e não há prazo de envio dos originais nem o campo da data deles na ordem (`01`, C10).

### 2.12 · O que a história mostra que a reforma já corrige, e o que ainda não [C e I]

| O que atrasou | O custo | A esteira atual |
|---|---|---|
| A construção sem direção de arte visual antes do código | ~4,5 dias e ~25 rodadas descartadas | Corrige (o caderno aprovado antes do código) |
| O laço de crítica reativa | 19 rodadas a ~0,1 por rodada | Em parte: falta o teto de rodadas (2.1) |
| Quatro rumos num dia e cinco peças de WebGL descartadas | Um dia e as peças | Em parte (o 3D como técnica da direção; a decisão antes do código) |
| A área restrita redesenhada cerca de dez vezes, com a régua do Awwwards | Uma fração grande das rodadas [I] | Não: falta a régua própria do painel (uma ferramenta, e não uma vitrine) |
| O Figma no limite do plano Starter | O canal de aprovação parou | Corrige (o Figma opcional; o caderno em PDF) |
| As pendências que o agente não resolve (o CRN-4, o e-Nutricionista, a autorização de imagem, a base legal) | A publicação travada | Não: falta o quadro de pendências com dono e data |

---

## 3. As lacunas: o que falta para a esteira ficar mais completa

Fundidas das cinco frentes e agrupadas. O esforço vem das frentes; "decisão" quer dizer que o kit só escreve depois de os sócios decidirem.

| Grupo | O que falta | De onde |
|---|---|---|
| **O ciclo comercial** | O modelo de proposta, com os dois marcos do prazo; a tabela de preços do que excede o plano; os modelos de contrato (a redação jurídica, só leitura para o agente); o texto do aceite do rascunho e da publicação; a entrega com o guia do painel para o dono e o inventário dos acessos; as mensagens prontas ao cliente (o pedido dos originais, o aviso de atraso, a renegociação) | `01`, L1 a L4, L8, L9, L12; `05` |
| **A gestão** | O quadro de pendências com dono, data e prazo; a cronometragem das etapas; a matriz de responsabilidades (a Presença, sem titular desde 30.09.2026; quem recruta as cinco pessoas; quem faz a sessão planejada; o substituto do condutor); a ordem de precedência entre regras que se chocam; a regra para as contas do cliente (o caso do Canva) | `01`, L6, L7, L10; `05` |
| **Os comandos** | `/lapidar`, `/entrega`, `/pendencias`, `/orcamento` e a manutenção mensal; o `/proxima-etapa` sem a etapa 12 | `01`, L11, L13 |
| **A operação do site no ar** | A integração contínua instalada; a observabilidade (os erros em produção, o tempo no ar, o aviso quando cai); as cópias de segurança próprias do banco e o plano de recuperação por cenário; a homologação fora da cota; a contagem de visitas sem cookie e a medição de campo (o LCP, o INP e o CLS reais) no próprio domínio; a atualização em ondas com o inventário dos sites; o inventário dos segredos com a troca | `03`, C1 a C8, C12; `04`, 3 e 12 |
| **O código que só existe em especificação** | O instalador dos módulos; os utilitários `ocioso`, `preferencias`, `contratos` e `contar` na base; a galeria, o relatório de acessos, as funcionalidades do ofício, a peça-assinatura e o módulo Presença; a Agenda para outros fusos; a reserva manual no painel (hoje improvisada como bloqueio "Reservado: "); o banco local com a limpeza dos dados de teste; uma suíte de verificação reaproveitável no lugar dos roteiros avulsos | `03`, C9 a C11, C13, C14; `05` |
| **A verificação** | O teste com pessoas reais do público, obrigatório antes da publicação; o leitor de tela no aparelho real em todo plano; o teste com uma pessoa com deficiência no [C] e no primeiro site de cada nicho; o teste de uso da área restrita com o dono; a regressão visual e as suítes do axe e de ponta a ponta, aprovadas e nunca escritas; a confiabilidade do painel medida (teste e reteste, concordância entre os críticos); o registro do custo de cada porta e de cada rodada | `04`, lacunas 1, 2, 4 a 6, 10, 11, 13 |
| **As normas e o resultado** | O CDC, art. 49 (o arrependimento, com pagamento a distância); a imagem de criança e de adolescente (LGPD, art. 14; ECA); o CONAR; os conselhos dos ramos sem ficha (fisioterapia, fonoaudiologia, estética, farmácia, enfermagem); o parecer jurídico do pacote; a medida do antes e do depois para o estudo de caso; a satisfação e a recomendação do cliente aos 90 dias | `04`, lacunas 7 a 9; `01`, L5 |
| **A direção e o design** | A marca para quem não tem logotipo; a iconografia própria; a ilustração encomendada como fluxo orçado; a foto de produto (o still); o tema escuro do sistema; a tipografia variável como material (e o `font-size-adjust`, que ficou de fora hoje); o som; o cartão de compartilhamento e o e-mail como telas do caderno; a papelaria coerente com o site; a matriz das provas permitidas por nicho | `02`, L1 a L9, L15, L16 |
| **O repertório** | Dez ramos sem ficha de nicho (estética, fisioterapia, veterinária, contabilidade, escola, hotel, café, loja, arquitetura, óptica); as referências brasileiras e de consultório individual; o acervo interno de referências fichadas; uma ferramenta de desenho vetorial testada (o Penpot está "a testar") | `02`, L10 a L13 |

---

## 4. O que pede decisão

**Do condutor, Matheus Castro Oliveira de Luna Garcia:**
1. A meta única por plano, o teto de rodadas e a folha do jurado (2.1).
2. A subida da base para o Next 16.4.5 (2.2).
3. O relógio recalculado e o lugar do polimento (2.4).
4. O prazo de resposta das paradas e a delegação (2.5).
5. Os tipos de capa contra a regra do `19` (D3) e as telas do pico e do fim no Essencial (D7).

**Dos três sócios:** a revisão da ata (IV.4, as 24 horas); a consulta ao contador e o CNPJ do Atlas; os preços do que excede o plano; os papéis sem dono, a Presença entre eles.

**De Matheus Azevedo Abreu:** a saída para o site com coleta até o CNPJ; os dez pontos de `esteira/17`, seção 10; os modelos de contrato e as normas não cobertas.

---

## 5. A ordem proposta, pelo que mais destrava

1. **A meta única, o teto de rodadas e a folha do jurado** (2.1): é a causa comum do atraso sem fim e do custo das rodadas.
2. **O Next 16.4.5 na base** (2.2): sem ele, nenhum site com servidor deveria ir ao ar.
3. **Os defeitos D3 a D7 da aplicação de hoje** (seção 1): baratos, e evitam retrabalho depois do código.
4. **O ensaio de publicação de ponta a ponta, o instalador dos módulos e a integração contínua** (2.7 e 2.8).
5. **O `/lapidar`, com o custo registrado** (2.6).
6. **Os cartões de etapa e o "Estado" curto** (2.9).
7. **O alinhamento das três listas da porta e dos caminhos das réguas** (2.10).
8. **Os modelos do ciclo comercial e o quadro de pendências** (seção 3), que dependem em parte dos sócios.

**O que não se conferiu:** as estimativas de custo de uma rodada (tokens, agentes, horas) são inferência de `04`, seção 1; a cota de web apps Node e as tarefas agendadas da Hostinger se confirmam no hPanel; a soma dos dias perdidos na história é inferência de `05`.
