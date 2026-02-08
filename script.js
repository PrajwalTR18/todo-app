let taskNumber = 1;

// Load saved tasks on page load
window.onload = loadTasks;

// Add task from input
function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();
  if (text === "") return;

  createTask(text, false);
  saveTasks();
  input.value = "";
}

// Create task
function createTask(text, done) {
  const taskList = document.getElementById("taskList");

  const li = document.createElement("li");
  if (done) li.classList.add("done");

  const textSpan = document.createElement("span");
  textSpan.textContent = taskNumber + ". " + text;

  const deleteBtn = document.createElement("span");
  deleteBtn.textContent = "❌";
  deleteBtn.style.cursor = "pointer";

  textSpan.onclick = () => {
    li.classList.toggle("done");
    saveTasks();
  };

  deleteBtn.onclick = () => {
    li.style.opacity = "0";
    li.style.transform = "translateX(20px)";
    setTimeout(() => {
      li.remove();
      saveTasks();
    }, 300);
  };

  li.appendChild(textSpan);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskNumber++;
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").textContent.substring(3),
      done: li.classList.contains("done")
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(task => createTask(task.text, task.done));
}

// 🌙 Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}
