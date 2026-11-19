
// grabbing and storing elements
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const doneList = document.getElementById('done-list');
const taskList = document.getElementById('task-list');
const bntSubmit = document.getElementById("submit-btn");
//localstorage array intialization
let taskData;

//functions

// saves changes to tasks (reading,writing,deleting)
function saveTasks () {
    localStorage.setItem('taskData',JSON.stringify(taskData));
}
// turns TaskData into a list item on the screen
function renderTasks () {
    // clear both list
    taskList.innerHTML = "";
    doneList.innerHTML = "";

    // for each item build li , with task text and give it a button
    taskData.forEach(task => { 
        // create list item
        let newList = document.createElement('li');

        // giving it input value
        newList.textContent = task.text;
        // where the task goes into
        if (task.done === true) {
            doneList.appendChild(newList); // done list
        }
        else {
            taskList.append(newList); // task list
        }
    });

    
}
//localstorage array intialization
// check any localstorage is avaliable 
if (localStorage.getItem('taskData') === null) {
    taskData = [];
}
else {
    taskData = JSON.parse(localStorage.getItem('taskData'));
}

// adds list item into taskList (event-based)
taskForm.addEventListener('submit', (event) => {
    // stop refresh
    event.preventDefault();
    //logs
    console.log('submitted');
     // value from input
    let taskText = taskInput.value.trim()
    // checks if nothing was entered
    if (taskText === '') return;
    //delete button 
    const taskItem = document.createElement('li');
    // stores text in the new list item
    taskItem.textContent = taskText;
   //makes delete button
    let actionBtn = document.createElement('button');
    //adds text inside
    actionBtn.textContent = 'DONE';
    // add the button into the list has a child node
    taskItem.appendChild(actionBtn);
    // adding finished list item to parent node task-form
    taskList.appendChild(taskItem);

    //delete event
   actionBtn.addEventListener('click', () => {
    if (taskItem.parentElement === taskList) {
        // First click: move it to Done
        doneList.appendChild(taskItem);
        // changes button text
        actionBtn.textContent = "DELETE";
    } else {
        // Second click (already in Done): permanently delete it
        taskItem.remove();
    }
    });

    //clears input field from last input query
    taskInput.value = '';
})

