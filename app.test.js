const { validateTask, addTask, deleteTask } = require('./app');

// ─── validateTask ────────────────────────────────────────────────────────────

describe('validateTask', () => {
  test('returns true for a normal string', () => {
    expect(validateTask('Buy milk')).toBe(true);
  });

  test('returns false for an empty string', () => {
    expect(validateTask('')).toBe(false);
  });

  test('returns false for a whitespace-only string', () => {
    expect(validateTask('   ')).toBe(false);
  });

  test('returns false for a number', () => {
    expect(validateTask(42)).toBe(false);
  });

  test('returns false for null', () => {
    expect(validateTask(null)).toBe(false);
  });

  test('returns false for undefined', () => {
    expect(validateTask(undefined)).toBe(false);
  });

  test('returns true for a string that is only spaces around valid text', () => {
    expect(validateTask('  hello  ')).toBe(true);
  });
});

// ─── addTask ─────────────────────────────────────────────────────────────────

describe('addTask', () => {
  test('appends a task to an empty list', () => {
    const result = addTask([], 'Walk the dog');
    expect(result).toHaveLength(1);
    expect(result[0].text).toBe('Walk the dog');
  });

  test('appends a task to a non-empty list without mutating original', () => {
    const original = [{ id: 1, text: 'Existing task' }];
    const result = addTask(original, 'New task');
    expect(result).toHaveLength(2);
    expect(original).toHaveLength(1); // original unchanged
    expect(result[1].text).toBe('New task');
  });

  test('trims whitespace from the task text', () => {
    const result = addTask([], '  Trimmed  ');
    expect(result[0].text).toBe('Trimmed');
  });

  test('each added task receives a unique id', () => {
    const first = addTask([], 'Task A');
    const second = addTask(first, 'Task B');
    expect(second[0].id).not.toBe(second[1].id);
  });

  test('returned list is a new array reference', () => {
    const original = [];
    const result = addTask(original, 'Task');
    expect(result).not.toBe(original);
  });
});

// ─── deleteTask ──────────────────────────────────────────────────────────────

describe('deleteTask', () => {
  const baseTasks = [
    { id: 10, text: 'Task A' },
    { id: 20, text: 'Task B' },
    { id: 30, text: 'Task C' },
  ];

  test('removes the task with the matching id', () => {
    const result = deleteTask(baseTasks, 20);
    expect(result).toHaveLength(2);
    expect(result.find(t => t.id === 20)).toBeUndefined();
  });

  test('leaves all other tasks intact', () => {
    const result = deleteTask(baseTasks, 20);
    expect(result[0].id).toBe(10);
    expect(result[1].id).toBe(30);
  });

  test('returns an unchanged list when id does not exist', () => {
    const result = deleteTask(baseTasks, 999);
    expect(result).toHaveLength(3);
  });

  test('does not mutate the original list', () => {
    deleteTask(baseTasks, 10);
    expect(baseTasks).toHaveLength(3);
  });

  test('returns an empty array when the only task is deleted', () => {
    const single = [{ id: 5, text: 'Only task' }];
    const result = deleteTask(single, 5);
    expect(result).toHaveLength(0);
  });

  test('returns a new array reference', () => {
    const result = deleteTask(baseTasks, 10);
    expect(result).not.toBe(baseTasks);
  });
});
