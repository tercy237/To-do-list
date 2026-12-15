export default class Task {
  constructor(description, completed = false) {
    this.description = description;
    this.completed = completed;
  }

  toggle() {
    this.completed = !this.completed;
  }

  static fromObject(obj) {
    return new Task(obj.description, obj.completed);
  }
}