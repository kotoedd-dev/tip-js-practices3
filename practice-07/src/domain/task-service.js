const priorities = new Set(['low', 'medium', 'high']);

export function validateTaskDraft(draft, categories) {
  const title = typeof draft.title === 'string' ? draft.title.trim() : '';
  const { priority } = draft;
  const categoryId = Number(draft.categoryId);
  const errors = {};

  if (!title || title.length > 100) {
    errors.title = 'Введите название длиной от 1 до 100 символов.';
  }
  if (!priorities.has(priority)) errors.priority = 'Выберите приоритет.';
  if (!categories.some(category => category.id === categoryId)) {
    errors.categoryId = 'Выберите категорию из списка.';
  }

  return { valid: Object.keys(errors).length === 0, value: { title, priority, categoryId }, errors };
}

export function selectTasks(tasks, filters) {
  const query = filters.q.trim().toLowerCase();
  return tasks.filter(task =>
    (!filters.completed || task.completed === (filters.completed === 'true')) &&
    (!filters.priority || task.priority === filters.priority) &&
    (!filters.categoryId || String(task.categoryId) === filters.categoryId) &&
    task.title.toLowerCase().includes(query)
  );
}

export function getTaskStats(tasks) {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  return { total, completed, active: total - completed };
}

export function addTask(tasks, { title, priority, categoryId }, id) {
  if (!Number.isSafeInteger(id) || id <= 0 || tasks.some(task => task.id === id)) {
    throw new RangeError('Требуется свободный положительный целочисленный id.');
  }
  return [...tasks, { id, title, completed: false, priority, categoryId }];
}

export function updateTask(tasks, id, { title, priority, categoryId }) {
  return tasks.map(task => task.id === id ? { ...task, title, priority, categoryId } : task);
}

export function toggleTask(tasks, id) {
  return tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task);
}

export function removeTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}
