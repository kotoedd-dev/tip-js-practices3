import { ApiError } from './errors.js';

export function parsePositiveId(raw) {
  if (typeof raw !== 'string' || !/^[1-9]\d*$/.test(raw)) return null;
  const value = Number(raw);
  return Number.isSafeInteger(value) ? value : null;
}

export function parseFilters(searchParams) {
  const allowed = new Set(['completed', 'priority', 'categoryId', 'q']);
  for (const name of searchParams.keys()) {
    if (!allowed.has(name)) {
      throw new ApiError(400, 'INVALID_QUERY', `Неизвестный параметр: ${name}.`);
    }
    if (searchParams.getAll(name).length !== 1) {
      throw new ApiError(400, 'INVALID_QUERY', `Параметр ${name} не должен повторяться.`);
    }
  }

  const filters = { completed: null, priority: null, categoryId: null, q: '' };

  if (searchParams.has('completed')) {
    const raw = searchParams.get('completed');
    if (raw !== 'true' && raw !== 'false') {
      throw new ApiError(400, 'INVALID_QUERY', 'Параметр completed должен быть true или false.');
    }
    filters.completed = raw === 'true';
  }

  if (searchParams.has('priority')) {
    const raw = searchParams.get('priority');
    if (!['low', 'medium', 'high'].includes(raw)) {
      throw new ApiError(400, 'INVALID_QUERY', 'Недопустимый приоритет.');
    }
    filters.priority = raw;
  }

  if (searchParams.has('categoryId')) {
    const raw = searchParams.get('categoryId');
    const id = parsePositiveId(raw);
    if (id === null) {
      throw new ApiError(400, 'INVALID_QUERY', 'categoryId должен быть положительным безопасным целым без ведущих нулей.');
    }
    filters.categoryId = id;
  }

  if (searchParams.has('q')) {
    const raw = searchParams.get('q').trim();
    if (raw.length > 100) {
      throw new ApiError(400, 'INVALID_QUERY', 'Длина q не должна превышать 100 символов.');
    }
    filters.q = raw;
  }

  return filters;
}
