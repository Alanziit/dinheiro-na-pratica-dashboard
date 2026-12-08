# Dinheiro na Prática — Dashboard Financeiro (Angular 17+)

Painel de controle financeiro pessoal, feito como peça de portfólio.
Demonstra Angular moderno: componentes standalone, signals, modelos
tipados e serviço com dados mock — sem biblioteca de gráficos (o gráfico é
SVG puro).

## Stack

- Angular 17+ (standalone components, signals, `@for` / `@if`)
- TypeScript (strict)
- RxJS (dependência padrão do Angular)
- CSS puro por componente, layout responsivo

## Como rodar

```bash
npm install
ng serve
```

Abra http://localhost:4200 no navegador.

Outros comandos:

```bash
ng build    # build de produção em dist/
ng test     # testes (quando houver)
```

## Funcionalidades

- Layout com sidebar (Visão geral / Transações / Relatórios)
- Cards de resumo: saldo, receitas e despesas — calculados com `computed()`
  a partir de um signal central
- Tabela de transações com filtro (Todas / Receitas / Despesas) e remoção
- Gráfico de barras mensal (receitas x despesas) desenhado em SVG puro,
  com escala calculada a partir dos dados e `aria-label` acessível
- Formatação de valores em BRL com `Intl.NumberFormat`
- Responsivo: sidebar vira barra superior no mobile; tabela com rolagem
  horizontal

## Estrutura

```
src/
  main.ts                              # bootstrapApplication
  styles.css                           # estilos globais mínimos
  app/
    app.component.ts                   # layout + troca de seção
    models/
      transaction.model.ts             # Transaction, TransactionType, MonthlySummary
    services/
      transactions.service.ts          # signal central + computed + CRUD do mock
    components/
      sidebar/sidebar.component.ts
      summary-cards/summary-cards.component.ts
      transactions-table/transactions-table.component.ts
      monthly-chart/monthly-chart.component.ts
```

## Trocar o mock por uma API real

O único arquivo a mudar é `services/transactions.service.ts`: substituir o
array `MOCK_TRANSACTIONS` por chamadas `HttpClient` e manter a mesma
interface pública (`transactions`, `totalIncome`, `totalExpense`, `balance`,
`monthlySummary`, `addTransaction`, `removeTransaction`). Os componentes não
precisam de alteração.

## Deploy (exemplo com Vercel)

```bash
ng build
npx vercel --prod dist/dinheiro-na-pratica-dashboard/browser
```

Também funciona em Netlify ou AWS Amplify / S3 + CloudFront.

## Observação

Projeto demonstrativo: transações e valores são fictícios.
