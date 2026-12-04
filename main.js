import {
    getTasks,
    addTask,
    deleteTask,
    toggleTask
} from "./api.js";

import { renderTasks } from "./ui.js";

const inputBox = document.getElementById("input-box");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Show initial tasks
renderTasks();

// Add new task
addBtn.addEventListener("click", function() {

    const task = inputBox.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    addTask(task);

    inputBox.value = "";

    renderTasks();
});

// Complete and Delete tasks
taskList.addEventListener("click", function(e) {

    if (e.target.type === "checkbox") {

        const id = Number(e.target.dataset.id);

        toggleTask(id);

        renderTasks();
    }

    if (e.target.tagName === "BUTTON") {

        const id = Number(e.target.dataset.id);

        deleteTask(id);

        renderTasks();
    }

});
