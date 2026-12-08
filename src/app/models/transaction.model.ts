export type TransactionType = 'receita' | 'despesa';

export type TransactionCategory =
  | 'Salário'
  | 'Freelance'
  | 'Moradia'
  | 'Alimentação'
  | 'Transporte'
  | 'Lazer'
  | 'Contas'
  | 'Outros';

export interface Transaction {
  id: number;
  description: string;
  category: TransactionCategory;
  type: TransactionType;
  /** Valor em reais. Sempre positivo; o sinal vem de `type`. */
  amount: number;
  /** Data no formato ISO (YYYY-MM-DD). */
  date: string;
}

export interface MonthlySummary {
  month: string;
  income: number;
  expense: number;
}
