const API = "https://todo-app-4cha.onrender.com";

// load tasks on start
async function loadTasks() {
  const res = await fetch(API + "/tasks");
  const data = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  data.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${task}
      <span class="delete-btn" onclick="deleteTask(${index})">❌</span>
    `;
    list.appendChild(li);
  });
}

// add task
async function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value;

  if (!task.trim()) return;

  await fetch(API + "/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task })
  });

  input.value = "";
  loadTasks();
}

// delete task
async function deleteTask(index) {
  await fetch(API + "/tasks/" + index, {
    method: "DELETE"
  });

  loadTasks();
}

// initial load
loadTasks();
