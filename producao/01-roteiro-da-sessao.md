---
tipo: regra
estado: vigente
atualizado: 2026-11-26
descricao: "O processo da esteira (`producao/esteira/01-processo.md`), etapa por etapa, traduzido no que o Claude Code faz numa sessão: os comandos, os arquivos, a porta de cada etapa e quando parar."
---

# 01 · O roteiro da sessão

> **Para que serve.** O processo da esteira (`producao/esteira/01-processo.md`), etapa por etapa, traduzido no que o Claude Code faz numa sessão: os comandos, os arquivos, a porta de cada etapa e quando parar. Começa no site montado pelo `novo-site` e termina no site publicado.
>
> **Quando ler.** A cada site, do começo ao fim, e sempre que uma etapa recomeçar. Os comandos do Claude Code (`claude/commands/`) seguem este roteiro.
>
> **Atualizado em:** 10.11.2026, à noite, pelo condutor ("deixe completas as etapas, e adicione a parte de aprendizado para o kit"): a etapa 14, o teste da tarefa e o navegador do júri antes da publicação, e o guia do dono na entrega (`producao/esteira/99-rastreabilidade.md`, seção 21). Antes, 10.11.2026, pelo condutor, sobre o estudo da percepção premium (`producao/estudos/2026-11-10-percepcao-premium/00-relatorio.md`): os acréscimos às sub-etapas N1 a N8 e o item 12 da porta do rascunho. Antes, 08.11.2026, na reforma da esteira pedida pelo condutor (Matheus Castro Oliveira de Luna Garcia): a etapa 4 virou a direção de arte desenhada e aprovada antes do código, nas sub-etapas N1 a N5; a etapa 6, a construção pelas telas aprovadas (N6), o celular desenhado antes de construído (N7) e o polimento (N8); a etapa 7, a avaliação com a nota do júri (N9). Os números das etapas 2 a 13 não mudaram, para não quebrar os comandos nem o "Estado" dos sites em curso. Antes, 08.10.2026.
>
> **O roteiro novo, de relance:**
>
> | Etapa | Sub-etapas | A parada do condutor |
> |---|---|---|
> | 2 · Abertura | — | — |
> | 3 · Normas | — | Só a dúvida central |
> | 4 · Direção de arte | N1 a imersão; N2 a estratégia e a narrativa; N3 as referências, o conceito e as rotas; N4 as telas-chave da mesa; N5 o protótipo de movimento e o de risco; o fecho: a medida e o caderno | O material (N1); a história (N2); a rota (N3); **a aprovação do caderno**, antes de qualquer código |
> | 5 · Conteúdo | — | — |
> | 6 · Construção | N6 a mesa, pelas telas aprovadas; N7 o celular: as telas desenhadas e aprovadas, depois a construção; N8 o polimento | A mesa construída, lado a lado com as telas; as telas do celular, antes do código dele; o celular construído |
> | 7 · Verificação | N9 a avaliação, com a nota do júri | A nota e o relatório de QA |
> | 8 a 13 | Como antes; na 11, o teste da tarefa e o navegador do júri; na 12, o guia do dono (desde 10.11.2026) | Como antes |
> | 14 · Aprendizado do kit (desde 10.11.2026) | O fecho, depois da publicação; a medida aos 30 dias | Cada proposta ao kit |

---

## 1. Antes de começar

| Precisa estar pronto | Como conferir |
|---|---|
| A máquina pronta: o Node 22, o npm e o Chrome | `node producao/ferramentas/conferir-ambiente.mjs` sem item que bloqueie. O que faltar e estiver na lista de instalação (`producao/claude/ferramental.md`, seção 1.1), o Claude Code instala, com o comando mostrado antes e registrado no "Estado" (liberado pelo condutor em 08.11.2026); o que pedir conta, compra ou senha, o usuário instala. O MCP do Figma deixou de ser obrigatório em 08.11.2026: se a conferência ainda o acusar como bloqueante, o aviso se registra e não para a sessão (`producao/claude/ferramental.md`, seção 2) |
| O site montado pelo `novo-site` (`00-do-pedido-ao-site.md`, seção 7) | `CLAUDE.md`, `ordem.json`, `registros/` e `ferramentas/regua/` existem na raiz, ao lado de `producao/`; o "Estado" tem a linha da criação |
| As dependências instaladas | `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci`, com o sandbox desligado (rede) |
| A base compilando antes de qualquer mudança | `npm test` (9 testes) e `npm run build` sem erro |
| O Chrome instalado na máquina | A régua, as capturas e as fotos usam `channel: "chrome"` |
| O `briefing.md` com todos os campos ●: o recebido, no cliente; o fictício, no exemplo | O `novo-site` confere antes de criar (`--briefing`); o `npm run pronto` confere de novo |
| A sessão aberta **na raiz do projeto do site** | O Claude Code lê o `CLAUDE.md` do site e os comandos de `.claude/commands/` (`/proxima-etapa`), que aparecem com `/` a partir da sessão seguinte à criação; na mesma sessão, leia o arquivo do comando e siga. O repositório do Atlas só cria sites numa pasta nova |

**O ambiente:**
- **Sandbox desligado** (`dangerouslyDisableSandbox`) para tudo o que abre o Chrome ou usa a rede: `npm ci`, a régua, as capturas, as fotos, o `baixar-fonte`.
- **Porta 3100** para o servidor de medição. Se estiver ocupada, `lsof -nP -iTCP:3100 -sTCP:LISTEN` mostra por quê; nunca encerre um processo que você não iniciou sem perguntar.
- **Os servidores não retornam:**
  - `npm run estatico`, `npm run servidor` e `npm run dev` rodam **em segundo plano** (`run_in_background`), e a régua, noutro comando;
  - para parar o que esta sessão iniciou: `kill $(lsof -nP -tiTCP:3100 -sTCP:LISTEN)`, conferindo antes que o processo é o seu.
- **O que relê o build novo:**
  - o `servir.mjs` (estático) relê os arquivos que mudaram;
  - o `server.js` do standalone (`npm run servidor`) **não relê**: depois de cada `npm run build`, pare e suba de novo, ou a régua mede a versão velha.
- **Mede-se no build de produção**, nunca no `npm run dev`.

## 2. As etapas

O "Estado" do `CLAUDE.md` diz em que etapa o site está. Cada etapa só começa com a porta da anterior aberta.

### Etapa 2 · Abertura do repositório (o `novo-site` já fez)

- **Feito pelo `novo-site`:**
  - a base;
  - a régua portada;
  - `producao/esteira/`, `producao/qualidade/` e `producao/`;
  - os documentos do cliente;
  - os comandos;
  - o domínio, o contato, o plano e o modo de saída preenchidos;
  - no `CLAUDE.md`, as cinco datas do calendário do cliente: o D0, o MVP, as duas checagens e a entrega final (seção 3);
  - o registro das licenças de imagem, em `registros/licencas-de-imagem.md`;
  - a marca `[EXEMPLO]` no conteúdo de fábrica, inclusive na escala (`app/escala.ts`).
- **Falta:**
  1. `npm ci`;
  2. `npm test`;
  3. `npm run build`;
  4. `npm run estatico` (ou `PORT=3100 npm run servidor`, no modo servidor), em segundo plano;
  5. `npm run regua -- --base=http://localhost:3100`. **No exemplo,** ela aprova a base de fábrica. **No cliente,** reprova a conformidade em toda página enquanto o rodapé não tiver a razão social e o CNPJ (ou o nome completo e o registro). É o esperado, até a etapa 5.
  6. **O versionamento** (`producao/esteira/18-publicacao-e-manutencao.md`, seção 2.1; criar o repositório e o remoto pede pedido explícito, e cada implementação vai ao ar pela seção 6.4):
     - o repositório privado no GitHub, na conta do Atlas;
     - `git init -b main`;
     - o remoto;
     - mais tarde, o ramo `producao`, que a Hostinger publica.

     Sem pedido, o site fica sem git, e o "Estado" registra a pendência.
- **Porta:** o build passa, e a régua roda.

### Etapa 3 · Verificação normativa — `/normas`

- **Entra:** `producao/esteira/nichos/<nicho>.md` (normas e campos bloqueantes) e `producao/esteira/17-conformidade-e-normas.md`.
- **Faz:**
  1. Confere cada vedação e obrigação na **fonte primária**, com o endereço e a data.
  2. Preenche "Normas do conselho aplicadas" no `decisoes.md`.
  3. Nicho novo: escreve `producao/esteira/nichos/<nome>.md` pela estrutura de `producao/esteira/nichos/README.md`, seção 2, com [NV] em toda leitura própria.
- **Porta:** a lista existe, e nenhuma linha de texto foi escrita antes dela.
- **Pare e pergunte:**
  - **Dúvida central sem leitura escrita:** preço, imagem de paciente, antes e depois. Se o arquivo do nicho **já traz a leitura cautelosa** (o preço sóbrio da nutrição e da psicologia, por exemplo), aplique-a e registre, sem parar; pare só quando o nicho não resolve.
  - **Briefing incompleto:** o registro ou o responsável técnico ausentes.
  - **Saúde com a Agenda** (psicologia; e medicina, odontologia ou nutrição, se o nicho pedir): os dados mínimos e a caixa de consentimento (`producao/esteira/14-funcionalidades/05-agenda.md`, seção 12) se confirmam com quem os sócios definirem para a parte legal (decisão 55) antes da construção.

