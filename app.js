let tasks = [];

function validateTask(text) {
  return typeof text === 'string' && text.trim().length > 0;
}

function addTask(taskList, text) {
  return [...taskList, { id: Date.now() + Math.random(), text: text.trim() }];
}

function deleteTask(taskList, id) {
  return taskList.filter(function (task) { return task.id !== id; });
}

function renderTasks() {
  var list = document.getElementById('task-list');
  list.innerHTML = '';

  tasks.forEach(function (task) {
    var li = document.createElement('li');
    li.className = 'task-item';

    var span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    var btn = document.createElement('button');
    btn.className = 'delete-btn';
    btn.textContent = 'Delete';
    btn.setAttribute('aria-label', 'Delete task: ' + task.text);
    btn.addEventListener('click', function () {
      tasks = deleteTask(tasks, task.id);
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

function showError(visible) {
  var msg = document.getElementById('error-msg');
  if (visible) {
    msg.classList.remove('hidden');
  } else {
    msg.classList.add('hidden');
  }
}

function handleAdd() {
  var input = document.getElementById('task-input');
  var text = input.value;

  if (!validateTask(text)) {
    showError(true);
    input.focus();
    return;
  }

  showError(false);
  tasks = addTask(tasks, text);
  input.value = '';
  renderTasks();
  input.focus();
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('add-btn').addEventListener('click', handleAdd);
    document.getElementById('task-input').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') handleAdd();
    });
  });
}

module.exports = { validateTask, addTask, deleteTask };
