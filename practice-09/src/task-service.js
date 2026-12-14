export function selectTasks(tasks, filters) {
  const { completed, priority, categoryId, q } = filters;
  const normalizedQuery = q.toLocaleLowerCase('ru-RU');
  return tasks.filter(task =>
    (completed === null || task.completed === completed) &&
    (priority === null || task.priority === priority) &&
    (categoryId === null || task.categoryId === categoryId) &&
    (normalizedQuery === '' || task.title.toLocaleLowerCase('ru-RU').includes(normalizedQuery))
  );
}

export function findTask(tasks, id) {
  return tasks.find(task => task.id === id) ?? null;
}
