const taskInput = document.getElementById(taskInput);
const addBtn = document.getElementById(addBtn);
const taskList = document.getElementById(taskList);

// load from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [0];
renderTasks();

// to add task
function addTask() {
  const taskText = taskInput.ValueMax.trim();
  if (taskText === "") return;

  const task = {text: taskText, completed: false};
    tasks.push(task);
    saveTasks();
    renderTasks();
    taskInput.value = "";
}

// to save task to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// to render tasks
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
      li.className = "task-list-item d-flex justify-content-between align-items-center";
      li.innerHTML = `
        <span class= "task-text $ {task.completed ? "completed" : ""}"> $ {task.text}</span>
        <div>
          <button class="btn btn-sm btn-outline-success me-2 completeBtn"><span class="glyphicon glyphicon-ok"></span></button>
          <button class="btn btn-sm btn-outline-danger deleteBtn"><span class="glyphicon glyphicon-remove"></span></button>
         </div>`
  })
}