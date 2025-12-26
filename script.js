const addTaskBtn = document.getElementById('addTaskBtn');
const taskTitle = document.getElementById('taskTitle');
const taskDesc = document.getElementById('taskDesc');
const taskDate = document.getElementById('taskDate');
const taskTime = document.getElementById('taskTime');
const taskList = document.getElementById('taskList');
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');
const themeToggle = document.getElementById('themeToggle');

let tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
let editIndex = null; // null means we are in "Add Mode", a number means "Edit Mode"

// Theme Toggle Logic
themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const target = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', target);
    themeToggle.innerText = target === 'dark' ? '🌙 Switch Theme' : '☀️ Switch Theme';
});

function updateStats() {
    totalCount.innerText = tasks.length;
    completedCount.innerText = tasks.filter(t => t.completed).length;
}

function render() {
    taskList.innerHTML = '';
    document.getElementById('emptyState').style.display = tasks.length ? 'none' : 'block';
    
    tasks.forEach((task, i) => {
        const item = document.createElement('div');
        item.className = 'task-item';
        item.innerHTML = `
            <div class="task-info">
                <h4 style="${task.completed ? 'text-decoration:line-through; opacity:0.6' : ''}">${task.title}</h4>
                ${task.desc ? `<p>${task.desc}</p>` : ''}
                <small>📅 ${task.date || 'No date'} | 🕒 ${task.time || 'No time'}</small>
            </div>
            <div class="task-actions">
                <button onclick="editTask(${i})" title="Edit Task">✏️</button>
                <button onclick="toggleDone(${i})" title="Mark Done">✅</button>
                <button onclick="removeTask(${i})" title="Delete Task">🗑️</button>
            </div>
        `;
        taskList.appendChild(item);
    });
    updateStats();
}

// Global function to trigger Edit mode
window.editTask = (i) => {
    const task = tasks[i];
    taskTitle.value = task.title;
    taskDesc.value = task.desc;
    taskDate.value = task.date;
    taskTime.value = task.time;
    
    editIndex = i; // Store index
    addTaskBtn.innerText = "💾 Update Task";
    addTaskBtn.style.background = "var(--success-color)";
    taskTitle.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

addTaskBtn.addEventListener('click', () => {
    if (!taskTitle.value.trim()) {
        alert("Please enter a task title.");
        return;
    }

    const taskData = {
        title: taskTitle.value,
        desc: taskDesc.value,
        date: taskDate.value,
        time: taskTime.value,
        completed: editIndex !== null ? tasks[editIndex].completed : false
    };

    if (editIndex !== null) {
        // Update existing task
        tasks[editIndex] = taskData;
        editIndex = null;
        addTaskBtn.innerText = "+ Add Task";
        addTaskBtn.style.background = "var(--accent-color)";
    } else {
        // Add new task
        tasks.push(taskData);
    }

    // Reset Form
    taskTitle.value = '';
    taskDesc.value = '';
    taskDate.value = '';
    taskTime.value = '';
    
    save();
});

window.toggleDone = (i) => { 
    tasks[i].completed = !tasks[i].completed; 
    save(); 
};

window.removeTask = (i) => { 
    if (confirm("Delete this task?")) {
        tasks.splice(i, 1); 
        // If we were editing the task we just deleted, reset mode
        if (editIndex === i) {
            editIndex = null;
            addTaskBtn.innerText = "+ Add Task";
            addTaskBtn.style.background = "var(--accent-color)";
        }
        save(); 
    }
};

function save() {
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    render();
}

// Initial render
render();