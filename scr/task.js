export default class Task {
  constructor(description, completed = false, index = 0) {
    this.id = Date.now() + Math.random();
    this.description = description;
    this.completed = completed;
    this.index = index;
  }
}