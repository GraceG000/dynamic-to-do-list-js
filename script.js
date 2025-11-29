// script.js
// Persist tasks in localStorage and sync DOM with the tasks array

document.addEventListener('DOMContentLoaded', function () {
    // Select DOM elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // In-memory tasks array (source of truth)
    let tasks = [];

    /**
     * Save current tasks array to localStorage
     */
    function saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    /**
     * Render the tasks array into the DOM.
     * Rebuilds the entire list so indices remain consistent.
     */
    function renderTasks() {
        // Clear existing list
        taskList.innerHTML = '';

        // Create list items from tasks array
        tasks.forEach((taskText, index) => {
            const li = document.createElement('li');
            li.textContent = taskText;

            // Create Remove button
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.className = 'remove-btn';

            // When clicked, remove the item from tasks and re-render + save
            removeBtn.addEventListener('click', function () {
                tasks.splice(index, 1); // remove the task at this index
                saveTasks();
                renderTasks();
            });

            // Append button and list item
            li.appendChild(removeBtn);
            taskList.appendChild(li);
        });
    }

    /**
     * Add a new task.
     * If save === true, the task will be added to tasks array and persisted.
     * If taskText is provided, it will be used; otherwise, value is read from input.
     */
    function addTask(taskText = null, save = true) {
        // Obtain and trim task text (use provided taskText if given)
        const text = (taskText !== null) ? String(taskText).trim() : taskInput.value.trim();

        // Validate
        if (text === '') {
            alert('Please enter a task.');
            return;
        }

        // If instructed to save, update tasks array and persist
        if (save) {
            tasks.push(text);
            saveTasks();
        }

        // Clear input if the task came from the input field
        if (taskText === null) {
            taskInput.value = '';
        }

        // Re-render the tasks in the DOM
        renderTasks();
    }

    /**
     * Load tasks from localStorage into the tasks array and render them.
     */
    function loadTasks() {
        const stored = JSON.parse(localStorage.getItem('tasks') || '[]');
        if (Array.isArray(stored) && stored.length > 0) {
            tasks = stored.slice(); // copy stored tasks into memory
        } else {
            tasks = [];
        }
        renderTasks();
    }

    // Event listener for Add Task button
    addButton.addEventListener('click', function () {
        addTask(); // read from input and save
    });

    // Enter key support for the input field
    taskInput.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            addTask();
        }
    });

    // Load tasks on page load
    loadTasks();
});
