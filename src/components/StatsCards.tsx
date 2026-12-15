import type { DashboardStats } from '../lib/filtering';

const cards = (stats: DashboardStats) => [
  { label: 'Usuários', value: stats.totalUsers, hint: 'vindos de /users' },
  { label: 'Posts', value: stats.totalPosts, hint: 'vindos de /posts' },
  { label: 'Tarefas', value: stats.totalTodos, hint: 'vindas de /todos' },
  {
    label: 'Concluídas',
    value: `${stats.completionRate}%`,
    hint: `${stats.completedTodos} concluídas · ${stats.pendingTodos} pendentes`,
  },
];

export function StatsCards({ stats }: { stats: DashboardStats }) {
  return (
    <section className="stats" aria-label="Resumo dos dados">
      {cards(stats).map((card) => (
        <article key={card.label} className="stat-card">
          <span className="stat-label">{card.label}</span>
          <strong className="stat-value">{card.value}</strong>
          <span className="stat-hint">{card.hint}</span>
        </article>
      ))}
      <div
        className="progress"
        role="progressbar"
        aria-label="Percentual de tarefas concluídas"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={stats.completionRate}
      >
        <div className="progress-bar" style={{ width: `${stats.completionRate}%` }} />
      </div>
    </section>
  );
}
