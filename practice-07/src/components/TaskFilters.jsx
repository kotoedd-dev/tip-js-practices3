export default function TaskFilters({ filters, categories, onChange }) {
  const handleFieldChange = (field) => (event) => {
    onChange({
      ...filters,
      [field]: event.target.value,
    });
  };

  const handleReset = () => {
    onChange({
      q: '',
      completed: '',
      priority: '',
      categoryId: '',
    });
  };

  return (
    <section aria-label="Фильтры">
      <h2>Фильтры</h2>
      <div>
        <div>
          <label htmlFor="filter-q">Поиск</label>
          <input
            id="filter-q"
            type="text"
            value={filters.q}
            onChange={handleFieldChange('q')}
            placeholder="По названию..."
          />
        </div>

        <div>
          <label htmlFor="filter-completed">Статус</label>
          <select
            id="filter-completed"
            value={filters.completed}
            onChange={handleFieldChange('completed')}
          >
            <option value="">Все</option>
            <option value="false">В работе</option>
            <option value="true">Выполнено</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-priority">Приоритет</label>
          <select
            id="filter-priority"
            value={filters.priority}
            onChange={handleFieldChange('priority')}
          >
            <option value="">Все</option>
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
            <option value="high">Высокий</option>
          </select>
        </div>

        <div>
          <label htmlFor="filter-category">Категория</label>
          <select
            id="filter-category"
            value={filters.categoryId}
            onChange={handleFieldChange('categoryId')}
          >
            <option value="">Все</option>
            {categories.map((cat) => (
              <option key={cat.id} value={String(cat.id)}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <button type="button" onClick={handleReset}>
          Сбросить фильтры
        </button>
      </div>
    </section>
  );
}