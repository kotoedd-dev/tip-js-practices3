import { useState } from 'react';
import { validateTaskDraft } from '../domain/task-service.js';

export default function TaskForm({ categories, initialTask = null, onSave, onCancel }) {
  const isEditing = initialTask !== null;

  const [title, setTitle] = useState(initialTask ? initialTask.title : '');
  const [priority, setPriority] = useState(initialTask ? initialTask.priority : 'medium');
  const [categoryId, setCategoryId] = useState(
    initialTask ? String(initialTask.categoryId) : String(categories[0]?.id ?? '')
  );
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setSaveError('');
    setStatusMessage('');

    const result = validateTaskDraft({ title, priority, categoryId }, categories);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    const accepted = onSave(result.value);

    if (accepted) {
      if (!isEditing) {
        setTitle('');
        setPriority('medium');
        setCategoryId(String(categories[0]?.id ?? ''));
        setStatusMessage('Задача добавлена.');
      } else {
        setStatusMessage('Изменения сохранены.');
      }
    } else {
      setSaveError('Не удалось сохранить задачу. Возможно, она была удалена.');
    }
  };

  return (
    <section aria-label="Форма задачи">
      <h2>{isEditing ? 'Редактирование задачи' : 'Новая задача'}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="task-title">Название</label>
          <input
            id="task-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'error-task-title' : undefined}
          />
          {errors.title && (
            <p id="error-task-title" role="alert">
              {errors.title}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="task-priority">Приоритет</label>
          <select
            id="task-priority"
            value={priority}
            onChange={(event) => setPriority(event.target.value)}
            aria-invalid={Boolean(errors.priority)}
            aria-describedby={errors.priority ? 'error-task-priority' : undefined}
          >
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
            <option value="high">Высокий</option>
          </select>
          {errors.priority && (
            <p id="error-task-priority" role="alert">
              {errors.priority}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="task-category">Категория</label>
          <select
            id="task-category"
            value={categoryId}
            onChange={(event) => setCategoryId(event.target.value)}
            aria-invalid={Boolean(errors.categoryId)}
            aria-describedby={errors.categoryId ? 'error-task-category' : undefined}
          >
            {categories.map((cat) => (
              <option key={cat.id} value={String(cat.id)}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId && (
            <p id="error-task-category" role="alert">
              {errors.categoryId}
            </p>
          )}
        </div>

        {saveError && <p role="alert">{saveError}</p>}
        {statusMessage && <p role="status">{statusMessage}</p>}

        <div>
          <button type="submit">{isEditing ? 'Сохранить' : 'Добавить'}</button>
          {isEditing && (
            <button type="button" onClick={onCancel}>
              Отмена
            </button>
          )}
        </div>
      </form>
    </section>
  );
}