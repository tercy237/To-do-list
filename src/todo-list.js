import Task from './task.js';
import { loadTasks, saveTasks } from './storage.js';

class TodoList {
  constructor(listEl) {
    this.listEl = listEl;
    this.tasks = loadTasks();
    this.dragIndex = null;
  }

  add(description) {
    const text = description.trim();
    if (!text) return;
    this.tasks.push(new Task(text));
    this.update();
  }

  remove(index) {
    this.tasks.splice(index, 1);
    this.update();
  }

  toggle(index) {
    this.tasks[index].toggle();
    this.update();
  }

  clearCompleted() {
    this.tasks = this.tasks.filter((task) => !task.completed);
    this.update();
  }

  move(from, to) {
    if (from === null || from === to) return;
    const [moved] = this.tasks.splice(from, 1);
    this.tasks.splice(to, 0, moved);
    this.update();
  }

  update() {
    saveTasks(this.tasks);
    this.render();
  }

  render() {
    this.listEl.innerHTML = '';
    this.tasks.forEach((task, index) => {
      const li = document.createElement('li');
      li.className = `todo__item${task.completed ? ' completed' : ''}`;
      li.draggable = true;

      const handle = document.createElement('span');
      handle.className = 'todo__handle';
      handle.textContent = '\u22EE\u22EE';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = task.completed;
      checkbox.addEventListener('change', () => this.toggle(index));

      const text = document.createElement('span');
      text.className = 'todo__text';
      text.textContent = task.description;

      const del = document.createElement('button');
      del.className = 'todo__delete';
      del.type = 'button';
      del.setAttribute('aria-label', 'Remove task');
      del.textContent = '\u2715';
      del.addEventListener('click', () => this.remove(index));

      li.addEventListener('dragstart', () => {
        this.dragIndex = index;
        li.classList.add('dragging');
      });
      li.addEventListener('dragend', () => li.classList.remove('dragging'));
      li.addEventListener('dragover', (e) => {
        e.preventDefault();
        li.classList.add('drag-over');
      });
      li.addEventListener('dragleave', () => li.classList.remove('drag-over'));
      li.addEventListener('drop', (e) => {
        e.preventDefault();
        const from = this.dragIndex;
        this.dragIndex = null;
        this.move(from, index);
      });

      li.append(handle, checkbox, text, del);
      this.listEl.appendChild(li);
    });
  }
}

const todo = new TodoList(document.getElementById('list'));
const form = document.getElementById('add-form');
const input = document.getElementById('new-item');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  todo.add(input.value);
  input.value = '';
});

document
  .getElementById('clear-completed')
  .addEventListener('click', () => todo.clearCompleted());

todo.render();