 const todoInput = document.getElementById("todo-input");
const newTaskButton = document.getElementById("add-task-button");
const todolist = document.getElementById("todo-list");

let tasks = [];

newTaskButton.addEventListener('click', () => {
    const taskText = todoInput.value.trim();
    if(taskText === "") return;
    
    const newTask = {
        id: Date.now(),
        text: taskText,
        complete: false
    };
    
    tasks.push(newTask);
    todoInput.value = "";
    console.log("New task added:", newTask);
});