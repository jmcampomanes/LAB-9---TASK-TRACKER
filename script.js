let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// CATEGORY ICONS
function getCategoryIcon(category) {
  switch (category) {
    case "Required Tools": return "assets/tools.png";
    case "Coding": return "assets/coding.png";
    case "Chores": return "assets/chores.png";
    case "Studies": return "assets/studies.png";
    case "Others": return "assets/others.png";
    default: return "";
  }
}

// ADD TASK (add.html)
const form = document.getElementById("taskForm");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    tasks.push({
      name: taskName.value,
      category: taskCategory.value,
      completed: false
    });

    saveTasks();
    alert("Task added!");
    form.reset();
  });
}

// VIEW TASKS (view.html)
const taskList = document.getElementById("taskList");
if (taskList) loadTasks();

function loadTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    li.innerHTML = `
      <div class="left">
        <input type="checkbox" ${task.completed ? "checked" : ""} 
          onchange="toggleComplete(${index})">

        <strong>${task.name}</strong>

        <span class="tag">
          <img src="${getCategoryIcon(task.category)}" class="tag-icon">
          ${task.category}
        </span>
      </div>

      <div class="actions">
        <button onclick="editTask(${index})" class="icon-btn">
          <img src="assets/edit.png">
        </button>

        <button onclick="deleteTask(${index})" class="icon-btn delete">
          <img src="assets/delete.png">
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });

  updateProgress();
}

// COMPLETE TASK
function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  loadTasks();
}

// EDIT TASK
function editTask(index) {
  let newName = prompt("Edit task name:", tasks[index].name);
  if (!newName) return;
  tasks[index].name = newName;
  saveTasks();
  loadTasks();
}

// DELETE TASK
function deleteTask(index) {
  if (confirm("Delete this task?")) {
    tasks.splice(index, 1);
    saveTasks();
    loadTasks();
  }
}

// SEARCH TASKS
const search = document.getElementById("searchInput");
if (search) {
  search.addEventListener("input", () => {
    let query = search.value.toLowerCase();

    document.querySelectorAll("#taskList li").forEach(li => {
      li.style.display = li.innerText.toLowerCase().includes(query) ? "" : "none";
    });
  });
}

// PROGRESS BAR UPDATE
function updateProgress() {
  let completed = tasks.filter(t => t.completed).length;
  let percent = tasks.length === 0 ? 0 : (completed / tasks.length) * 100;

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressText").innerText = Math.round(percent) + "% Completed";
}

// RESET ALL TASKS
const resetBtn = document.getElementById("resetBtn");
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (confirm("Reset all tasks?")) {
      tasks = [];
      saveTasks();
      loadTasks();
    }
  });
}