### Etapa 4 · Direção de arte — `/direcao-de-arte` (a etapa principal; REVISTO em 08.11.2026, pelo condutor)

A etapa de maior esforço do site, em todo plano (`producao/esteira/00-principios.md`, seção 7.1). Ela se faz em cinco sub-etapas, **N1 a N5**, com as paradas do condutor, e fecha com a aprovação do caderno da direção. **Nenhuma linha de código do site, nenhum componente e nenhuma página antes dessa aprovação.** O `/direcao-de-arte` retoma a sub-etapa em que parou pelo "Estado" do `CLAUDE.md`. As fases, em detalhe: `producao/esteira/04-direcao-de-arte.md`, seções 2 e 3.

- **Entra:**
  - o `briefing.md`: o ponto de vista, o objetivo da marca, o público e a dor (Bloco 6), os adjetivos, as referências, as fotos em arquivo original e o logotipo;
  - a lista de vedações e obrigações da etapa 3;
  - as referências premiadas do nicho e a direção de arte do nicho, como referência, e não como resultado (`producao/esteira/nichos/<nicho>.md`);
  - `producao/esteira/04` a `09`, `11`, `12` e `22-repertorio.md`;
  - `producao/03-da-identidade-ao-codigo.md`, seção 0 (o caderno em HTML) e seções 2 a 6 (os tokens, a escala, as fontes, a forma, o ícone).

**N1 · A imersão** (`producao/esteira/04-direcao-de-arte.md`, passos 1, 2, 3 e 3.1)
1. **O inventário do material:** cada foto conferida no recebimento (`node ferramentas/conferir-fotos.mjs <pasta dos originais>`), com o lado maior, a origem, a luz e o que mostra; o que falta fotografar; o que não serve para a moldura que a direção quer; desde 10.11.2026, as fotos que admitem o recorte de contorno (a resolução, o contraste da borda; `producao/esteira/08-imagem-e-fotografia.md`, seção 5.1). A marca que o cliente já tem (o logotipo, o kit, o perfil): `registros/analise-de-marca.md`. Os vídeos, no mesmo dia, por `node ferramentas/preparar-video.mjs <original> --conferir` (desde 10.11.2026; `producao/esteira/08-imagem-e-fotografia.md`, seção 9.3).
2. **O negócio, o ponto de vista e o vocabulário do ofício**, nas palavras do dono; o briefing visual e os adjetivos, com as consequências, no `identidade.md`; as cinco referências do mundo físico.
3. **A página de imersão** do caderno (`direcao/caderno.html`).
4. **A matriz das provas permitidas do nicho** (desde 10.11.2026): o que prova a confiança dentro da norma, sem depoimento (o registro conferido, a formação com os anos, o método, o lugar, o conteúdo com fonte), e o que deste cliente já está no briefing.
- **Pare e pergunte:** o material basta? Se não, os originais (por link ou como Documento) ou a sessão de fotos se pedem agora, pelo sócio de vendas, antes de qualquer direção. As fotos vêm antes da direção, e não depois das páginas. **Desde 10.11.2026, os originais são portão:** sem eles, a N4 desenha com molduras provisórias, que planejam a sessão de fotos, e o caderno não se aprova sem os originais ou a sessão feita, salvo decisão escrita do condutor (`producao/esteira/08-imagem-e-fotografia.md`, seção 3).

**N2 · A estratégia e a narrativa** (passo 1.1)
1. O objetivo da marca; o público e a dor, com a frase "procuro X e não acho Y"; as duas audiências (quem procura o serviço; quem, vendo o site, quer um igual para o próprio negócio).
2. A proposta de valor que se entende em 10 segundos; o mapa das páginas do plano e a tarefa de cada uma.
3. **A história da página inicial, cena a cena** (o roteiro de cenas de `producao/esteira/19-o-padrao-atlas.md`, seção 4, ainda sem desenho).
4. **A folha de voz** (passo 1.1, item 7; REVISTO em 08.11.2026, pelo condutor): a voz do site é a do cliente, tirada do briefing, das publicações e das frases dele, com o tom, os eixos, as frases de exemplo dele, a pessoa e o tratamento, e o que nunca se diz, numa página do caderno e no `identidade.md`, seção 1.2 (`producao/esteira/10-texto-e-conteudo.md`, seção 1.2). Depois dela, o rascunho dos textos-chave, na voz da folha e com a origem de cada fato no briefing, em `conteudo/ROTEIRO.md`.
5. **As perguntas práticas do cliente e o mapa de pico e fim** (desde 10.11.2026): as perguntas que ele mais ouve, como respostas de fato no rascunho (`producao/esteira/10-texto-e-conteudo.md`, seção 8.1); e, em cada fluxo do plano (a marcação, o contato), o pior momento e o fim, que a N4 vai desenhar.
- **Pare e pergunte:** a história, a estrutura e a voz. O texto que depende do cliente vai a ele pelo sócio de vendas.

**N3 · As referências, o conceito e as rotas** (passos 3.2, 4, 5 e 6)
1. **O quadro de referências premiadas e o repertório** (fonte da direção): o quadro do projeto, de três a cinco referências-alvo com as notas do júri e de seis a doze de detalhe, com a ficha de cada uma (`producao/esteira/12-inspiracao-e-referencias.md`, seção 6.1; o `identidade.md`, seção 3.1); as capturas em `material/referencias/`, fora do git.
1a. **A divergência livre** (desde 10.11.2026; `producao/esteira/04-direcao-de-arte.md`, passo 4.1): os esboços de capa e de cena, fora da grade, da escala e do `h1` fixo, em `direcao/esbocos/esboco-NN.html` ([E] 12, [P] 18 e [C] 24 de capa, mais seis de cena), em três lotes paralelos com restrições diferentes, sem que um veja o outro; a folha de contato por `node ferramentas/exportar-direcao.mjs --esbocos --plano=<E|P|C>` (`material/direcao/esbocos.pdf`); de três a seis seguem para as rotas, por comparação aos pares. De 1,5 h [E] a 3 h [C] [I: a medir no primeiro site].
1b. **As ferramentas da divergência, antes das rotas** (desde 10.11.2026, pelo condutor; G2, G14, F1, F4, F5 e F6 de `producao/estudos/2026-11-10-limitantes-de-design/correcoes/06-F-G-ferramentas-e-lacunas.md`): cada referência do quadro estudada pelo instrumento comum, parada e em movimento (`node producao/ferramentas/estudar-referencia.mjs <endereço>`; a ficha com o momento: `producao/esteira/12-inspiracao-e-referencias.md`, seção 6); os fluxos do ofício pelo repertório (`producao/esteira/22-repertorio.md`, seção 9; o catálogo de telas do ferramental está em espera, porque pede conta); a página "Os conceitos" do caderno, com dois a três conceitos, cada um com a frase, a referência de criatividade de onde partiu, **o risco declarado** numa linha e o que a norma veta nele, e um marcado desafiante; o `new-work` do Impeccable com o briefing anônimo como única entrada (`producao/esteira/modelos/briefing-anonimo.md`, conferido antes da chamada); o `/prototype` lido como procedimento (três variantes da capa de cada conceito, uma por tipo de capa, em `direcao/prototipos/capa-<conceito>/`); de 20 a 30 miniaturas em cinza em `direcao/miniaturas.html`, pelo menos seis por conceito e três tipos de capa por conceito, exportadas por `npm run direcao -- --caderno=miniaturas.html`; e **a prancha livre** da capa de cada conceito, fora da grade, em SVG livre (`direcao/prancha/<rota>-<tela>.svg`) ou no Penpot local, se o teste o aprovar (`producao/esteira/04-direcao-de-arte.md`, passo 6.1, "Como fazer"). **Pare e pergunte:** o conceito, sobre as folhas de contato, as pranchas e o seletor; só o escolhido se desdobra em rotas.
2. **Os conceitos, e uma rota por conceito** ([E] duas; [P][C] três; REVISTO em 10.11.2026, pelo condutor, P2: antes, um conceito só e as rotas como leituras dele): cada rota com a sua frase do mundo, a referência de onde partiu, **a aposta** numa linha (o que arrisca e o que ganha) e o seu quadro de 12 a 20 imagens, de pelo menos três fontes (o premiado do nicho, o de fora e o repertório, o mundo físico). No [P] e no [C], uma delas é **a rota-desafiante**, "a que o nicho nunca fez". Antes dos style tiles, de 20 a 30 miniaturas em cinza, das quais saem os conceitos mais distantes entre si (`producao/esteira/04-direcao-de-arte.md`, passo 4; a peça é a G2). Cada escolha diz a origem; a varredura das marcas de IA só começa na N4 (P6). A rota que toma duas peças ou mais de outra é uma rota nova (passo 5, "A rota não se mistura"). A rota pode declarar o mundo pela ideia (o comportamento do ofício, o dado do negócio ou o gesto gráfico), com a ficha do sistema generativo (`producao/esteira/19-o-padrao-atlas.md`, seções 3 e 3.1; desde 10.11.2026). Cada rota declara também se há som, e por quê (o som do ofício, com o cliente: `producao/esteira/09-movimento.md`, seção 15.9; desde 10.11.2026).
3. **Os tokens de cada rota**, numa folha própria do caderno (`direcao/rota-a.css`, `rota-b.css`; a escala do caráter, `producao/esteira/05-tipografia.md`, seção 6.0; a cor com o papel e a área; a grade), e as fontes por `node ferramentas/baixar-fonte.mjs`, com a licença (`03-da-identidade-ao-codigo.md`, seções 0 e 2 a 4). A rota escolhida passa a `app/identidade.css`, conferido por `npm run paleta`, e o caráter dela a `app/escala.ts`, gerado por `npm run escala` (`03-da-identidade-ao-codigo.md`, seção 3).
4. **Um tipo de capa e um sistema de fundo por rota** (desde 10.11.2026): os seis tipos de capa, sem repetir entre as rotas, e o sistema de fundo com a tarefa escrita (`producao/esteira/04-direcao-de-arte.md`, passo 4; `producao/esteira/06-cor-forma-e-superficie.md`, seção 9.2).
5. **Os style tiles ou as stylescapes**, um por rota, e a colagem de elementos, como páginas do caderno, exportados por `node ferramentas/exportar-direcao.mjs` em `material/direcao/` (o PDF das rotas e os PNG a dpr 2).
- **Pare e pergunte:** a escolha da rota, sobre o PDF das rotas.

