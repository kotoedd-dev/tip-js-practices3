const PRIORITY_LABELS = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

export default function TaskItem({ task, categoryName, onToggle, onEdit, onDelete }) {
  return (
    <li>
      <div>
        <strong>{task.title}</strong>
        <span> · Статус: {task.completed ? 'Выполнена' : 'В работе'}</span>
        <span> · Приоритет: {PRIORITY_LABELS[task.priority] ?? task.priority}</span>
        <span> · Категория: {categoryName}</span>
      </div>
      <div>
        <button type="button" onClick={() => onToggle(task.id)}>
          {task.completed ? 'Вернуть в работу' : 'Выполнить'}
        </button>
        <button type="button" onClick={() => onEdit(task.id)}>
          Редактировать
        </button>
        <button type="button" onClick={() => onDelete(task.id)}>
          Удалить
        </button>
      </div>
    </li>
  );
}