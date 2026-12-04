import { getTasks } from "./api.js";

const taskList = document.getElementById("task-list");

export function renderTasks() {

    const tasks = getTasks();

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.id = task.id;

        const label = document.createElement("label");
        label.textContent = task.text;

        if (task.completed) {
            label.style.textDecoration = "line-through";
            label.style.color = "gray";
        }

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.id = task.id;

        li.appendChild(checkbox);
        li.appendChild(label);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });

}
