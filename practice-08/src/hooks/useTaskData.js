import { useEffect, useRef, useState } from 'react';

const emptySnapshot = () => ({ tasks: [], categories: [], meta: { total: 0 } });

export function useTaskData({ api, filters }) {
  const [snapshot, setSnapshot] = useState(emptySnapshot);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [mutationError, setMutationError] = useState(null);
  const [pending, setPending] = useState(false);
  const [revision, setRevision] = useState(0);
  const mountedRef = useRef(false);
  const readControllerRef = useRef(null);
  const mutationControllerRef = useRef(null);

  const q = filters.q;
  const completed = filters.completed;
  const priority = filters.priority;
  const categoryId = filters.categoryId;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      readControllerRef.current?.abort();
      mutationControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    readControllerRef.current = controller;

    setStatus('loading');
    setError(null);

    async function load() {
      try {
        const result = await api.loadInitialData(
          { q, completed, priority, categoryId },
          { signal: controller.signal }
        );

        if (!active || controller.signal.aborted) return;

        setSnapshot(result);
        setStatus('ready');
        setError(null);
      } catch (loadError) {
        if (!active || controller.signal.aborted) return;

        setError(loadError);
        setStatus('error');
      }
    }

    void load();

    return () => {
      active = false;
      controller.abort();
      if (readControllerRef.current === controller) {
        readControllerRef.current = null;
      }
    };
  }, [api, q, completed, priority, categoryId, revision]);

  async function mutate(operation) {
    if (!mountedRef.current || mutationControllerRef.current) return false;

    const controller = new AbortController();
    mutationControllerRef.current = controller;
    setPending(true);
    setMutationError(null);

    try {
      await operation(controller.signal);

      if (!mountedRef.current || controller.signal.aborted) return false;

      setRevision(current => current + 1);
      return true;
    } catch (mutationFailure) {
      if (!mountedRef.current || controller.signal.aborted) return false;

      setMutationError(mutationFailure);
      return false;
    } finally {
      if (mutationControllerRef.current === controller) {
        mutationControllerRef.current = null;
        if (mountedRef.current) setPending(false);
      }
    }
  }

  function refresh() {
    setRevision(current => current + 1);
  }

  function saveTask(id, value) {
    return mutate(signal => id === null
      ? api.createTask(value, { signal })
      : api.updateTask(id, value, { signal }));
  }

  function toggleTask(task) {
    return mutate(signal => api.setTaskCompleted(task.id, !task.completed, { signal }));
  }

  function deleteTask(id) {
    return mutate(signal => api.deleteTask(id, { signal }));
  }

  function resetData() {
    return mutate(signal => api.resetDemoData({ signal }));
  }

  return {
    snapshot,
    status,
    error,
    mutationError,
    pending,
    refresh,
    saveTask,
    toggleTask,
    deleteTask,
    resetData,
  };
}
