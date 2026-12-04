# To-Do List App

## Project Overview
This is a simple To-Do List Application built using HTML, CSS, and JavaScript. It helps users manage their daily tasks by adding new tasks, marking tasks as completed, and deleting tasks.

The application also displays 10 default tasks when it starts.

## Features

- Displays 10 default tasks.
- Add new tasks to the list.
- Mark tasks as completed using a checkbox.
- Completed tasks appear with a line-through style.
- Delete tasks from the list.
- Prevents adding empty tasks.
- Simple and user-friendly interface.

## Technologies Used

- **HTML** – Creates the structure of the application.
- **CSS** – Designs and styles the application.
- **JavaScript** – Handles task management and user interactions.
- **JavaScript ES Modules** – Separates the code into different files using import and export.

## Project Structure

```text
To-Do-List/
│
├── index.html
├── style.css
├── api.js
├── ui.js
├── main.js
└── README.md
```

## File Description

### 1. index.html
Creates the basic structure of the To-Do List Application.

- Contains the application heading.
- Provides an input field to enter tasks.
- Contains an Add button.
- Provides a list area to display tasks.
- Connects the CSS and JavaScript files.

### 2. style.css
Controls the visual appearance of the application.

- Adds background gradient colors.
- Styles the main container and task box.
- Designs the input field and Add button.
- Styles checkboxes and Delete buttons.
- Adds a line-through effect to completed tasks.

### 3. api.js
Manages the task data and task operations.

It contains four main functions:

- `getTasks()` – Returns all tasks.
- `addTask()` – Adds a new task.
- `deleteTask()` – Deletes a selected task.
- `toggleTask()` – Changes the completion status of a task.

It also contains 10 default tasks.

### 4. ui.js
Handles how tasks are displayed on the webpage.

- Displays all tasks.
- Creates checkboxes for each task.
- Shows task names.
- Creates a Delete button for every task.
- Displays completed tasks with a line-through effect.

### 5. main.js
Connects all the JavaScript files and handles user interactions.

- Displays the initial tasks.
- Handles the Add button click.
- Prevents empty task submission.
- Handles task completion.
- Handles task deletion.
- Updates the task list after every operation.

## How to Run the Project

1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Make sure all five project files are in the same folder.
4. Open `index.html` using the Live Server extension.
5. The To-Do List Application will appear in your browser.

**Note:** Live Server is recommended because the project uses JavaScript ES Modules.

## How to Use

1. Open the application.
2. You will see 10 default tasks.
3. Enter a new task in the input field.
4. Click the **Add** button to add the task.
5. Click the checkbox to mark a task as completed.
6. Click the **Delete** button to remove a task.

## Future Improvements

- Add an Undo option for deleted tasks.
- Store tasks using Local Storage.
- Add an Edit Task feature.
- Add filters for completed and pending tasks.

## Author

Developed as a beginner-level JavaScript project to practice HTML, CSS, JavaScript functions, DOM manipulation, and ES Modules.

---

**Project Name:** To-Do List App  
**Language:** HTML, CSS, JavaScript  
**Project Type:** Beginner JavaScript Project