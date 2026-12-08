import { Component, input, output } from '@angular/core';

export type DashboardSection = 'visao-geral' | 'transacoes' | 'relatorios';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  template: `
    <aside class="sidebar">
      <p class="sidebar__logo">💰 Dinheiro na Prática</p>
      <nav class="sidebar__nav" aria-label="Navegação principal">
        <button
          type="button"
          [class.active]="active() === 'visao-geral'"
          (click)="select.emit('visao-geral')"
        >
          📊 Visão geral
        </button>
        <button
          type="button"
          [class.active]="active() === 'transacoes'"
          (click)="select.emit('transacoes')"
        >
          🧾 Transações
        </button>
        <button
          type="button"
          [class.active]="active() === 'relatorios'"
          (click)="select.emit('relatorios')"
        >
          📈 Relatórios
        </button>
      </nav>
      <p class="sidebar__foot">Dados de demonstração — valores fictícios.</p>
    </aside>
  `,
  styles: [
    `
      .sidebar {
        background: #0f172a;
        color: #e2e8f0;
        padding: 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        min-height: 100%;
      }
      .sidebar__logo {
        font-weight: 800;
        font-size: 1.05rem;
        color: #fff;
        margin: 0;
      }
      .sidebar__nav {
        display: flex;
        flex-direction: row;
        gap: 0.5rem;
        flex-wrap: wrap;
      }
      .sidebar__nav button {
        background: transparent;
        border: 1px solid transparent;
        color: #cbd5e1;
        font: inherit;
        font-weight: 600;
        text-align: left;
        padding: 0.6rem 0.9rem;
        border-radius: 8px;
        cursor: pointer;
      }
      .sidebar__nav button:hover {
        background: #1e293b;
        color: #fff;
      }
      .sidebar__nav button.active {
        background: #0f766e;
        color: #fff;
      }
      .sidebar__foot {
        margin-top: auto;
        font-size: 0.8rem;
        color: #64748b;
      }
      @media (min-width: 900px) {
        .sidebar__nav {
          flex-direction: column;
        }
      }
    `,
  ],
})
export class SidebarComponent {
  /** Seção ativa no momento. */
  active = input.required<DashboardSection>();
  /** Emitido quando o usuário escolhe outra seção. */
  select = output<DashboardSection>();
}
