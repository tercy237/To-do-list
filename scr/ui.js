// Everything that touches the page lives here.
export default class UI {
  constructor(todo) {
    this.todo = todo;
    this.editingId = null;
    this.draggedId = null;

    this.formEl = document.getElementById('new-task-form');
    this.listEl = document.getElementById('list');
    this.inputEl = document.getElementById('new-task');
    this.clearBtn = document.getElementById('clear-completed');

    this.todo.onChange = () => this.render();
    this.bindEvents();
    this.render();
  }

  bindEvents() {
    this.formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      this.todo.add(this.inputEl.value);
      this.inputEl.value = '';
      this.inputEl.focus();
    });

    this.clearBtn.addEventListener('click', () => this.todo.clearCompleted());
  }

  static escape(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML.replace(/"/g, '&quot;');
  }

  createItem({ id, description, completed }) {
    const li = document.createElement('li');
    li.draggable = true;
    li.className = completed ? 'completed' : '';

    const content = this.editingId === id
      ? `<input type="text" class="edit" value="${UI.escape(description)}">`
      : `<span>${UI.escape(description)}</span>`;

    li.innerHTML = `
      <input type="checkbox" ${completed ? 'checked' : ''}>
      ${content}
      <button class="delete" type="button">&times;</button>
    `;

    const checkbox = li.querySelector('input[type="checkbox"]');
    checkbox.setAttribute(
      'aria-label',
      `Mark "${description}" ${completed ? 'incomplete' : 'complete'}`,
    );
    checkbox.addEventListener('change', (e) => {
      this.todo.toggle(id, e.target.checked);
    });

    const deleteButton = li.querySelector('.delete');
    deleteButton.setAttribute('aria-label', `Remove "${description}"`);
    deleteButton.addEventListener('click', () => this.todo.remove(id));

    const span = li.querySelector('span');
    if (span) {
      span.addEventListener('dblclick', () => {
        this.editingId = id;
        this.render();
      });
    }

    const editInput = li.querySelector('.edit');
    if (editInput) {
      const finish = () => {
        this.editingId = null;
        this.todo.edit(id, editInput.value);
      };
      editInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') finish();
      });
      editInput.addEventListener('blur', finish);
      setTimeout(() => editInput.focus(), 0);
    }

    this.addDragEvents(li, id);
    return li;
  }

  addDragEvents(li, id) {
    li.addEventListener('dragstart', (e) => {
      this.draggedId = id;
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', String(id));
      li.classList.add('dragging');
    });
    li.addEventListener('dragend', () => {
      this.draggedId = null;
      li.classList.remove('dragging');
    });
    li.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      li.classList.add('over');
    });
    li.addEventListener('dragleave', () => li.classList.remove('over'));
    li.addEventListener('drop', (e) => {
      e.preventDefault();
      this.todo.move(this.draggedId, id);
    });
  }

  render() {
    this.listEl.innerHTML = '';
    this.todo.tasks.forEach((task) => this.listEl.appendChild(this.createItem(task)));
  }
}