**N4 · As telas-chave da mesa** (passos 6.1, 7, 8 e 9)
1. **As telas acabadas a 1440 × 900 e a dpr 2**, na rota escolhida ([E] 3; [P] 5; [C] 7, mais a peça-assinatura), começando pela tradução da prancha livre escolhida, que preserva o gesto dela (a sangria, a sobreposição, o recorte; desde 10.11.2026, F1), em `direcao/caderno.html`, com o `app/identidade.css`, as fontes, as fotos reais recortadas para cada tela e o texto do rascunho; cada cena com o valor do fundo, o evento tipográfico (o papel da escala), a imagem, o efeito e o roteiro de movimento (`producao/esteira/19-o-padrao-atlas.md`, seção 4); um `data-ancora` em cada bloco e, em cada tela-chave, o `data-pagina` da página que ela desenha (e o `data-origem`, se é uma cena mais abaixo: `03-da-identidade-ao-codigo.md`, seção 0). A página inicial da base é andaime: nada da composição dela entra (`producao/esteira/19-o-padrao-atlas.md`, seção 8.1).
2. **O sistema**, uma página cada: a grade, a escala tipográfica, a cor e o mapa de valor, a imagem, o movimento, as peças-assinatura e os ícones.
3. **A conferência da escala sobre as telas,** com o caderno servido (`npm run direcao -- --servir=3620`, noutro terminal): `node ferramentas/regua/conferir-escala.mjs --base=http://127.0.0.1:3620/direcao --pagina=/caderno.html`, sem falha (o mesmo h1 em todas; nenhum tamanho fora da escala). Pelo `file://`, ela não lê as folhas e não confere. Desde 10.11.2026, sobre as mesmas telas: a `conferir-zoom` quando uma faixa passa de 2,5 vezes (`producao/esteira/05-tipografia.md`, seção 6.4); a razão do display ajustado por `node ferramentas/ajustar-titulo.mjs`; a quebra desenhada com `data-quebra` e conferida por `node ferramentas/regua/conferir-camadas.mjs` (`producao/esteira/07-composicao.md`, seção 2.1); e a complexidade da capa por `node ferramentas/regua/conferir-complexidade.mjs --pagina=/caderno.html --tela=capa`, para a ficha da camada do `identidade.md`.
4. **Os acréscimos de 10.11.2026** (`producao/esteira/04-direcao-de-arte.md`, passo 6.1): a capa do celular, desenhada já aqui (e, no [P] e no [C], mais duas telas do celular: uma cena do Início e a ação; P9); o teste de memória de 5 s na capa, com pessoas (o júri simulado não conta; P11); a tira das aberturas; as telas do pico e do fim de cada fluxo; a complexidade da primeira tela; e, se faltam fotos, a sessão planejada pelas telas. Também desde 10.11.2026: a ficha das aberturas no `identidade.md`, com o dispositivo de cada página (`producao/esteira/05-tipografia.md`, seção 6.0, item 5a), e a tira por `node ferramentas/fotografar.mjs --aberturas` sobre as telas servidas; uma folha de luz por plano fotográfico que falta (`producao/esteira/modelos/folha-de-luz.md`); a quebra decidida da grade, desenhada na tela e conferida (`producao/esteira/07-composicao.md`, seção 2.1); e, se a direção pede a capa com o recorte de contorno, o recorte pela ferramenta (`producao/esteira/08-imagem-e-fotografia.md`, seção 5.1).
5. **Os testes sobre as telas:** o do prompt parecido (`producao/esteira/11-anti-ia.md`, passo 3), o do desconhecido em cada peça e o de unicidade contra os clientes do mesmo nicho e, no [P] e no [C], contra três concorrentes locais (`identidade.md`, seções 5 e 7).

**N5 · O protótipo de movimento e o de risco** (passo 6.2)
1. O momento-assinatura e a transição entre cenas (também no [E], desde 10.11.2026, P4), em HTML com CSS ou script de verdade, **com os tokens de `app/movimento.css`** e os conflitos entre as regras resolvidos por escrito no roteiro (`producao/esteira/09-movimento.md`, seções 3 e 16; desde 10.11.2026), gravados em vídeo pelo Playwright (`recordVideo`), com os quadros do estado com o movimento reduzido. Para o momento-assinatura, o `/prototype` lido como procedimento, com três variantes de movimento atrás do seletor, na duração do roteiro e não nos 300 ms da interface (desde 10.11.2026, F5 e G14); o percurso padronizado dos protótipos servidos, para os críticos, por `node ferramentas/fotografar.mjs --percurso --pagina=<endereço>` (G3). A cena coreografada se escreve como partitura (desde 10.11.2026): o tipo `Cena` de `lib/cena.ts`, em `lib/cenas/<cena>.ts` do caderno, com os tempos de partida `--cena-*` de `app/movimento.css`, conferida por `validarCena` e tocada por `paraWaapi` ou `paraLinhaDoTempo`; a N6 importa o mesmo arquivo (`producao/esteira/09-movimento.md`, seção 2).
2. Se a direção tem 3D, cena presa, rolagem com inércia ou outra técnica pesada: a peça isolada, medida (`node ferramentas/regua/quadros.mjs`, o LCP, o teclado, a versão reduzida, a reserva sem script). Se a medida reprova, o condutor escolhe entre a versão mais leve e a troca da técnica. O efeito de shader (o ruído, o grão, a passagem) entra no protótipo de risco já com os trechos de `producao/componentes/glsl/` (desde 10.11.2026), e o pós-processamento pela receita de `producao/esteira/09-movimento.md`, seção 15.5, item 6. A peça do mundo pela ideia (o campo generativo, o gesto, a cinética) entra aqui com a ficha e a medida (`producao/esteira/19-o-padrao-atlas.md`, seção 3.1; desde 10.11.2026). Desde 10.11.2026, também: a técnica parte da peça de `producao/tecnicas/` (a cena 3D, a inércia, a cena presa, o Rive, o vídeo, a cortina), com o bloco da política em `politica.json` quando ela o pede (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 5.4), e a autoconferência da política se roda uma vez (`node ferramentas/regua/autoconferencia-politica.mjs`); o primeiro pôster da cena sai aqui (`node ferramentas/assar-poster.mjs`), e é a reserva e a versão reduzida; com som, o vídeo do protótipo grava o áudio (`producao/esteira/09-movimento.md`, seção 15.9). Antes do protótipo, a tabela da calibração (`producao/qualidade/regua/calibracao/README.md`, desde 10.11.2026): a técnica com a leve aprovada entra com a receita; a sem calibração entra como risco declarado no caderno. Na peça isolada, desde 10.11.2026: a régua dos quadros relata o tempo de GPU e separa o pé da tela, e a cena de GPU vai também ao Android (`--aparelho=android`, aviso: `producao/qualidade/02-regua.md`, seção 12); o texto sobre a peça se mede em movimento (`node ferramentas/regua/contraste.mjs --midia`); o gesto de arraste sai de `lib/arraste.ts` e se mede como `figura` (`data-arraste`); o vídeo de rolagem, por `node ferramentas/preparar-video.mjs <original> <nome> --tipo=rolagem`.

