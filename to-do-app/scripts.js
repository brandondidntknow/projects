// Grabbing and storing elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const doneList = document.getElementById('done-list');
const taskList = document.getElementById('task-list');

// Load from localStorage or initialize empty array
let taskData = JSON.parse(localStorage.getItem('taskData')) || [];

// Saves changes to localStorage
function saveTasks() {
    localStorage.setItem('taskData', JSON.stringify(taskData));
}

// Turns taskData into list items on the screen
function renderTasks() {
    taskList.innerHTML = "";
    doneList.innerHTML = "";

    taskData.forEach((task, index) => { 
        const newList = document.createElement('li');
        newList.textContent = task.text;

        const newButton = document.createElement('button');
        newButton.textContent = task.done ? "Delete" : "Done";

        // Handle Done / Delete clicks
        newButton.addEventListener('click', () => {
            if (!task.done) {
                // First click: mark as done
                task.done = true;
            } else {
                // Second click: remove from array
                taskData.splice(index, 1);
            }
            saveTasks();
            renderTasks(); // Re-render the lists
        });

        newList.appendChild(newButton);

        if (task.done) {
            doneList.appendChild(newList);
        } else {
            taskList.appendChild(newList);
        }
    });
}

// Add new task to data, save, and render
taskForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    // Push a new task object into the array
    taskData.push({
        text: taskText,
        done: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = '';
});

// Initial render when the page loads
renderTasks();
