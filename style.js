const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-task-btn");
const list = document.getElementById("task-list");

// Add task when button clicked
addBtn.addEventListener("click", addTask);

// Add task on Enter key
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = input.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = taskText;

  let span = document.createElement("span");
  span.innerHTML = "\u00D7"; // close button
  li.appendChild(span);

  list.appendChild(li);
  input.value = "";
  saveData();
}

// Mark completed or delete
list.addEventListener("click", function (e) {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
});

// Save to localStorage
function saveData() {
  localStorage.setItem("todoData", list.innerHTML);
}

// Load from localStorage
function loadData() {
  const saved = localStorage.getItem("todoData");
  if (saved) {
    list.innerHTML = saved;
  }
}

loadData();