**O fecho da etapa: a medida e o caderno** (passos 6.3, 6.4 e 10)
1. **A medida da atratividade:** o teste com cinco pessoas do público com a dor (os cinco segundos, as palavras, a pergunta da dor), que o condutor organiza ou autoriza, e o júri simulado pelos três críticos de fora (`producao/qualidade/11-design-e-anti-ia.md`), na meta do caderno do plano, com a margem e até três rodadas (seção 11.8). Sem acesso ao público, o caderno registra o motivo, o que o substituiu (com o resultado) e o que ficou sem medir: o júri simulado não substitui o teste por inteiro (`producao/esteira/04-direcao-de-arte.md`, passo 6.3; REVISTO em 08.11.2026, pelo condutor). **Desde 10.11.2026, pelo condutor:** o mínimo que se faz sempre é o teste dos cinco segundos e das palavras com de três a cinco pessoas de fora do projeto, mesmo que não sejam do público (ditas como tal); com zero pessoas, "não feito", com o motivo, e nunca "feito pelo júri" (P11). O instrumento é local: `ferramentas/teste-de-cinco-segundos.html`, aberto no Chrome pelo `file://`, e o resumo com os limites por `node ferramentas/resumir-teste.mjs` (desde 10.11.2026, G4 e F8). O júri simulado navega o caderno servido e vê as tiras de quadros do movimento, e não só as telas paradas (P4); nenhum pedido diz de onde veio a solução (P1); o que divide o painel vai ao condutor como polarizador (P3); a pergunta de teto se registra ao lado da nota (P5); e a última rodada do caderno é a de elevação, com as três mudanças ousadas prototipadas na página "A elevação" (P8; `producao/qualidade/11-design-e-anti-ia.md`, seções 11.6.5 e 11.6.6), dentro do teto de rodadas da seção 11.8.
2. **O caderno em PDF** (páginas de 1440 × 900) e os PNG das telas a dpr 2, em `material/direcao/`, por `node ferramentas/exportar-direcao.mjs`; o HTML fica em `direcao/`, com o git. Desde 10.11.2026, o caderno traz também "A elevação" e "O que ficou de fora, e por quê", com a tabela 5.1 do `identidade.md` (`producao/esteira/04-direcao-de-arte.md`, passo 6.4, itens 12.1 e 12.2, e critério 11.1; G8).
3. **O espelho no Figma, opcional** (REVISTO em 08.11.2026, pelo condutor; era obrigatório desde 03.11.2026): se o condutor quiser comentar no Figma, as telas aprovadas vão a um arquivo do cliente pelo `generate_figma_design`, dentro do limite do plano Starter (3 arquivos de design; 20 chamadas de leitura do MCP por mês), com as habilidades que o servidor indica (`/figma-use`, `/figma-generate-design`). O Figma recebe o desenho aprovado, e nunca a página da base repintada. O Penpot auto-hospedado é a outra via, pelo protocolo de teste de `producao/claude/ferramental.md`, seção 4 (desde 10.11.2026, G7), com o veredito registrado lá. **A anotação do condutor, já, sem programa novo:** o PDF do caderno anotado na Pré-Visualização do macOS (as formas e as notas), devolvido em `material/direcao/anotado/<data>.pdf`; o Claude Code o lê e responde nota a nota, com a tela e a mudança (`producao/esteira/04-direcao-de-arte.md`, passo 6.4; F8).
- **Porta:** o caderno aprovado pelos doze critérios (`producao/esteira/04-direcao-de-arte.md`, passo 6.4), com a data e o nome no `identidade.md`. Quem decide é Matheus Castro Oliveira de Luna Garcia ou outro sócio de desenvolvimento; nunca Gabriel Ribeiro Ota Yida sozinho (`producao/esteira/01-processo.md`, seção 1). Também a avaliação anti-IA do plano, sobre as telas, sem escolha por omissão sem motivo.
- **Pare e pergunte:** na N1 (o material), na N2 (a história), na N3 (a rota) e na aprovação do caderno. O condutor pode juntar paradas, por escrito. Toda parada vai a ele no PDF de decisões (`producao/esteira/12-inspiracao-e-referencias.md`, seção 6.4), nunca como pergunta no chat; o caderno é o PDF da aprovação. **Nenhuma linha de código do site antes da aprovação do caderno.**
- **O prazo** (desde 15.11.2026; seção 3): **a direção curta**, até o caderno curto aprovado, na manhã do dia do MVP (D+1), antes do código dele; **a direção completa**, até o caderno completo aprovado, entre D+2 e D+4, antes da primeira checagem.

### Etapa 5 · Conteúdo — `/conteudo`

- **Entra:** o `briefing.md`, a lista de normas (etapa 3), o caderno da direção aprovado (o texto que as telas-chave mostram), o rascunho da N2 e `producao/esteira/10-texto-e-conteudo.md`.
- **Faz:**
  1. **O `conteudo/ROTEIRO.md`,** a partir do rascunho da N2: as páginas do plano, dentro do limite, e cada fato com a sua origem no briefing.
  2. **Os textos reescritos** em `conteudo/*.ts`:
     - `negocio.ts`: razão social, CNPJ, endereço, coordenadas, registro, expediente, fechamentos, prazo de resposta, tipo do schema.org, faixa de preço;
     - `site.ts`: as páginas, os textos, a ação e a mensagem;
     - `legal.ts`: os blocos do aviso de privacidade que valem, e os do módulo, se houver.

     Apague a marca `[EXEMPLO]` de cada arquivo reescrito.
  3. **Os metadados por página:** "Página · Marca"; no início, "Marca · o que faz, onde".
  4. **`npm run pronto`:** as falhas que restarem são as do briefing ou da construção.
- **Porta:** cada fato tem origem; nenhum superlativo sem prova; as vedações aplicadas.

### Etapa 6 · Construção — `/construir`

