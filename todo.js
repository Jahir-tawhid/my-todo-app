
// ==========================================
// 1. DOM ELEMENT SELECTION
// ==========================================
// Selecting HTML elements to interact with them in JavaScript
let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================
// Storing tasks data and tracking task IDs
let tasks = [];
let taskIdCounter = 1;

// ==========================================
// 3. RENDER FUNCTION
// ==========================================
// Updating the UI dynamically based on the 'tasks' array
function render() {
  taskList.innerHTML = ""; // Clear old list items before rendering updated list

  tasks.forEach((task) => {
    // Create main list item element
    let li = document.createElement("li");
    li.classList.add("task-item");

    // Create text span element for the task
    let span = document.createElement("span");
    span.classList.add("task-text");
    span.textContent = task.text;

    // Apply 'completed' style class if task.completed is true
    if (task.completed) {
      span.classList.add("completed");
    }

    // Create wrapper div for buttons
    let btnWrapper = document.createElement("div");
    btnWrapper.classList.add("task-buttons");

    // Create complete/done button
    let cmpltBtn = document.createElement("button");
    cmpltBtn.textContent = "✅";
    cmpltBtn.addEventListener("click", () => {
      completeTask(task.id);
    });

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.addEventListener("click", () => {
      deleteTask(task.id);
    });

    // Append buttons to wrapper
    btnWrapper.appendChild(cmpltBtn);
    btnWrapper.appendChild(deleteBtn);

    // Append span and button wrapper to list item
    li.appendChild(span);
    li.appendChild(btnWrapper);

    // Append list item to the main task list ul
    taskList.appendChild(li);
  });
}

// ==========================================
// 4. ADD TASK FUNCTION
// ==========================================
// Creating a new task object and pushing it to the tasks array
function addTask() {
  let taskText = taskInput.value.trim();
  console.log(taskText, "taskText");

  // Prevent adding empty tasks
  if (taskText == "") {
    return;
  }

  // Define new task object structure
  let newTask = {
    id: taskIdCounter++,
    text: taskText,
    completed: false,
  };

  // Add new task to the array
  tasks.push(newTask);
  console.log(tasks);

  // Clear input field after adding
  taskInput.value = "";

  // Re-render the UI
  render();
}

// Event listener for the Add button
addBtn.addEventListener("click", addTask);

// ==========================================
// 5. COMPLETE TASK FUNCTION
// ==========================================
// Toggling the completed status of a specific task by its ID
function completeTask(id) {
  let task = tasks.find((task) => task.id == id);

  task.completed = !task.completed; // Toggle true/false
  render();
}

// ==========================================
// 6. DELETE TASK FUNCTION
// ==========================================
// Removing a specific task from the array by filtering it out
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id != id);

  render();
}