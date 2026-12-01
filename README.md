# Atlas Digital — site institucional

Site do [Atlas Digital](https://agenciaatlasdigital.com), agência de sites para o comércio local de Niterói (RJ).

Next.js (App Router) · React · TypeScript · Tailwind CSS · shadcn/ui · Motion.

## Páginas

- O site do Atlas: início, Para quem, Planos, Orçamento, O trabalho, O Atlas e Dúvidas (`app/(atlas)/`).
- Seis sites de demonstração, de estabelecimentos fictícios, dois por plano (`app/demos/`): Nutrição Icaraí e Banho e Tosa São Francisco (Essencial), Depósito Engenhoca e Cozinha do Ingá (Profissional), Barbearia Santa Rosa e Odontologia Boa Viagem (Completo). Ficam fora da busca (`noindex`).

## Como rodar

```bash
npm ci
npm run dev         # desenvolvimento, http://localhost:3000
npm run build       # compilação de produção
npm start           # serve a compilação
npm run typecheck   # o TypeScript, sem compilar
npm run regua       # a régua de qualidade (veja CLAUDE.md)
```

O processo de produção, as regras e o estado do projeto estão em `CLAUDE.md`.

Node 22 ou mais novo.

## Estrutura

```
app/          rotas, layouts e CSS global
components/   seções, ilhas interativas, peças das páginas e dos sites de demonstração
conteudo/     todos os textos e preços, como dados
lib/          funções puras
ferramentas/  scripts de captura e de preparação de imagens
public/       arquivos servidos como estão
```

Textos e preços se mudam em `conteudo/`, sem tocar nos componentes.

## Licenças

As fontes em `app/fontes/` e `components/demos/fontes/` são distribuídas sob a SIL Open Font License; as licenças acompanham os arquivos. Marca, textos e fotografias pertencem ao Atlas Digital.