- **Entra:** o caderno da direção aprovado (as telas-chave em `material/direcao/`, o HTML em `direcao/`, o `app/identidade.css`), `04-construcao.md`, a estrutura de páginas do nicho e as funcionalidades do plano (`producao/esteira/14-funcionalidades/`). **Sem o caderno aprovado no `identidade.md`, a etapa não começa** (`producao/esteira/00-principios.md`, seção 7.1).
- **Faz, em dois passes, nesta ordem, cada um com foco total, nunca os dois juntos** (`producao/esteira/00-principios.md`, seção 5). O "Estado" do `CLAUDE.md` registra o passe em curso.

  **N6 · o passe da mesa** (1440 px):
  1. **As páginas, a partir das telas-chave aprovadas**, cena a cena, com os mesmos `data-ancora` e o mesmo `app/identidade.css`, no nível dos premiados (`producao/esteira/19-o-padrao-atlas.md`, seção 4.2); as cenas que não têm tela própria seguem o sistema do caderno:
     - das páginas de fábrica, só as funções (`04-construcao.md`, seção 2b);
     - criar as novas pela receita;
     - apagar a marca `[EXEMPLO]` de cada página reescrita.
  2. **As funcionalidades do plano:** a do ofício, no Profissional e no Completo; a peça-assinatura e a segunda funcionalidade, no Completo.
  3. **Os módulos** (`modulos/README.md`): as dependências deles já estão aprovadas (o `nodemailer` e o `mysql2`, desde 08.10.2026).
  4. **As fotos, já escolhidas e recortadas na direção** (etapa 4), preparadas por `preparar-fotos` nos pixels de tela das molduras das telas-chave, com o `alt` em `conteudo/`, e a ampliação efetiva conferida (`node ferramentas/regua/conferir-imagem.mjs`); o repertório de banco, com a licença em `registros/licencas-de-imagem.md` (`producao/esteira/08-imagem-e-fotografia.md`, seção 2.2). As fotos do cliente quase não se alteram: o recorte, a exposição e a cor dentro do natural, nenhum filtro nem véu sobre rosto (`producao/esteira/08-imagem-e-fotografia.md`, seção 5.1). Desde 10.11.2026: as fotos recebidas se conferem contra a folha de luz de cada plano (`producao/esteira/modelos/folha-de-luz.md`), e o recorte de contorno sai por `node ferramentas/recortar-contorno.mjs <original> <nome> --moldura=<px> --conferir`, com a diferença zero e o recorte 1:1 registrados no `decisoes.md` (o de pessoa, só com a autorização que o cite). O vídeo, junto das fotos, por `node ferramentas/preparar-video.mjs` (desde 10.11.2026).
  5. **O movimento do roteiro aprovado** (`producao/esteira/09-movimento.md`), pelos tokens de `app/movimento.css` e `lib/movimento.ts` (seção 16), pelo protótipo da N5, acabado na mesa, com as técnicas da lista aprovada (`producao/esteira/13-tecnologia-e-estrutura.md`, seção 10.0) e as passivas onde o objeto as pede, sem cota (`node ferramentas/regua/conferir-passivas.mjs`). Os trechos de shader do protótipo vão a `lib/glsl/` do site, com o `LICENCA-<origem>.txt` ao lado, a linha de origem no alto e a linha no `decisoes.md` (`producao/componentes/glsl/README.md`; desde 10.11.2026). Desde 10.11.2026, também: cada cena assa o seu pôster (`node ferramentas/assar-poster.mjs --seletor=… --nome=… --arquivos=…`; o `npm test` acusa a cena mudada sem o pôster novo), as peças de `producao/tecnicas/` se copiam com o pacote delas, e o som, se a rota o declarou, pela chave da base (`components/ilhas/chave-do-som.tsx`; `producao/esteira/09-movimento.md`, seção 15.9). A cena se constrói pela partitura da N5 (`lib/cenas/<cena>.ts`, com `lib/cena.ts`), e o número que conta, por `lib/contar.ts` (desde 10.11.2026).
  6. **A cada página:** `npm run build`; a captura a 1440 px, a dpr 2, ao lado da tela aprovada e sobre ela, a 50%; a conferência de fidelidade das âncoras (`node ferramentas/conferir-fidelidade.mjs --base=http://localhost:3100 --tela=<cada tela da página>`; `03-da-identidade-ao-codigo.md`, seção 1, item 8) e a da escala (`node ferramentas/regua/conferir-escala.mjs --base=http://localhost:3100 --pagina=<cada página>`). O que se afastar da tela aprovada segue uma de duas vias (REVISTO em 10.11.2026, pelo condutor; correção P7; o protocolo e o registro são a lacuna G11; antes, todo afastamento ia ao condutor antes de ficar): Desde 10.11.2026, também a das camadas (`node ferramentas/regua/conferir-camadas.mjs`) e, na página com vídeo, canvas ou cena ligada à rolagem, o contraste em movimento (a passagem 3b da régua).
     1. **O desvio** (a construção não alcançou a tela, ou mudou o que é **invariante da direção**: o conceito, a paleta e os papéis da cor, o tom, a foto e o tratamento dela, o texto, as famílias e a escala, o mapa de valor, a peça-assinatura e a lista "Decidido"): vai ao condutor antes de ficar, como sempre.
     2. **A melhoria emergente** (a versão construída faz melhor o que a tela pedia, sem tocar os invariantes: a interação que a tela não mostrava, a composição a 1920 px, o ritmo da rolagem, o detalhe de um estado): entra se a comparação às cegas (`producao/qualidade/11-design-e-anti-ia.md`, seção 11.6.4) a preferir nas duas ordens, por dois dos três críticos, contra a tela aprovada. Fica no `decisoes.md` e em `registros/lapidacao.md` (e em `direcao/emergentes.json`, uma entrada por âncora, com o eixo, os votos nas duas ordens, a data e os PNG de antes e de depois; com ele, `node ferramentas/conferir-fidelidade.mjs --emergentes` troca a falha de caixa da âncora emergente por aviso, e a família e o tamanho nunca viram emergente; G11), com a tela, a captura e o resultado da comparação, e o condutor a vê **em lote na porta da mesa** (item 8), sem parada a cada caso; ele pode desfazê-la ali. As melhorias de uma página vão à comparação num lote só: um pedido por crítico, com os pares de todas elas. Nada que toque a norma, a acessibilidade ou o direito de imagem entra por esta via, e a emergente passa pela régua, pela régua dos quadros e pela fidelidade da escala como qualquer página.

     O celular não se julga neste passe: o que é da mesa vai com o prefixo `lg:`, e o valor sem prefixo fica para o passe 2.
  7. **N8 · As rodadas de polimento** (`producao/esteira/19-o-padrao-atlas.md`, seção 8.4), contra as telas aprovadas e as referências da direção: em cada uma, as capturas a 1440 px, a dpr 2, com o movimento normal, as telas aprovadas e o quadro de referências premiadas ao lado, **os críticos de fora** (agentes novos, sem o histórico da construção, com os textos de `producao/qualidade/11-design-e-anti-ia.md`), que dão a nota do júri e dizem o que manter, o que acrescentar ou elevar e o que tirar; a lista de acabamentos esperados (os estados, a seleção, o cursor, o foco desenhado, a 404, o cartão de compartilhamento, a transição de página, o detalhe tipográfico, o rodapé que fecha a história); desde 10.11.2026, os fins dos fluxos, pelas telas do pico e do fim (a confirmação, o e-mail, o lembrete, o erro), e o sinal em repouso (o vínculo sublinhado, o botão com forma de botão); e a tira das aberturas refeita sobre o site (`node ferramentas/fotografar.mjs --aberturas`), sem dispositivo vizinho repetido (`producao/esteira/05-tipografia.md`, seção 6.0, item 5a). O registro de cada rodada vai a `registros/lapidacao.md`.
  8. **A porta da mesa:** as capturas a 1440 px ao lado das telas aprovadas, a fidelidade (`node ferramentas/conferir-fidelidade.mjs --base=http://localhost:3100`, todas as telas) e a escala sem falha, a tira das aberturas (`node ferramentas/fotografar.mjs --aberturas`, desde 10.11.2026), o desvio decidido pelo condutor; a lista das melhorias emergentes (item 6), com o antes e o depois, que o condutor confirma ou desfaz (desde 10.11.2026, P7); o teste da vitrine (lado a lado com as referências-alvo, e só com elas: `producao/esteira/00-principios.md`, seção 9); a mesa no motor do Safari e no Firefox, ao lado das capturas do Chrome (`node ferramentas/fotografar.mjs --navegador=webkit` e `--navegador=firefox`; desde 10.11.2026; o Safari do Mac, por pessoa, antes da publicação: `producao/qualidade/14-ciclo-de-qa.md`, seção 4, item 10); a régua sem falha nas larguras de mesa; e a avaliação anti-IA na mesa, a página chapada inclusive, com a contagem de cada efeito e de cada molde por página, sem nada em série (`producao/esteira/20-repeticao-dentro-do-site.md`, seção 3). O espelho no Figma, se o condutor o quiser, recebe as capturas ao lado das telas.
  - **Pare e pergunte:** a mesa construída, lado a lado com as telas.

  **N7 · o passe do celular** (390 px), só depois da porta da mesa:
  1. **As telas do celular desenhadas** a 390 × 844, no caderno (`direcao/`), a partir das que o caderno aprovado já traz (a capa e, no [P] e no [C], mais duas; P9), cada cena recomposta, e não encolhida, com a versão de toque de cada momento, e a tabela "O premium no celular" do `identidade.md` (`producao/esteira/09-movimento.md`, seção 11). **Pare e pergunte:** as telas do celular, antes do código do celular.
  2. **As mesmas páginas, inteiras, no celular,** pelas telas aprovadas, com o gesto 1:1 e o elástico no gesto próprio (a folha, a galeria) e a área segura em tudo que é fixo (`producao/esteira/09-movimento.md`, seção 16; desde 10.11.2026): a disposição própria de cada peça (`producao/esteira/07-composicao.md`, seção 8), a versão de toque de cada momento, o vídeo e as fotos na versão do celular, o formulário com o teclado certo. Desde 10.11.2026: a cena WebGL decide aqui se o celular a recebe viva ou só o pôster assado como a cena inteira, sem WebGL (o caminho do site de Andreia Meireles, 07.11.2026), pela régua dos quadros no celular 4×. O arraste da folha e da galeria sai de `lib/arraste.ts`, e o vídeo do celular, de `preparar-video --celular=9:16` (desde 10.11.2026).
  3. **A cada página:** `npm run build` e a conferência a 390 px e no celular deitado (844 × 390), com a escala a 390 px. A mesa só se mexe para corrigir defeito; mexeu, reabre a porta dela.
  4. **As rodadas de polimento no celular (N8),** como na mesa, a 390 px: a assinatura na primeira tela, a versão de toque de cada momento, os críticos de fora.
  5. **A porta do celular:** as capturas a 390 px ao lado das telas do celular aprovadas, o teste da vitrine no celular, a régua inteira (as larguras de toque, o celular deitado e a barreira do travamento no aparelho médio, na passagem 2b) e a avaliação anti-IA no celular, com a contagem da série a 390 px.
  - **Pare e pergunte:** o celular construído, no aparelho real.
- **Construção em partes** (mais de um agente, ou um redesenho): o contrato, os patches sobre árvore fixa, a integração, a crítica e a verificação independente, como etapas separadas (`producao/esteira/19-o-padrao-atlas.md`, seção 8.8). O contrato de cada parte inclui as telas aprovadas e as âncoras dela.
- **Porta:** o build sem erro; as páginas do plano completas, com texto e fotos reais; as portas da mesa e do celular, nesta ordem.

### Etapa 7 · Verificação — `/verificar` (N9, a avaliação)

- **Antes:**
  - **Compilar e servir**, em segundo plano. No modo servidor, reinicie o `server.js` depois do build.
  - **Se a primeira tela mudou:** `capturar-compartilhamento`, e compilar de novo.
  - **Na primeira verificação do site:** o mapa do projeto e a matriz de risco (`producao/qualidade/00-entender-o-projeto.md`, seções 8 e 9).
