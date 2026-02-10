// HTML Elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const pendingList = document.getElementById("pendingList");
const completedList = document.getElementById("completedList");

// Add task
addBtn.addEventListener("click", () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return alert("Please enter a task!");

    const time = new Date().toLocaleString();

    const li = document.createElement("li");
    li.className = "task";
    li.innerHTML = `
        <span>${taskText} <br><small>Added: ${time}</small></span>
        <div class="controls">
            <button class="done-btn">Done</button>
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    pendingList.appendChild(li);
    taskInput.value = "";

    addTaskActions(li);
});

// Handle edit / delete / complete
function addTaskActions(taskItem) {
    const doneBtn = taskItem.querySelector(".done-btn");
    const editBtn = taskItem.querySelector(".edit-btn");
    const deleteBtn = taskItem.querySelector(".delete-btn");

    // Mark as done
    doneBtn.addEventListener("click", () => {
        taskItem.classList.add("completed");
        const time = new Date().toLocaleString();
        taskItem.querySelector("small").innerText = `Completed: ${time}`;
        completedList.appendChild(taskItem);
    });

    // Edit task
    editBtn.addEventListener("click", () => {
        const newText = prompt("Edit task:", taskItem.querySelector("span").innerText);
        if (newText) {
            taskItem.querySelector("span").innerHTML = `${newText}<br><small>Edited: ${new Date().toLocaleString()}</small>`;
        }
    });

    // Delete task
    deleteBtn.addEventListener("click", () => {
        taskItem.remove();
    });
}
