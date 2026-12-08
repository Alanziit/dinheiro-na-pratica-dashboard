import { computed, Injectable, signal } from '@angular/core';
import type { MonthlySummary, Transaction } from '../models/transaction.model';

/**
 * Dados de demonstração (mock). Em produção, trocar por chamadas HTTP
 * para a API — a interface pública do serviço não muda.
 */
const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 1, description: 'Salário — Empresa XYZ', category: 'Salário', type: 'receita', amount: 4200, date: '2026-12-05' },
  { id: 2, description: 'Freelance — landing page React', category: 'Freelance', type: 'receita', amount: 900, date: '2026-12-03' },
  { id: 3, description: 'Aluguel', category: 'Moradia', type: 'despesa', amount: 1400, date: '2026-12-05' },
  { id: 4, description: 'Supermercado — semana 1', category: 'Alimentação', type: 'despesa', amount: 380, date: '2026-12-06' },
  { id: 5, description: 'Conta de luz', category: 'Contas', type: 'despesa', amount: 145.9, date: '2026-12-04' },
  { id: 6, description: 'Internet', category: 'Contas', type: 'despesa', amount: 99.9, date: '2026-12-02' },
  { id: 7, description: 'Combustível', category: 'Transporte', type: 'despesa', amount: 200, date: '2026-12-07' },
  { id: 8, description: 'Cinema em família', category: 'Lazer', type: 'despesa', amount: 120, date: '2026-12-06' },
  { id: 9, description: 'Freelance — correção de bugs Angular', category: 'Freelance', type: 'receita', amount: 450, date: '2026-12-01' },
  { id: 10, description: 'Farmácia', category: 'Outros', type: 'despesa', amount: 86.5, date: '2026-12-07' },
  { id: 11, description: 'Salário — Empresa XYZ', category: 'Salário', type: 'receita', amount: 4200, date: '2026-11-05' },
  { id: 12, description: 'Aluguel', category: 'Moradia', type: 'despesa', amount: 1400, date: '2026-11-05' },
  { id: 13, description: 'Supermercado — mês', category: 'Alimentação', type: 'despesa', amount: 1150, date: '2026-11-12' },
  { id: 14, description: 'Freelance — dashboard Angular', category: 'Freelance', type: 'receita', amount: 1200, date: '2026-11-20' },
  { id: 15, description: 'Salário — Empresa XYZ', category: 'Salário', type: 'receita', amount: 4200, date: '2026-10-05' },
  { id: 16, description: 'Aluguel', category: 'Moradia', type: 'despesa', amount: 1400, date: '2026-10-05' },
  { id: 17, description: 'Supermercado — mês', category: 'Alimentação', type: 'despesa', amount: 980, date: '2026-10-14' },
  { id: 18, description: 'Salário — Empresa XYZ', category: 'Salário', type: 'receita', amount: 4200, date: '2026-09-05' },
  { id: 19, description: 'Aluguel', category: 'Moradia', type: 'despesa', amount: 1400, date: '2026-09-05' },
  { id: 20, description: 'Supermercado — mês', category: 'Alimentação', type: 'despesa', amount: 1050, date: '2026-09-11' },
];

@Injectable({ providedIn: 'root' })
export class TransactionsService {
  private readonly transactionsSignal = signal<Transaction[]>(MOCK_TRANSACTIONS);

  /** Todas as transações (somente leitura). */
  readonly transactions = this.transactionsSignal.asReadonly();

  readonly totalIncome = computed(() =>
    this.transactionsSignal()
      .filter((t) => t.type === 'receita')
      .reduce((sum, t) => sum + t.amount, 0),
  );

  readonly totalExpense = computed(() =>
    this.transactionsSignal()
      .filter((t) => t.type === 'despesa')
      .reduce((sum, t) => sum + t.amount, 0),
  );

  readonly balance = computed(() => this.totalIncome() - this.totalExpense());

  /** Totais mensais (últimos 4 meses com dados), para o gráfico. */
  readonly monthlySummary = computed<MonthlySummary[]>(() => {
    const byMonth = new Map<string, MonthlySummary>();
    for (const t of this.transactionsSignal()) {
      const month = t.date.slice(0, 7); // YYYY-MM
      const entry = byMonth.get(month) ?? { month, income: 0, expense: 0 };
      if (t.type === 'receita') entry.income += t.amount;
      else entry.expense += t.amount;
      byMonth.set(month, entry);
    }
    return [...byMonth.values()].sort((a, b) => a.month.localeCompare(b.month));
  });

  addTransaction(transaction: Omit<Transaction, 'id'>): void {
    const nextId = Math.max(0, ...this.transactionsSignal().map((t) => t.id)) + 1;
    this.transactionsSignal.update((list) => [
      { ...transaction, id: nextId },
      ...list,
    ]);
  }

  removeTransaction(id: number): void {
    this.transactionsSignal.update((list) => list.filter((t) => t.id !== id));
  }
}
