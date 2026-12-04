let tasks = [
    { id: 1, text: "Complete JavaScript", completed: false },
    { id: 2, text: "Study Data Structures ", completed: false },
    { id: 3, text: "Practice C Programming ", completed: false },
    { id: 4, text: "Solve Mathematics Problem", completed: false },
    { id: 5, text: "Prepare for Upcoming Exam", completed: false },
    { id: 6, text: "Organize Due LAb Reports", completed: false },
    { id: 7, text: "Complete Daily Homework", completed: false },
    { id: 8, text: "Practice Web Development", completed: false },
    { id: 9, text: "Prepare all Assighnment", completed: false },
    { id: 10, text: "Revise Today's Lessons", completed: false }
];

export function getTasks() {
    return tasks;
}

export function addTask(task) {
    tasks.push({
        id: Date.now(),
        text: task,
        completed: false
    });
}

export function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
}

export function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
        return task;
    });
}