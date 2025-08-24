const taskInput = document.getElementById("taskInput");
const taskContainer = document.getElementById("taskContainer");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const task = { text: taskText, completed: false };
  saveTask(task);
  renderTask(task);

  taskInput.value = "";
}

function renderTask(task) {
  const li = document.createElement("li");
  li.className = task.completed ? "completed" : "";

  const span = document.createElement("span");
  span.textContent = task.text;

  const doneBtn = document.createElement("button");
  doneBtn.textContent = "Done";
  doneBtn.classList.add("done");
  doneBtn.onclick = () => toggleComplete(li, task);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete");
  deleteBtn.onclick = () => deleteTask(li, task);

  li.appendChild(span);
  li.appendChild(doneBtn);
  li.appendChild(deleteBtn);

  taskContainer.appendChild(li);
}

function toggleComplete(li, task) {
  task.completed = !task.completed;
  li.classList.toggle("completed");
  updateStorage();
}

function deleteTask(li, task) {
  li.remove();
  removeTask(task);
}

function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStorage() {
  let tasks = [];
  document.querySelectorAll("#taskContainer li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed: li.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function removeTask(task) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks = tasks.filter(t => t.text !== task.text);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => renderTask(task));
}