- **A porta do rascunho:** os itens de `producao/qualidade/14-ciclo-de-qa.md`, seção 3, entre eles, desde 08.11.2026, a nota do júri (o item 11). O que depende de pessoa fica "pendente", com o nome, no relatório.

  | # | Item | Como |
  |---|---|---|
  | 1 | A régua inteira, sem falha; cada aviso com decisão. A régua dos quadros sem falha, em duas sessões. As passivas sem falha, e nada mudando na pausa (`producao/esteira/09-movimento.md`, seção 14) | `npm run regua -- --base=http://localhost:3100`; `node ferramentas/regua/quadros.mjs --base=http://localhost:3100 --pagina=<cada página>`; `node ferramentas/regua/conferir-passivas.mjs --base=http://localhost:3100 --pagina=<cada página>`; `node producao/ferramentas/conferir-pausa.mjs http://localhost:3100 <cada página>` |
  | 2 | A avaliação anti-IA, sem marca de peso alto (trocada pelo que a marca pede, e não só tirada) | `node ferramentas/fotografar.mjs --movimento`; `producao/esteira/11-anti-ia.md`; `producao/qualidade/11-design-e-anti-ia.md`, seção 3 |
  | 3 | A lista de 22 itens | `producao/qualidade/11-design-e-anti-ia.md`, seção 5 |
  | 4 | As normas do nicho no texto, frase a frase | `producao/qualidade/10-conteudo-normas-e-texto.md`, seção 3 |
  | 5 | A tabela de afirmações: todo número com fonte | `producao/qualidade/00-entender-o-projeto.md`, seção 7; o `conteudo/ROTEIRO.md` |
  | 6 | A leitura do texto em voz alta, inteiro, no celular | Pessoa: decisão registrada |
  | 7 | [P][C] A funcionalidade do ofício, de ponta a ponta, com e sem script | `producao/qualidade/05-ponta-a-ponta.md` |
  | 8 | O roteiro de teclado e o roteiro curto do leitor de tela | `producao/qualidade/06-acessibilidade.md`, seções 4 e 5 |
  | 9 | O rascunho no endereço temporário, com `X-Robots-Tag: noindex, nofollow` | Etapa 8 |
  | 10 | A nota do júri pelos três críticos de fora (design, usabilidade, criatividade, conteúdo), com a meta do rascunho do plano (`producao/qualidade/11-design-e-anti-ia.md`, seção 11.8) | `producao/qualidade/11-design-e-anti-ia.md`; `producao/esteira/19-o-padrao-atlas.md`, seção 8.5 |
  | 12 | A checagem da percepção premium, 20 itens (desde 10.11.2026; o item 12 de `producao/qualidade/14-ciclo-de-qa.md`, seção 3) | `producao/qualidade/11-design-e-anti-ia.md`, seção 12 |

- **A nota do júri (N9, o item 11):** os três críticos de fora (`producao/qualidade/11-design-e-anti-ia.md`) pontuam o site pelos critérios do Awwwards (design 40%, usabilidade 30%, criatividade 20%, conteúdo 10%), ao lado das telas aprovadas e das referências-alvo, com as capturas a dpr 2 e os vídeos dos momentos. A meta é a do rascunho do plano, com a margem do painel (`producao/qualidade/11-design-e-anti-ia.md`, seção 11.8). A nota vai ao relatório de QA. Uma rodada só, dentro das 24 horas; acima do piso e abaixo da meta, o rascunho vai ao cliente com a nota e a distância, e as rodadas seguintes passam à etapa 9 (seção 11.8, regra 4).
- **As conferências da direção:** a escala (`node ferramentas/regua/conferir-escala.mjs`), a cor contra o mapa de valor (`node ferramentas/regua/conferir-cor.mjs`) e a ampliação efetiva das fotos (`node ferramentas/regua/conferir-imagem.mjs`), em cada página, a 1440 e a 390 px (portadas pelo `novo-site`; num site anterior a 08.11.2026, em `producao/qualidade/regua/`).
- **E também:**
  - `npm test`;
  - `npm run pronto` (no exemplo, com `-- --exemplo`);
  - `npm audit --omit=dev`, sem vulnerabilidade alta na árvore de produção (`producao/esteira/18-publicacao-e-manutencao.md`, seção 2);
  - a revisão de sentido (`producao/esteira/01-processo.md`, etapa 7): erro de domínio, erro estético, ferramenta magra.
- **O Lighthouse** no protocolo de `producao/qualidade/08-desempenho.md` entra antes da **publicação** (`producao/esteira/03-planos.md`, seção 9).
- **O relatório de QA:** `registros/relatorio-de-qa--rascunho--<aaaa-mm-dd>.md` (modelo: `producao/qualidade/modelos/relatorio-de-qa.md`; gabarito: `producao/exemplo/`).
- **Porta:** os itens que bloqueiam, verdes. Sem isso, o rascunho não sai.

### Etapa 8 · O MVP e o rascunho, no endereço temporário — `/publicar mvp` e `/publicar rascunho`

- **Cada implementação vai ao endereço temporário sem novo pedido** (`producao/esteira/18-publicacao-e-manutencao.md`, seção 6.4); o envio ao cliente e o que sai da regra, só com pedido explícito.
- **Quando** (seção 3): o MVP no fim do D+1, o dia inteiro dele; a mesa da primeira checagem até D+5; o rascunho (o site completo) até D+9, para a segunda checagem.
- **Faz:**
  1. **Estático:** `RASCUNHO=1 npm run build`, que grava o `X-Robots-Tag` no `.htaccess`, e envio pela seção 3.3 de `producao/esteira/18-publicacao-e-manutencao.md`.
  2. **Servidor:** o web app (seção 2 de lá); o endereço `*.hostingersite.com` leva o `X-Robots-Tag` pelo nome (`next.config.ts`), e o `SITE_HOMOLOGACAO=1` fica como reforço; na virada do domínio, desliga-se.
  3. **A conferência no endereço temporário.**
  4. **O MVP é apresentado ao cliente no fim do D+1,** por Gabriel Ribeiro Ota Yida, com o condutor; depois, o vínculo e a mensagem do MVP. Nas checagens, o vínculo e a mensagem da véspera (`producao/esteira/01-processo.md`, seção 3).
- **Porta:** o MVP e o rascunho são protótipos navegáveis, não o site publicado. O MVP passa pela régua de acessibilidade e de conformidade; o rascunho, pela porta da etapa 7.

### Etapa 9 · As duas checagens (as rodadas) — `/rodada <pedido>`

- Duas checagens incluídas, no D+5 e no D+10 (seção 3); cada uma é uma rodada. O que o cliente manda entre elas entra na lista da seguinte.
- Cada pedido:
  - vai para o `decisoes.md`;
  - o que excede o plano é orçado antes (Página adicional, funcionalidade, módulo, a terceira rodada);
  - o que fere a norma é recusado com o artigo.
- Ao fim de cada checagem, a lista dos pedidos, com a resposta a cada um, vai ao cliente por escrito.
- A régua roda a cada rodada.
- **Porta:** na primeira, a direção aprovada pelo cliente por escrito (mensagem basta); na segunda, o aceite do que vai ao ar; e a régua passa.

### Etapa 10 · Conformidade — `/conformidade`

- A porta de `producao/esteira/17-conformidade-e-normas.md`, seção 9, item por item, com a prova.
- Quem confere: a definir pelos sócios (a função era de Matheus Azevedo Abreu, que saiu da sociedade em 28.11.2026; decisão 55).
- **Porta:** todos os itens marcados; o que depender do advogado fica pendente, com data.

### Etapa 11 · Publicação — `/publicar site`

- **A virada do domínio, só com pedido explícito dos sócios.** Depois dela, cada implementação vai ao domínio pela seção 6.4 de `producao/esteira/18-publicacao-e-manutencao.md`.
- **Antes:**
  - a reavaliação anti-IA com o texto e as fotos finais;
  - `npm run pronto` sem falha;
  - a conferência manual (`producao/qualidade/14-ciclo-de-qa.md`, seção 4), com os dois itens de 10.11.2026: o teste da tarefa com pessoas, no rascunho (item 9; `producao/qualidade/modelos/teste-da-tarefa.md`), e o navegador do júri (item 10).
- **Publicar:** pelo modo do `CLAUDE.md`.
- **Conferir no ar** (`producao/esteira/18-publicacao-e-manutencao.md`, seção 5):
  - os cabeçalhos e a compressão (`curl -sI`);
  - o `www` e o HTTP;
  - a 404;
  - o cartão do WhatsApp;
  - a régua contra o endereço real;
  - a busca e as IAs, em todo plano: o `robots.txt`, o mapa do site, o `llms.txt` e o `texto-do-robo`; no cliente, o IndexNow e a lista do dono (seções 5, itens 16 a 20, e 5.1 de lá; `producao/esteira/21-busca-e-ias.md`).
- **Porta:** a conferência sem falha. A segunda parcela é cobrada aqui.

### Etapa 12 · Entrega (comercial)

Gabriel Ribeiro Ota Yida e quem os sócios definirem para o suporte (decisão 55). O Claude Code prepara o resumo do que foi entregue, se pedido. Na Condição de Fundação, o estudo de caso começa aqui, com número verificável.

- **O guia do dono** (desde 10.11.2026), no site com área restrita ou formulário: o Claude Code o escreve pelo modelo (`producao/esteira/modelos/guia-do-dono.md`), com as capturas do painel feitas com dados de teste. Depois, refaz cada tarefa no site publicado seguindo só o guia e exporta o PDF para `material/entrega/`.
- **Pendente de decisão:** o texto do pedido do titular, com quem os sócios definirem para a parte legal (decisão 55), e quem apresenta o guia ao cliente, com Gabriel Ribeiro Ota Yida (`producao/estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`, E1 e E3). Até lá, valem as frases provisórias do modelo.

### Etapa 13 · Manutenção — `/manutencao <mudança>`

- **A mudança:** em `conteudo/` ou em `public/`.
- **Antes de ir ao ar:** `npm test`, `npm run build`, `npm run pronto` e a régua.
- **O registro:** no `decisoes.md` e no "Estado".
- **A publicação:** só com pedido.

### Etapa 14 · O aprendizado do kit — `/aprendizado` (desde 10.11.2026, pelo condutor)

