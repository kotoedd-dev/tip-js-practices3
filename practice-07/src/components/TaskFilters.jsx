const emptyFilters = { q: '', completed: '', priority: '', categoryId: '' };
const statuses = [
  { value: '', label: 'Все' },
  { value: 'false', label: 'В работе' },
  { value: 'true', label: 'Завершенные' },
];

export default function TaskFilters({ filters, categories, onChange }) {
  function change(field, value) {
    onChange({ ...filters, [field]: value });
  }

  return (
    <section aria-label="Фильтры">
      <h2>Фильтры</h2>
      <div className="actions status-filters" role="group" aria-label="Статус">
        {statuses.map(({ value, label }) => (
          <button key={value} type="button" aria-pressed={filters.completed === value}
            onClick={() => change('completed', value)}>{label}</button>
        ))}
      </div>
      <div className="fields">
        <label>Поиск
          <input type="search" value={filters.q} onChange={event => change('q', event.target.value)} />
        </label>
        <label>Приоритет
          <select value={filters.priority} onChange={event => change('priority', event.target.value)}>
            <option value="">Все приоритеты</option>
            <option value="low">Низкий</option><option value="medium">Средний</option><option value="high">Высокий</option>
          </select>
        </label>
        <label>Категория
          <select value={filters.categoryId} onChange={event => change('categoryId', event.target.value)}>
            <option value="">Все категории</option>
            {categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}
          </select>
        </label>
        <button type="button" onClick={() => onChange(emptyFilters)}>Сбросить фильтры</button>
      </div>
    </section>
  );
}
