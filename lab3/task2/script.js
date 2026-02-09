const input = document.querySelector('#task-input');
const addButton = document.querySelector('#add-btn');
const todoList = document.querySelector('#todo-list');

const addTask = () => {
  const taskText = input.value.trim();

  if (!taskText) {
    return;
  }

  const li = document.createElement('li');
  const checkbox = document.createElement('input');
  const span = document.createElement('span');
  const deleteBtn = document.createElement('button');

  checkbox.type = 'checkbox';
  span.textContent = taskText;
  deleteBtn.textContent = 'Delete';

  checkbox.addEventListener('change', () => {
    span.classList.toggle('done');
  });

  deleteBtn.addEventListener('click', () => {
    todoList.removeChild(li);
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);

  input.value = '';
};

addButton.addEventListener('click', addTask);