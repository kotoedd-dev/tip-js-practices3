const ALLOWED_PRIORITIES = ['low', 'medium', 'high'];

export function validateTaskDraft(draft, categories) {
  const errors = {};

  let cleanTitle = '';
  if (typeof draft?.title !== 'string') {
    errors.title = 'Название должно быть строкой';
  } else {
    cleanTitle = draft.title.trim();
    if (cleanTitle.length === 0 || cleanTitle.length > 100) {
      errors.title = 'Название должно содержать от 1 до 100 символов';
    }
  }

  const priority = draft?.priority;
  if (!ALLOWED_PRIORITIES.includes(priority)) {
    errors.priority = 'Выберите корректный приоритет';
  }

  const rawCategoryId = draft?.categoryId;
  let parsedCategoryId = NaN;

  if (typeof rawCategoryId === 'number') {
    parsedCategoryId = rawCategoryId;
  } else if (typeof rawCategoryId === 'string' && rawCategoryId.trim() !== '') {
    parsedCategoryId = Number(rawCategoryId);
  }

  const categoryExists =
    Number.isInteger(parsedCategoryId) &&
    categories.some((cat) => cat.id === parsedCategoryId);

  if (!categoryExists) {
    errors.categoryId = 'Выберите существующую категорию';
  }

  const valid = Object.keys(errors).length === 0;

  return {
    valid,
    value: { title: cleanTitle, priority, categoryId: parsedCategoryId },
    errors,
  };
}

export function selectTasks(tasks, filters) {
  const query = (filters?.q ?? '').trim().toLowerCase();
  const completedFilter = filters?.completed ?? '';
  const priorityFilter = filters?.priority ?? '';
  const categoryFilter = filters?.categoryId ?? '';

  return tasks.filter((task) => {
    if (query && !task.title.toLowerCase().includes(query)) {
      return false;
    }
    if (completedFilter === 'true' && !task.completed) {
      return false;
    }
    if (completedFilter === 'false' && task.completed) {
      return false;
    }
    if (priorityFilter && task.priority !== priorityFilter) {
      return false;
    }
    if (categoryFilter !== '' && String(task.categoryId) !== String(categoryFilter)) {
      return false;
    }
    return true;
  });
}

export function getTaskStats(tasks) {
  let completed = 0;
  for (const task of tasks) {
    if (task.completed) {
      completed += 1;
    }
  }
  return {
    total: tasks.length,
    completed,
    active: tasks.length - completed,
  };
}

export function addTask(tasks, value, id) {
  if (!Number.isInteger(id) || id <= 0) {
    throw new Error('ID задачи должен быть положительным целым числом');
  }
  if (tasks.some((task) => task.id === id)) {
    throw new Error(`Задача с id=${id} уже существует`);
  }

  const newTask = {
    id,
    title: value.title,
    priority: value.priority,
    categoryId: value.categoryId,
    completed: false,
  };

  return [...tasks, newTask];
}

export function updateTask(tasks, id, value) {
  return tasks.map((task) =>
    task.id === id
      ? {
          ...task,
          title: value.title,
          priority: value.priority,
          categoryId: value.categoryId,
        }
      : task
  );
}

export function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}

export function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}