import { Component, signal } from '@angular/core';
import { SidebarComponent, type DashboardSection } from './components/sidebar/sidebar.component';
import { SummaryCardsComponent } from './components/summary-cards/summary-cards.component';
import { TransactionsTableComponent } from './components/transactions-table/transactions-table.component';
import { MonthlyChartComponent } from './components/monthly-chart/monthly-chart.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    SidebarComponent,
    SummaryCardsComponent,
    TransactionsTableComponent,
    MonthlyChartComponent,
  ],
  template: `
    <div class="layout">
      <app-sidebar [active]="section()" (select)="section.set($event)" />

      <main class="content">
        <header class="content__header">
          <h1>Visão geral</h1>
          <p>Dezembro de 2026 — controle financeiro pessoal</p>
        </header>

        @if (section() === 'visao-geral') {
          <app-summary-cards />
          <app-monthly-chart />
          <app-transactions-table />
        } @else if (section() === 'transacoes') {
          <app-transactions-table />
        } @else {
          <app-summary-cards />
          <app-monthly-chart />
        }
      </main>
    </div>
  `,
  styles: [
    `
      .layout {
        display: grid;
        grid-template-columns: 1fr;
        min-height: 100vh;
      }
      .content {
        padding: 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
        max-width: 1100px;
        width: 100%;
        margin: 0 auto;
      }
      .content__header h1 {
        margin: 0;
        font-size: 1.6rem;
      }
      .content__header p {
        margin: 0.25rem 0 0;
        color: #6b7280;
      }
      @media (min-width: 900px) {
        .layout {
          grid-template-columns: 240px 1fr;
        }
      }
    `,
  ],
})
export class AppComponent {
  protected readonly section = signal<DashboardSection>('visao-geral');
}
