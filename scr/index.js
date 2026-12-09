import './styles.css';
import TodoList from './todo-list.js';
import UI from './ui.js';

const todoList = new TodoList();
new UI(todoList);