O que o site ensinou ao kit volta para ele. O registro é `registros/aprendizado-do-kit.md` (modelo: `producao/esteira/modelos/aprendizado-do-kit.md`).
- **Durante o site inteiro:** cada atrito com o kit vira uma linha na hora, sem parar o trabalho (a seção 1 do modelo). Os atritos são de quatro tipos: o defeito, a falta, o excesso e a contradição.
- **O fecho,** logo depois da porta da etapa 11:
  - a seção 2, com as medidas que já estão nos registros: os prazos, as notas, o tirar e o acrescentar, os pedidos e as ferramentas que mudaram decisão;
  - as propostas da seção 4, com o arquivo e a seção do kit. O corte vale tanto quanto o acréscimo.
- **Aos 30 dias no ar:** a seção 3, com a régua no domínio, os acessos ([P][C]) e as marcações contadas pelo cliente. A linha das marcações espera o número pedido por Gabriel Ribeiro Ota Yida (Pendente de decisão: `producao/estudos/2026-11-10-limitantes-de-design/correcoes/espera.md`, E2). Uma contagem nova no servidor também segue Pendente de decisão, com quem os sócios definirem para a parte legal (decisão 55) (`producao/esteira/14-funcionalidades/04-relatorio-de-acessos.md`, seções 7 e 8; `espera.md`, E4).
- **Pare e pergunte:** cada proposta ao condutor, no PDF de decisões (`producao/esteira/12-inspiracao-e-referencias.md`, seção 6.4), nunca como pergunta no chat. A aceita entra no kit no repositório do Atlas, e nunca em `producao/` do cliente.
- **Porta:** toda proposta com a decisão e a data.

## 3. O calendário do cliente (DECIDIDO pelos três sócios em 11.11.2026; fixado em 15.11.2026)

A regra, as mensagens ao cliente e o objetivo estão em `producao/esteira/01-processo.md`, seção 3. Aqui, o que o Claude Code faz em cada janela. D0 é o dia do `briefingCompletoEm` da ordem; o D+1, o dia seguinte, é inteiro do MVP (o formulário com os ●, as fotos e o logotipo originais e o contrato no grupo); os dias são corridos; o calendário é o mesmo em todo plano. O `novo-site` escreve as cinco datas no `CLAUDE.md` do site.

| Quando | Etapa | Saída | Parada |
|---|---|---|---|
| **D0, ao receber** (ou no começo do D+1) | 2 e 3 | O repositório compilando, com a régua rodando; as fotos conferidas no recebimento; as normas do nicho | — |
| **D+1, a manhã** | 4 (N1, N2, N3 curtas) | A imersão, a estratégia e a voz; o quadro de referências; dois ou três conceitos, uma rota cada, com os tokens | **A rota** (o condutor) |
| **D+1, até o meio do dia** | 4 (N4 curta) | O caderno curto: a rota, a capa e uma página interna, na mesa e no celular, em PNG e PDF | **A aprovação do caderno curto**, que abre o código |
| **D+1, a tarde** | 5 e 6 (o MVP) | O conteúdo das páginas; o MVP do plano (`producao/esteira/03-planos.md`, seções 3.7, 4.7 e 5.7) na composição da rota, com o texto e as fotos reais, a mesa e o celular legíveis, as entradas do movimento; a Agenda fica para a versão da segunda checagem | — |
| **D+1, o fim da tarde** | 8 (`/publicar mvp`) | A régua sem falha de acessibilidade e de conformidade; o MVP no endereço temporário, com `noindex`; a conferência; o roteiro da apresentação (a direção e o porquê, o caminho pelas páginas, o que vem até a primeira checagem), para o condutor e Gabriel Ribeiro Ota Yida | **O pedido de publicação** |
| **D+1, o fim do dia** | 8 (a apresentação) | **O MVP apresentado ao cliente**; as primeiras impressões no `decisoes.md`, para a lista da primeira checagem; o vínculo e a mensagem do MVP | — |
| **D+2 a D+4** | 4 (N4 e N5 completas) | As telas-chave de todas as páginas, o protótipo de movimento, o caderno completo | **A aprovação do caderno completo** |
| **D+3 a D+5** | 6 (N6) | A mesa construída pelas telas aprovadas, página a página, publicada no endereço temporário | **A porta da mesa** |
| **D+5** | 9 (a primeira checagem) | A lista da primeira rodada, com a resposta a cada pedido (`/rodada`) | O cliente aprova a direção |
| **D+5 a D+7** | 9 e 6 (N7) | A primeira rodada aplicada; as telas do celular | **As telas do celular** |
| **D+7 a D+9** | 6 (N7, N8) e 7 (N9) | O celular construído; o polimento; as funcionalidades; a porta do rascunho; o rascunho publicado (`/publicar rascunho`) | **A porta do celular**; o pedido de publicação |
| **D+10** | 9 (a segunda checagem) | A lista da segunda rodada; o que a publicação pede do cliente | O aceite do que vai ao ar |
| **D+10 a D+12** | 9 e 11 | A segunda rodada aplicada; o domínio apontado; a reavaliação anti-IA final | — |
| **D+12 a D+14** | 10 e 11 (`/conformidade`, `/publicar site`) | A porta de conformidade; o site no domínio; a conferência no ar | **O pedido de publicação** |
| **D+15** | 12 | A entrega final: o resumo, o guia do dono, os acessos | — |

**A direção de arte em dois tempos.** A curta (a manhã do D+1) segue a N1 a N4 com a mesma porta (o caderno aprovado antes do código: `producao/esteira/00-principios.md`, seção 7.1), mas com uma rota por conceito e duas telas; a completa (D+2 a D+4) estende a rota aprovada a todas as páginas, sem trocar de rota, salvo pedido do condutor. As paradas do condutor no dia do MVP se respondem na hora: se ele não responde, o relógio não para, e o Claude Code avisa no relatório que a parada está aberta e o que fica em risco.

**As fotos que faltam.** O MVP sai com as fotos que chegaram no D0; a sessão de fotos que falta (no Profissional e no Completo, pelo sócio do briefing; ou a do fotógrafo do cliente) se marca para antes da primeira checagem, e os originais entram nas telas da direção completa.

**No `CLAUDE.md` do site,** o `novo-site` escreve, desde 15.11.2026, a hora do D0 e as datas do MVP, da primeira e da segunda checagem e da entrega final; o "Estado" registra cada marco cumprido e cada deslocamento (o atraso do cliente, com a data).

**A medir.** Nenhuma janela foi cronometrada num cliente com o calendário desde o D0; medem-se no próximo cliente de cada plano, e esta tabela se corrige.

## 4. Os comandos e as ferramentas

