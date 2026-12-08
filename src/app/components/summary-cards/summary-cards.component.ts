import { Component, inject } from '@angular/core';
import { TransactionsService } from '../../services/transactions.service';

const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

@Component({
  selector: 'app-summary-cards',
  standalone: true,
  template: `
    <section class="cards" aria-label="Resumo financeiro">
      <article class="card card--balance">
        <h2>Saldo</h2>
        <p class="card__value">{{ format(balance()) }}</p>
        <span>Receitas menos despesas (período com dados)</span>
      </article>
      <article class="card card--income">
        <h2>Receitas</h2>
        <p class="card__value">{{ format(totalIncome()) }}</p>
        <span>Salário + freelance</span>
      </article>
      <article class="card card--expense">
        <h2>Despesas</h2>
        <p class="card__value">{{ format(totalExpense()) }}</p>
        <span>Moradia, alimentação, contas e lazer</span>
      </article>
    </section>
  `,
  styles: [
    `
      .cards {
        display: grid;
        gap: 1rem;
        grid-template-columns: 1fr;
      }
      .card {
        background: #fff;
        border: 1px solid #e5e7eb;
        border-left: 4px solid #0f766e;
        border-radius: 12px;
        padding: 1.25rem;
      }
      .card--income {
        border-left-color: #16a34a;
      }
      .card--expense {
        border-left-color: #dc2626;
      }
      .card h2 {
        font-size: 0.9rem;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #6b7280;
        margin: 0 0 0.25rem;
      }
      .card__value {
        font-size: 1.75rem;
        font-weight: 800;
        margin: 0 0 0.25rem;
      }
      .card span {
        font-size: 0.85rem;
        color: #6b7280;
      }
      @media (min-width: 700px) {
        .cards {
          grid-template-columns: repeat(3, 1fr);
        }
      }
    `,
  ],
})
export class SummaryCardsComponent {
  private readonly service = inject(TransactionsService);

  protected readonly balance = this.service.balance;
  protected readonly totalIncome = this.service.totalIncome;
  protected readonly totalExpense = this.service.totalExpense;

  protected format(value: number): string {
    return brl.format(value);
  }
}
