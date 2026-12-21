'use strict';

// P05: dates use YYYY-MM-DD; completed tasks are never overdue.
// Pending includes overdue tasks. Due today is not overdue.
function summarizeTasks(tasks, today = new Date().toISOString().slice(0, 10)) {
  const summary = { total: tasks.length, pending: 0, completed: 0, overdue: 0 };
  for (const task of tasks) {
    if (task.completed === true) {
      summary.completed++;
    } else {
      summary.pending++;
      if (task.dueDate && task.dueDate < today) summary.overdue++;
    }
  }
  return summary;
}

function testTaskSummary() {
  const tasks = [
    { completed: false, dueDate: '2026-12-20' },
    { completed: true, dueDate: '2026-12-19' },
    { completed: false, dueDate: '2026-12-21' },
    { completed: false, dueDate: '2026-12-22' },
    { completed: false }
  ];
  const actual = summarizeTasks(tasks, '2026-12-21');
  const expected = { total: 5, pending: 4, completed: 1, overdue: 1 };
  for (const key of Object.keys(expected)) {
    if (actual[key] !== expected[key]) throw new Error('P05 failed: ' + key);
  }
  console.log('P05 OK', actual);
  return actual;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { summarizeTasks, testTaskSummary };
  if (typeof require !== 'undefined' && require.main === module) testTaskSummary();
} else {
  testTaskSummary();
}