| Comando | Quando | Sandbox |
|---|---|---|
| `npm ci` | Uma vez, depois do `novo-site`; com `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` | Desligado (rede) |
| `npm run dev` | Para ver uma mudança; **nunca para medir** | — |
| `npm run build` | Antes de toda medição; roda o TypeScript; o `postbuild` grava o `.htaccess` (estático) ou prepara o standalone (servidor) | — |
| `npm run estatico` | Serve `out/` na 3100, comprimido e com os cabeçalhos do `.htaccess`. Em segundo plano: não retorna | Desligado, para o Chrome acessar a porta |
| `SAIDA=servidor npm run build && PORT=3100 npm run servidor` | O modo servidor (formulário, Agenda): o `server.js` do standalone, como a Hostinger o roda. Em segundo plano; reinicie a cada build. O `SAIDA` só é preciso quando o padrão do `next.config.ts` é o estático | — |
| `npm run regua -- --base=http://localhost:3100` | A régua (`producao/qualidade/02-regua.md`): ~45 s em 5 páginas | Desligado |
| `node ferramentas/regua/quadros.mjs --base=http://localhost:3100 --pagina=<cada página>` | A régua dos quadros (`producao/qualidade/02-regua.md`, seção 12), em duas sessões | Desligado |
| `node ferramentas/regua/conferir-passivas.mjs --base=http://localhost:3100 --pagina=<cada página>` | As passivas e a cobertura (`producao/esteira/09-movimento.md`, seção 14) | Desligado |
| `node producao/ferramentas/conferir-pausa.mjs http://localhost:3100 <cada página>` | A pausa e o movimento reduzido: 0 pixel muda | Desligado |
| `npm test` | Os testes de unidade (base e módulos) | — |
| `npm run pronto` | A conferência de conteúdo antes do rascunho e da publicação | — |
| `node ferramentas/baixar-fonte.mjs "<Família:wght@400..700>" titulo\|texto` | Na direção de arte | Desligado (rede) |
| `node ferramentas/conferir-fotos.mjs <pasta dos originais>` | No dia em que as fotos chegam (N1): o lado maior, a origem, o perfil e a moldura que cada original aguenta; reprova a cópia de aplicativo. Num site anterior a 08.11.2026, `node producao/base/ferramentas/conferir-fotos.mjs` | — |
| `npm run direcao [-- --servir=3620] [--celular]` | As rotas, as telas-chave e o caderno da direção, do HTML ao PNG a dpr 2 e ao PDF (N3 a N5), pelo `ferramentas/exportar-direcao.mjs` da base (`03-da-identidade-ao-codigo.md`, seção 0); `--servir` deixa o caderno servido para a conferência da escala | Desligado (Chrome) |
| `npm run escala` | A escala da direção, de `app/escala.ts` para `app/escala.css` (N3, na rota escolhida); o `prebuild` e o `pronto` recusam a folha desatualizada (`producao/esteira/05-tipografia.md`, seção 6.0) | — |
| `node ferramentas/regua/conferir-escala.mjs --base=<endereço> --pagina=<cada página>` | Nenhum tamanho fora da escala e o mesmo h1 em todas as páginas, a 1440 e a 390 px (`producao/esteira/05-tipografia.md`, seção 6.0): sobre as telas-chave (com o caderno servido: `--base=http://127.0.0.1:3620/direcao --pagina=/caderno.html`) e em cada passe | Desligado (Chrome) |
| `node ferramentas/regua/conferir-cor.mjs <endereço>` | A estrutura de cor contra o mapa de valor do `identidade.md`: os fundos, os cortes e as emendas (`producao/esteira/06-cor-forma-e-superficie.md`) | Desligado (Chrome) |
| `node ferramentas/regua/conferir-imagem.mjs <endereço>` | A ampliação efetiva de cada foto, a 1440 e a 390 px (`producao/esteira/08-imagem-e-fotografia.md`) | Desligado (Chrome) |
| `npm run fotos -- <foto> <nome> --moldura=<px CSS> [--celular=390] [--proporcao=3:2] [--topo=0.5]` | A cada foto, nos pixels de tela das molduras das telas-chave, pelo `sharp` que a base traz, com a qualidade pelo SSIMULACRA 2 quando ele está instalado (as opções da versão da base em uso: `ferramentas/README.md`) | — |
| `node ferramentas/capturar-compartilhamento.mjs` | Sempre que a primeira tela mudar; depois, compilar de novo | Desligado (Chrome) |
| `npm run paleta` | O contraste dos pares de cor da identidade, antes de construir | Desligado (Chrome) |
| `node ferramentas/gerar-icones.mjs` | O `apple-icon.png` e o `favicon.ico`, do `icon.svg` | Desligado (Chrome) |
| `node ferramentas/gerar-mapa.mjs [--lat --lon --raio]` | O mapa do bairro do OpenStreetMap (`--sem-mapa` grava o componente vazio) | Desligado (rede) |
| `node ferramentas/fotografar.mjs [--cenas] [--quadros] [--video] [--reduzido]` | As capturas pelo protocolo de `producao/qualidade/11-design-e-anti-ia.md`, seção 11.3, em `material/capturas/`: em PNG, a mesa a dpr 2 e o celular a dpr 3, com o movimento normal, que é o que o crítico vê; `--cenas`, uma por altura de tela; `--quadros`, a tira da rolagem; `--video`, a rolagem (pede `npx playwright install ffmpeg`); `--reduzido`, a versão reduzida. O `--movimento` de antes continua aceito, sem efeito | Desligado (Chrome) |
| `node producao/ferramentas/estudar-referencia.mjs <endereço> [--slug=] [--premio=]` | O estudo de cada referência do quadro (N3), parado e em movimento, com a ficha em `material/referencias/<slug>/`; para no `robots.txt` e no desafio de robô, sem contorná-los (`producao/esteira/12-inspiracao-e-referencias.md`, seção 6; desde 10.11.2026) | Desligado (Chrome e rede) |
| `node ferramentas/fotografar.mjs --percurso[=40] [--pagina=<endereço>]` | O percurso padronizado dos críticos (a rolagem, o ponteiro na ação, o Tab, o vídeo; com e sem movimento reduzido), sobre o caderno servido, os protótipos ou o site, em `material/capturas/<data>/percurso/` (desde 10.11.2026, G3) | Desligado (Chrome) |
| `node ferramentas/fotografar.mjs --navegador=webkit\|firefox [--pagina=<endereço>]` | A mesa no motor do Safari e no Firefox, a 1440 px, em `material/capturas/<navegador>/`, ao lado das do Chrome (N6, a porta da mesa; desde 10.11.2026). Pede `npx playwright install webkit firefox` | Desligado |
| `ferramentas/teste-de-cinco-segundos.html`, aberto no Chrome; depois, `node ferramentas/resumir-teste.mjs` | O teste de cinco segundos e das palavras, uma pessoa de cada vez, sem rede nem armazenamento; o resumo com os limites do passo 6.3 em `material/direcao/teste/resumo.md` (desde 10.11.2026, G4) | — |
| `node producao/ferramentas/portar-regua.mjs .` | Quando a régua do Atlas mudar: porta de novo, sem editar à mão | — |

## 5. O relatório de cada etapa

Ao fim de cada etapa, a resposta ao usuário traz, nesta ordem:
1. **O que foi feito:** os arquivos e as seções, com o caminho.
2. **As medidas:** a régua (falhas e avisos), o `pronto`, os testes, o script e as fontes em KB, com o antes e o depois quando houver.
3. **O que ficou pendente,** e de quem depende: do briefing, do advogado, da aprovação, de uma dependência.
4. **A porta:** aberta ou fechada, e por quê.
5. **A etapa seguinte** e o comando dela.

E duas linhas gravadas:
- uma no "Estado" do `CLAUDE.md`: data, etapa, resultado;
- as decisões não óbvias no `decisoes.md`.

## 6. Quando algo dá errado

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| A régua acusa `script 457 KB` e `ERR_CONNECTION_RESET` | O site servido pelo `python3 -m http.server`, que não comprime e recusa conexões em paralelo | Sirva com `npm run estatico` (`ferramentas/servir.mjs`) |
| A régua mede uma versão antiga | O servidor antigo continua na porta, ou o build não rodou | `npm run build` antes; o `servir.mjs` relê os arquivos que mudaram. Confira com `curl` o HTML servido |
| `ERR_ABORTED` em `HEAD` de cada vínculo | O `HEAD` de conferência do Next no export estático; o Playwright o relata como abortado | Já não conta, desde a calibração 12 (`producao/qualidade/02-regua.md`, seção 6). Se aparecer, a régua do site é anterior: porte de novo |
| Rolagem lateral a 320 px com um botão "saindo da tela" | Duas classes de `display` na mesma variante (`hidden` e `inline-flex`) | O display num invólucro (`components/README.md`) |
| O marca-texto vira um traço vertical | A marcação quebrou de linha | `.marca-texto` é `inline-block` e `nowrap`: marque no máximo duas ou três palavras |
| `TS5097: import path can only end with '.ts'` | Falta `allowImportingTsExtensions` no `tsconfig.json` | Já vem na base; não tire |
| O build falha com "WhatsApp fora do formato" | O número em `conteudo/contato.ts` | Só algarismos, com o 55 e o DDD |
| O `gerar-htaccess` falha com o domínio | O domínio em `conteudo/contato.ts` com `www` ou `https://` | Só o domínio |
| O Chrome não abre (régua, fotos, capturas) | O sandbox do Claude Code | Rode com o sandbox desligado |
| A peça presa à tela some durante a troca de página e aparece de uma vez | `position: fixed` dentro da caixa da entrada: o `transform` faz dela a referência | No layout, ou num portal para o `<body>` (`producao/esteira/15-desempenho.md`, seção 5.15) |
| Uma mudança no site quebrou uma demo que ninguém tocou | A peça comum mudou (classe, componente) | Compare todas as rotas que a usam (`producao/qualidade/07-regressao-visual.md`, seção 1, item 3) |
| O agente devolve vazio, ou a saída estruturada se perde, depois de uma medida longa | Um agente de longa duração que precisa devolver saída estruturada terminou esperando algo em segundo plano: o turno acaba antes do resultado | Nesse agente, nada em segundo plano: comandos em primeiro plano, em pedaços que cabem no limite do comando, com o progresso em arquivo; a régua longa roda fora dele, ou o agente devolve o caminho do relatório |
| O `npm run pronto` acusa `[EXEMPLO]` | Arquivo de fábrica não reescrito | Reescreva pelo briefing e apague a marca. Nunca apague a marca sem reescrever |
| O caderno exportado sai sem a escala ou sem as cores | O `app/identidade.css` carregado direto, sem o Tailwind: o `@theme` só existe compilado | `npm run direcao`, que compila o `direcao/caderno.css` antes (`03-da-identidade-ao-codigo.md`, seção 0); o HTML carrega o `caderno.compilado.css` |
| A conferência da escala sobre o caderno diz "nenhum token --text-*" e aprova | O caderno aberto pelo `file://`: o Chrome não deixa ler as folhas | Sirva o caderno (`npm run direcao -- --servir=3620`) e confira pelo `http://127.0.0.1:3620/direcao` |
| O `npm run build` para no `prebuild` ("app/escala.css não confere com app/escala.ts") | O `app/escala.ts` mudou e a folha não foi gerada | `npm run escala`; a folha não se edita à mão |
| A conferência da escala reprova o h1 que muda entre as páginas | Classe de tamanho no `h1`, ou um tamanho em colchete | O h1 sem classe, pela folha global; os tamanhos só pelos papéis (`03-da-identidade-ao-codigo.md`, seção 3) |
| A página construída se afasta da tela aprovada | A composição da base, ou um ajuste feito sem voltar à tela | Volte à tela aprovada e às âncoras; o desvio que fica é decisão do condutor, registrada no `decisoes.md` |
| A fonte baixada não tem o peso que o título usa | A faixa pedida ao `baixar-fonte` | Peça a faixa variável que cobre os pesos usados; o CSS usa `font-synthesis-weight: none`, e o navegador não inventa negrito |
