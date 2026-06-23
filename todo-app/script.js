const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');
const taskCount = document.getElementById('task-count');
const clearButton = document.getElementById('clear-completed');
const filterButtons = document.querySelectorAll('.filters button');

let todos = [];
let currentFilter = 'all';

function renderTodos() {
  const visibleTodos = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true;
  });

  todoList.innerHTML = '';

  visibleTodos.forEach(todo => {
    const item = document.createElement('li');
    item.className = `todo-item${todo.completed ? ' completed' : ''}`;

    const label = document.createElement('span');
    label.textContent = todo.text;
    label.addEventListener('click', () => toggleTodo(todo.id));

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => removeTodo(todo.id));

    item.append(label, deleteButton);
    todoList.appendChild(item);
  });

  taskCount.textContent = `${todos.filter(todo => !todo.completed).length} active task${todos.filter(todo => !todo.completed).length === 1 ? '' : 's'}`;
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;

  todos.push({
    id: Date.now(),
    text: trimmed,
    completed: false,
  });

  todoInput.value = '';
  renderTodos();
}

function toggleTodo(id) {
  todos = todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  );
  renderTodos();
}

function removeTodo(id) {
  todos = todos.filter(todo => todo.id !== id);
  renderTodos();
}

function clearCompleted() {
  todos = todos.filter(todo => !todo.completed);
  renderTodos();
}

function updateFilter(selected) {
  currentFilter = selected;
  filterButtons.forEach(button => {
    button.classList.toggle('active', button.dataset.filter === selected);
  });
  renderTodos();
}

todoForm.addEventListener('submit', event => {
  event.preventDefault();
  addTodo(todoInput.value);
});

clearButton.addEventListener('click', clearCompleted);
filterButtons.forEach(button => {
  button.addEventListener('click', () => updateFilter(button.dataset.filter));
});

renderTodos();
