import { useState } from 'react';
import { validateTaskDraft } from '../domain/task-service.js';

const emptyDraft = { title: '', priority: 'medium', categoryId: '' };

export default function TaskForm({ categories, initialTask = null, onSave, onCancel }) {
  const [draft, setDraft] = useState(() => initialTask ? {
    title: initialTask.title, priority: initialTask.priority, categoryId: String(initialTask.categoryId),
  } : emptyDraft);
  const [errors, setErrors] = useState({});

  function change(event) {
    const { name, value } = event.target;
    setDraft(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: undefined, form: undefined }));
  }

  function submit(event) {
    event.preventDefault();
    const { valid, value, errors: fieldErrors } = validateTaskDraft(draft, categories);
    setErrors(fieldErrors);
    if (!valid) return;
    if (!onSave(value)) {
      setErrors({ form: 'Не удалось сохранить задачу.' });
    } else if (!initialTask) {
      setDraft(emptyDraft);
    }
  }

  return (
    <section aria-label="Форма задачи">
      <h2>{initialTask ? 'Редактирование задачи' : 'Добавление задачи'}</h2>
      <form noValidate onSubmit={submit}>
        <div className="fields">
          <label>Название
            <input name="title" value={draft.title} onChange={change} required
              aria-invalid={Boolean(errors.title)} aria-describedby="title-error" />
            <small id="title-error" role="alert">{errors.title}</small>
          </label>
          <label>Приоритет
            <select name="priority" value={draft.priority} onChange={change} required
              aria-invalid={Boolean(errors.priority)} aria-describedby="priority-error">
              <option value="low">Низкий</option><option value="medium">Средний</option><option value="high">Высокий</option>
            </select>
            <small id="priority-error" role="alert">{errors.priority}</small>
          </label>
          <label>Категория
            <select name="categoryId" value={draft.categoryId} onChange={change} required
              aria-invalid={Boolean(errors.categoryId)} aria-describedby="category-error">
              <option value="">Выберите категорию</option>
              {categories.map(category => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
            <small id="category-error" role="alert">{errors.categoryId}</small>
          </label>
        </div>
        {errors.form && <p role="alert">{errors.form}</p>}
        <div className="actions">
          <button className="primary" type="submit">{initialTask ? 'Сохранить' : 'Добавить задачу'}</button>
          {initialTask && <button type="button" onClick={onCancel}>Отменить</button>}
        </div>
      </form>
    </section>
  );
}
