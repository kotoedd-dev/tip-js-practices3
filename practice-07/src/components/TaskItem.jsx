const priorityLabels = { low: 'Низкий', medium: 'Средний', high: 'Высокий' };

export default function TaskItem({ task, categoryName, onToggle, onEdit, onDelete }) {
  const { id, title, completed, priority } = task;
  return (
    <li className="task">
      <div>
        <h3>{title}</h3>
        <p><span className={completed ? 'task-done' : undefined}>
          {completed ? 'Завершена' : 'В работе'}
        </span> · {priorityLabels[priority]} приоритет · {categoryName}</p>
      </div>
      <div className="actions">
        <button type="button" onClick={() => onToggle(id)}>{completed ? 'Вернуть в работу' : 'Завершить'}</button>
        <button type="button" onClick={() => onEdit(id)}>Редактировать</button>
        <button type="button" onClick={() => onDelete(id)}>Удалить</button>
      </div>
    </li>
  );
}
