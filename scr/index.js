
import './styles.css';

const tasks=[
    {
        description: "Buy Tomatoes",
        completed: false,
        index: 0
    },
       {
        description: "Buy Chicken",
        completed: false,
        index: 1
    },
       {
        description: "Grind Fufu",
        completed: false,
        index: 2
    },
       {
        description: "Buy Njamanjama",
        completed: false,
        index: 3
    }
]

// Function to iterate the array and render tasks in HTML
function render(listEl) {
  if (!listEl) {
    throw new Error('Task list element "#list" was not found.');
  }

  listEl.innerHTML = '';
  tasks.forEach((task) => {
    const item = document.createElement('li');
    item.textContent = task.description;
    listEl.appendChild(item);
  });
}
render(document.querySelector('#list'));