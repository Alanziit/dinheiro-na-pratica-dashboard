import { Component, computed, inject } from '@angular/core';
import { TransactionsService } from '../../services/transactions.service';

const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
  maximumFractionDigits: 0,
});

const MONTH_NAMES = [
  'jan', 'fev', 'mar', 'abr', 'mai', 'jun',
  'jul', 'ago', 'set', 'out', 'nov', 'dez',
];

/** Gráfico de barras em SVG puro — nenhuma biblioteca de gráficos. */
@Component({
  selector: 'app-monthly-chart',
  standalone: true,
  template: `
    <section class="panel" aria-label="Receitas e despesas por mês">
      <h2>Receitas x Despesas por mês</h2>
      <svg
        class="chart"
        viewBox="0 0 560 260"
        role="img"
        [attr.aria-label]="ariaLabel()"
        preserveAspectRatio="xMidYMid meet"
      >
        <!-- linhas de grade -->
        @for (line of gridLines(); track line.y) {
          <line x1="40" [attr.y1]="line.y" x2="540" [attr.y2]="line.y" class="grid" />
          <text x="34" [attr.y]="line.y + 4" class="axis-label" text-anchor="end">
            {{ line.label }}
          </text>
        }

        <!-- barras: receita (verde) e despesa (vermelha) lado a lado -->
        @for (group of bars(); track group.month) {
          <g>
            <rect
              [attr.x]="group.incomeX"
              [attr.y]="group.incomeY"
              [attr.width]="barWidth"
              [attr.height]="group.incomeHeight"
              rx="4"
              class="bar-income"
            >
              <title>Receita {{ group.monthLabel }}: {{ format(group.income) }}</title>
            </rect>
            <rect
              [attr.x]="group.expenseX"
              [attr.y]="group.expenseY"
              [attr.width]="barWidth"
              [attr.height]="group.expenseHeight"
              rx="4"
              class="bar-expense"
            >
              <title>Despesa {{ group.monthLabel }}: {{ format(group.expense) }}</title>
            </rect>
            <text [attr.x]="group.centerX" y="248" class="axis-label" text-anchor="middle">
              {{ group.monthLabel }}
            </text>
          </g>
        }
      </svg>
      <p class="legend">
        <span><i class="swatch swatch--income"></i> Receitas</span>
        <span><i class="swatch swatch--expense"></i> Despesas</span>
      </p>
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
      .panel h2 {
        margin: 0 0 1rem;
        font-size: 1.1rem;
      }
      .chart {
        width: 100%;
        height: auto;
        display: block;
      }
      .grid {
        stroke: #e5e7eb;
        stroke-width: 1;
      }
      .axis-label {
        font-size: 11px;
        fill: #6b7280;
      }
      .bar-income {
        fill: #16a34a;
      }
      .bar-expense {
        fill: #dc2626;
      }
      .legend {
        display: flex;
        gap: 1.5rem;
        justify-content: center;
        margin: 0.5rem 0 0;
        font-size: 0.9rem;
        color: #6b7280;
      }
      .swatch {
        display: inline-block;
        width: 12px;
        height: 12px;
        border-radius: 3px;
        margin-right: 0.35rem;
      }
      .swatch--income {
        background: #16a34a;
      }
      .swatch--expense {
        background: #dc2626;
      }
    `,
  ],
})
export class MonthlyChartComponent {
  private readonly service = inject(TransactionsService);

  protected readonly barWidth = 34;

  private readonly summary = this.service.monthlySummary;

  /** Valor máximo entre receitas e despesas — define a escala vertical. */
  private readonly maxValue = computed(() =>
    Math.max(1, ...this.summary().flatMap((s) => [s.income, s.expense])),
  );

  /** 4 linhas de grade (0%, 33%, 66%, 100% da escala). */
  protected readonly gridLines = computed(() => {
    const max = this.maxValue();
    const chartHeight = 200;
    const top = 20;
    return [0, 1, 2, 3].map((step) => {
      const fraction = step / 3;
      return {
        y: top + chartHeight - fraction * chartHeight,
        label: brl.format(Math.round(max * fraction)),
      };
    });
  });

  /** Posições das barras calculadas a partir dos totais mensais. */
  protected readonly bars = computed(() => {
    const data = this.summary();
    const max = this.maxValue();
    const chartHeight = 200;
    const top = 20;
    const groupWidth = 480 / Math.max(data.length, 1);

    return data.map((month, index) => {
      const centerX = 60 + groupWidth * index + groupWidth / 2;
      const incomeHeight = (month.income / max) * chartHeight;
      const expenseHeight = (month.expense / max) * chartHeight;
      const gap = 6;
      return {
        month: month.month,
        monthLabel: this.monthLabel(month.month),
        income: month.income,
        expense: month.expense,
        centerX,
        incomeX: centerX - this.barWidth - gap / 2,
        expenseX: centerX + gap / 2,
        incomeY: top + chartHeight - incomeHeight,
        expenseY: top + chartHeight - expenseHeight,
        incomeHeight,
        expenseHeight,
      };
    });
  });

  protected readonly ariaLabel = computed(() =>
    this.summary()
      .map(
        (s) =>
          `${this.monthLabel(s.month)}: receita ${brl.format(s.income)}, despesa ${brl.format(s.expense)}`,
      )
      .join('; '),
  );

  protected format(value: number): string {
    return brl.format(value);
  }

  private monthLabel(isoMonth: string): string {
    const [year, month] = isoMonth.split('-').map(Number);
    return `${MONTH_NAMES[month - 1]}/${String(year).slice(2)}`;
  }
}
