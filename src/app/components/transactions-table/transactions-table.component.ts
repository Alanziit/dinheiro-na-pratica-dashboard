import { Component, computed, inject, signal } from '@angular/core';
import { TransactionsService } from '../../services/transactions.service';
import type { TransactionCategory, TransactionType } from '../../models/transaction.model';

type Filter = 'todas' | TransactionType;

const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const CATEGORY_LABELS: Record<TransactionCategory, string> = {
  'Salário': '💼 Salário',
  'Freelance': '💻 Freelance',
  'Moradia': '🏠 Moradia',
  'Alimentação': '🍽️ Alimentação',
  'Transporte': '🚗 Transporte',
  'Lazer': '🎬 Lazer',
  'Contas': '🧾 Contas',
  'Outros': '📦 Outros',
};

@Component({
  selector: 'app-transactions-table',
  standalone: true,
  template: `
    <section class="panel" aria-label="Transações">
      <div class="panel__header">
        <h2>Transações</h2>
        <div class="filters" role="group" aria-label="Filtrar por tipo">
          <button type="button" [class.active]="filter() === 'todas'" (click)="filter.set('todas')">
            Todas
          </button>
          <button type="button" [class.active]="filter() === 'receita'" (click)="filter.set('receita')">
            Receitas
          </button>
          <button type="button" [class.active]="filter() === 'despesa'" (click)="filter.set('despesa')">
            Despesas
          </button>
        </div>
      </div>

      @if (filtered().length === 0) {
        <p class="empty">Nenhuma transação neste filtro.</p>
      } @else {
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Descrição</th>
                <th>Categoria</th>
                <th>Data</th>
                <th class="num">Valor</th>
                <th><span class="sr-only">Ações</span></th>
              </tr>
            </thead>
            <tbody>
              @for (t of filtered(); track t.id) {
                <tr>
                  <td>{{ t.description }}</td>
                  <td>{{ categoryLabel(t.category) }}</td>
                  <td>{{ formatDate(t.date) }}</td>
                  <td class="num" [class.positive]="t.type === 'receita'" [class.negative]="t.type === 'despesa'">
                    {{ t.type === 'receita' ? '+' : '−' }} {{ format(t.amount) }}
                  </td>
                  <td>
                    <button
                      type="button"
                      class="remove"
                      (click)="remove(t.id)"
                      [attr.aria-label]="'Remover ' + t.description"
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </section>
  `,
  styles: [
    `
      .panel {
        background: #fff;
        border: 1px solid #e5e7eb;
        border-radius: 12px;
        padding: 1.25rem;
      }
      .panel__header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        margin-bottom: 1rem;
      }
      .panel h2 {
        margin: 0;
        font-size: 1.1rem;
      }
      .filters {
        display: flex;
        gap: 0.5rem;
      }
      .filters button {
        font: inherit;
        padding: 0.4rem 0.9rem;
        border-radius: 999px;
        border: 1px solid #d1d5db;
        background: #fff;
        cursor: pointer;
      }
      .filters button.active {
        background: #0f766e;
        border-color: #0f766e;
        color: #fff;
      }
      .empty {
        color: #6b7280;
        margin: 0;
      }
      .table-wrap {
        overflow-x: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 0.95rem;
      }
      th,
      td {
        text-align: left;
        padding: 0.6rem 0.5rem;
        border-bottom: 1px solid #f3f4f6;
        white-space: nowrap;
      }
      th {
        color: #6b7280;
        font-size: 0.8rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }
      .num {
        text-align: right;
        font-variant-numeric: tabular-nums;
      }
      .positive {
        color: #16a34a;
        font-weight: 600;
      }
      .negative {
        color: #dc2626;
        font-weight: 600;
      }
      .remove {
        background: none;
        border: none;
        color: #9ca3af;
        cursor: pointer;
        font-size: 0.9rem;
      }
      .remove:hover {
        color: #dc2626;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
      }
    `,
  ],
})
export class TransactionsTableComponent {
  private readonly service = inject(TransactionsService);

  protected readonly filter = signal<Filter>('todas');

  protected readonly filtered = computed(() => {
    const all = this.service.transactions();
    const current = this.filter();
    const list = current === 'todas' ? all : all.filter((t) => t.type === current);
    return [...list].sort((a, b) => b.date.localeCompare(a.date));
  });

  protected categoryLabel(category: TransactionCategory): string {
    return CATEGORY_LABELS[category];
  }

  protected format(value: number): string {
    return brl.format(value);
  }

  protected formatDate(iso: string): string {
    const [year, month, day] = iso.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString('pt-BR');
  }

  protected remove(id: number): void {
    this.service.removeTransaction(id);
  }
}
