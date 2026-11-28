---
tipo: regra
estado: vigente
atualizado: 2026-11-14
descricao: "Esta pasta é o kit inteiro: a esteira (`esteira/`), a qualidade (`qualidade/`), o protocolo e o roteiro (`00` a `04`), a base (`base/`), os módulos (`modulos/`), os gestos (`gestos/`), o catálogo de componentes de terceiros, com a…"
---

# producao/ · o kit de produção do Atlas Digital

Esta pasta é o kit inteiro: a esteira (`esteira/`), a qualidade (`qualidade/`), o protocolo e o roteiro (`00` a `04`), a base (`base/`), os módulos (`modulos/`), os gestos (`gestos/`), o catálogo de componentes de terceiros, com a licença conferida para site vendido (`componentes/`), as ferramentas (`ferramentas/`), os comandos do Claude Code (`claude/`), um exemplo resolvido (`exemplo/`) e, para estudo, os três sites de exemplo do Atlas em código e um Completo de saúde feito pelo próprio kit (`referencias/`). **Comece por `README.md`, seção "Comece aqui".** Esteira, qualidade e kit: ratificados em 08.10.2026, a pedido do usuário, e revistos em 08.11.2026, pelo condutor (Matheus Castro Oliveira de Luna Garcia), na reforma que fez da direção de arte a etapa principal (`esteira/00-principios.md`, seção 7.1).

- **Antes de qualquer código, a direção de arte:** feita a partir do negócio, do ponto de vista e do objetivo da marca do cliente e das dores do público, com as referências premiadas como fonte, desenhada em telas-chave da mesa e aprovada pelo condutor num caderno em PDF, com as imagens (`esteira/04-direcao-de-arte.md`; `01-roteiro-da-sessao.md`, etapa 4). A mesa se desenha e se constrói inteira antes do celular, que também se desenha antes do código. A esteira não limita a criação; ficam a lei, a norma do conselho, as licenças, o direito de imagem, a acessibilidade e a privacidade.

- **Projeto vazio** (a raiz só tem esta pasta, e talvez `ordem.json`, `briefing.md` e `material/`): o pedido do usuário segue `claude/novo-site.md`, lido e seguido como procedimento. O site nasce na raiz, ao lado desta pasta. **A primeira coisa da sessão:** `node producao/ferramentas/conferir-ambiente.mjs`. O que faltar na máquina e estiver na lista de instalação (`claude/ferramental.md`, seção 1.1), você instala, com o comando mostrado antes e registrado no "Estado" (liberado pelo condutor em 08.11.2026); o que pedir conta, compra ou senha, o usuário instala, pelo comando que você der (com `!` na frente, no próprio Claude Code). Avise também as permissões que a sessão vai pedir (`claude/novo-site.md`, "Antes de tudo").
- **Projeto com o site** (há `CLAUDE.md` e `package.json` na raiz): vale o `CLAUDE.md` da raiz e o "Estado" dele; esta pasta é a biblioteca.
- **Não edite esta pasta por cliente.** O que é do cliente fica na raiz, e os relatórios de QA, em `registros/`. Um defeito no kit se corrige no repositório do Atlas, onde ele é mantido, e volta aos projetos trocando a pasta inteira.
- **O site do próprio Atlas** segue o kit comum desde 14.11.2026, como um site de marca do Completo: as regras próprias dele estão revogadas, e ficam só as constantes de `esteira/19-o-padrao-atlas.md`, seção 12 (a estrutura, as fontes, as marcas, a voz, a página no topo). Onde outro documento disser "no site do Atlas vale…", vale aquela seção.
- **No repositório do Atlas,** esta pasta é a fonte do kit: mudança nela vale para todo site novo e se registra em `documentacao/atlas--decisoes.md`, no repositório principal (nesta cópia, a pasta não existe, e o registro fica em `esteira/99-rastreabilidade.md`). As ordens dos clientes ficam fora dela, em `ordens/`, na raiz.
- **Ferramental do Claude Code:** `claude/ferramental.md` (os plugins e o servidor MCP de todo projeto, com os comandos; o que fica de fora; o Figma, opcional desde 08.11.2026; o plugin Ponytail, desligado durante a produção de sites). Ferramenta nova passa pelo mesmo método.
- **Peças de terceiros:** só pelo catálogo (`componentes/README.md`), depois do mundo da marca, com:
  - a licença relida no dia;
  - o `LICENCA-<origem>.txt` ao lado do código;
  - o registro no `decisoes.md` do site.

  Peça CONDICIONAL só no repositório do cliente, nunca nesta pasta.
- **Dependências:** as da lista aprovada entram sem novo pedido, quando a direção ou a funcionalidade as pede, com a razão no `decisoes.md` do site: a pilha da base, o Playwright da régua, o `@playwright/test` 1.64.0 e o `@axe-core/playwright` 4.13.0 das suítes de teste, com o formulário ou a Agenda o `nodemailer` 10.3.1 e o `mysql2` 3.24.5 (aprovados em 08.10.2026), e os pacotes de movimento, de 3D, de imagem, de cor e de ícones da lista única (`esteira/13-tecnologia-e-estrutura.md`, seção 10.0; aprovados pelo condutor em 08.11.2026). Qualquer outra segue a seção 9 do mesmo documento. Commit, push e publicação, só com pedido explícito.
- **As notas do kit levam o cabeçalho YAML** (desde 26.11.2026, pelo condutor): `tipo` (regra, indice, referencia, registro, estudo), `estado` (vigente, proposta, historico), `atualizado` (AAAA-MM-DD) e `descricao` (uma frase tirada da própria nota). Toda nota nova o leva, e a data muda quando a regra muda. Ficam sem ele os modelos (`*/modelos/`, que viram arquivos dos sites), `claude/` (lido pelo Claude Code), `base/`, `referencias/` e `exemplo/`. O cofre do Obsidian (`Mtcastro07/Atlas-Digital-Vault`) lê esse cabeçalho no catálogo dele.
- **Use sempre o nome completo dos sócios:** os registros antigos citam dois Matheus (Matheus Azevedo Abreu, que saiu da sociedade em 28.11.2026, e Matheus Castro Oliveira de Luna Garcia).
