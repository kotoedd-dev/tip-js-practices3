import { ApiError } from './errors.js';

const priorities = new Set(['low', 'medium', 'high']);

export function parsePositiveId(raw) {
  if (typeof raw !== 'string' || !/^[1-9][0-9]*$/.test(raw)) return null;
  const id = Number(raw);
  return Number.isSafeInteger(id) ? id : null;
}

function invalidQuery(name) {
  return new ApiError(400, 'INVALID_QUERY', `Некорректный параметр «${name}».`, { parameter: name });
}

export function parseFilters(searchParams) {
  const filters = { completed: null, priority: null, categoryId: null, q: '' };

  for (const [name, raw] of searchParams) {
    if (searchParams.getAll(name).length > 1) throw invalidQuery(name);

    switch (name) {
      case 'completed':
        if (raw !== 'true' && raw !== 'false') throw invalidQuery(name);
        filters.completed = raw === 'true';
        break;
      case 'priority':
        if (!priorities.has(raw)) throw invalidQuery(name);
        filters.priority = raw;
        break;
      case 'categoryId':
        filters.categoryId = parsePositiveId(raw);
        if (filters.categoryId === null) throw invalidQuery(name);
        break;
      case 'q':
        filters.q = raw.trim();
        if (filters.q.length > 100) throw invalidQuery(name);
        break;
      default:
        throw invalidQuery(name);
    }
  }
  return filters;
}

export function validateTaskDraft(draft, categories) {
  if (!draft || typeof draft !== 'object' || Array.isArray(draft)) {
    throw new ApiError(400, 'INVALID_TASK', 'Передайте объект задачи в формате JSON.');
  }

  const title = typeof draft.title === 'string' ? draft.title.trim() : '';
  const { priority, categoryId } = draft;
  const details = {};
  if (!title || title.length > 100) {
    details.title = 'Название должно содержать от 1 до 100 символов после trim().';
  }
  if (!priorities.has(priority)) details.priority = 'Укажите low, medium или high.';
  if (!categories.some(category => category.id === categoryId)) {
    details.categoryId = 'Укажите числовой id существующей категории.';
  }
  if (Object.keys(details).length > 0) {
    throw new ApiError(400, 'INVALID_TASK', 'Проверьте поля задачи.', details);
  }
  return { title, priority, categoryId };
}
