export default function TaskStats({ stats }) {
  return (
    <section aria-label="Статистика" className="stats">
      <dl>
        <div><dt>Всего</dt><dd>{stats.total}</dd></div>
        <div><dt>Завершено</dt><dd>{stats.completed}</dd></div>
        <div><dt>В работе</dt><dd>{stats.active}</dd></div>
      </dl>
    </section>
  );
}
