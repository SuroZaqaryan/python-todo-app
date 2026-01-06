const API_BASE_URL = 'http://localhost:8000';

let tasks = [];
let currentEditId = null;

const taskForm = document.getElementById('taskForm');
const tasksList = document.getElementById('tasksList');
const editModal = document.getElementById('editModal');
const editForm = document.getElementById('editForm');
const closeModal = document.querySelector('.close');
const cancelEdit = document.getElementById('cancelEdit');

taskForm.addEventListener('submit', handleCreateTask);
editForm.addEventListener('submit', handleUpdateTask);
closeModal.addEventListener('click', closeEditModal);
cancelEdit.addEventListener('click', closeEditModal);

window.addEventListener('click', (event) => {
    if (event.target === editModal) {
        closeEditModal();
    }
});

async function loadTasks() {
    try {
        const response = await fetch(`${API_BASE_URL}/tasks`);
        if (!response.ok) {
            throw new Error('Ошибка загрузки задач');
        }
        tasks = await response.json();
        renderTasks();
    } catch (error) {
        console.error('Ошибка:', error);
        tasksList.innerHTML = '<p class="empty">Ошибка загрузки задач. Убедитесь, что сервер запущен.</p>';
    }
}

async function handleCreateTask(event) {
    event.preventDefault();
    
    const formData = new FormData(taskForm);
    const taskData = {
        title: formData.get('title'),
        description: formData.get('description') || null,
        priority: parseInt(formData.get('priority')) || 1
    };

    try {
        const response = await fetch(`${API_BASE_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        if (!response.ok) {
            throw new Error('Ошибка создания задачи');
        }

        taskForm.reset();
        await loadTasks();
    } catch (error) {
        console.error('Ошибка:', error);
        alert('Не удалось создать задачу. Попробуйте еще раз.');
    }
}

async function handleUpdateTask(event) {
    event.preventDefault();
    
    const formData = new FormData(editForm);
    const taskData = {
        title: formData.get('title'),
        description: formData.get('description') || null,
        priority: parseInt(formData.get('priority')) || 1,
        is_completed: formData.get('is_completed') === 'on'
    };

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${currentEditId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(taskData)
        });

        if (!response.ok) {
            throw new Error('Ошибка обновления задачи');
        }

        closeEditModal();
        await loadTasks();
    } catch (error) {
        console.error('Ошибка:', error);
        alert('Не удалось обновить задачу. Попробуйте еще раз.');
    }
}

async function handleDeleteTask(taskId) {
    if (!confirm('Вы уверены, что хотите удалить эту задачу?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Ошибка удаления задачи');
        }

        await loadTasks();
    } catch (error) {
        console.error('Ошибка:', error);
        alert('Не удалось удалить задачу. Попробуйте еще раз.');
    }
}

function openEditModal(task) {
    currentEditId = task.id;
    document.getElementById('editId').value = task.id;
    document.getElementById('editTitle').value = task.title;
    document.getElementById('editDescription').value = task.description || '';
    document.getElementById('editPriority').value = task.priority;
    document.getElementById('editCompleted').checked = task.is_completed;
    editModal.style.display = 'block';
}

function closeEditModal() {
    editModal.style.display = 'none';
    currentEditId = null;
    editForm.reset();
}

function renderTasks() {
    if (tasks.length === 0) {
        tasksList.innerHTML = '<p class="empty">Нет задач. Создайте первую задачу!</p>';
        return;
    }

    tasksList.innerHTML = tasks.map(task => {
        const createdDate = new Date(task.created_at).toLocaleString('ru-RU');
        const completedClass = task.is_completed ? 'completed' : '';
        
        return `
            <div class="task-card ${completedClass}">
                <div class="task-header">
                    <div class="task-title">${escapeHtml(task.title)}</div>
                    <span class="task-priority priority-${task.priority}">Приоритет ${task.priority}</span>
                </div>
                ${task.description ? `<div class="task-description">${escapeHtml(task.description)}</div>` : ''}
                <div class="task-footer">
                    <div class="task-date">Создано: ${createdDate}</div>
                    <div class="task-actions">
                        <button class="btn btn-edit" data-task-id="${task.id}">
                            Редактировать
                        </button>
                        <button class="btn btn-danger" data-task-id="${task.id}">
                            Удалить
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    tasksList.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', () => {
            const taskId = parseInt(btn.getAttribute('data-task-id'));
            const task = tasks.find(t => t.id === taskId);
            if (task) {
                openEditModal(task);
            }
        });
    });

    tasksList.querySelectorAll('.btn-danger').forEach(btn => {
        btn.addEventListener('click', () => {
            const taskId = parseInt(btn.getAttribute('data-task-id'));
            handleDeleteTask(taskId);
        });
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

loadTasks();

