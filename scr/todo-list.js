import Task from './task.js';
import { loadTasks, saveTasks } from './storage.js';

// All the logic lives here. No DOM code, so it can be tested on its own.
export default class TodoList {
  constructor() {
    this.tasks = loadTasks();
    this.onChange = () => {}; // the UI plugs its render function in here
  }

  update() {
    this.tasks.forEach((task, i) => { task.index = i + 1; });
    saveTasks(this.tasks);
    this.onChange();
  }

  add(description) {
    const text = description.trim();
    if (!text) return;
    this.tasks.push(new Task(text, false, this.tasks.length + 1));
    this.update();
  }

  remove(id) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
    this.update();
  }

  toggle(id, completed) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) return;
    task.completed = completed;
    this.update();
  }

  edit(id, description) {
    const task = this.tasks.find((t) => t.id === id);
    const text = description.trim();
    if (task && text) task.description = text;
    this.update();
  }

  clearCompleted() {
    this.tasks = this.tasks.filter(({ completed }) => !completed);
    this.update();
  }

  move(fromId, toId) {
    const from = this.tasks.findIndex((t) => t.id === fromId);
    const to = this.tasks.findIndex((t) => t.id === toId);
    if (from === -1 || to === -1 || from === to) return;
    const [moved] = this.tasks.splice(from, 1);
    this.tasks.splice(to, 0, moved);
    this.update();
  }
}