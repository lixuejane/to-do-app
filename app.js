// ===== Görev Listesi (State) =====
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentFilter = 'all';

// ===== DOM Elemanları =====
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');

// ===== Sayfa yüklendiğinde görevleri render et =====
document.addEventListener('DOMContentLoaded', () => {
    renderTodos();
});

// ===== Enter tuşuyla görev ekleme =====
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// ===== Yeni Görev Ekleme =====
function addTodo() {
    const text = todoInput.value.trim();

    if (text === '') {
        // Input'u kırmızı border ile uyar
        todoInput.style.borderColor = '#ef4444';
        setTimeout(() => {
            todoInput.style.borderColor = '';
        }, 1500);
        return;
    }

    const todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(todo);
    saveTodos();
    renderTodos();

    // Input'u temizle
    todoInput.value = '';
    todoInput.focus();
}

// ===== Görev Tamamlama =====
function toggleTodo(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });

    saveTodos();
    renderTodos();
}

// ===== Görev Silme =====
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

// ===== Tamamlananları Temizle =====
function clearCompleted() {
    todos = todos.filter(todo => !todo.completed);
    saveTodos();
    renderTodos();
}

// ===== Filtreleme =====
function filterTodos(filter) {
    currentFilter = filter;

    // Aktif filtre butonunu güncelle
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filter) {
            btn.classList.add('active');
        }
    });

    renderTodos();
}

// ===== Görevleri Render Et =====
function renderTodos() {
    // Filtrelenmiş görevler
    let filtered = todos;

    if (currentFilter === 'active') {
        filtered = todos.filter(todo => !todo.completed);
    } else if (currentFilter === 'completed') {
        filtered = todos.filter(todo => todo.completed);
    }

    // Listeyi temizle
    todoList.innerHTML = '';

    // Görevleri ekle
    filtered.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <div class="checkbox" onclick="toggleTodo(${todo.id})"></div>
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <button class="delete-btn" onclick="deleteTodo(${todo.id})" title="Sil">✕</button>
        `;

        todoList.appendChild(li);
    });

    // İstatistikleri güncelle
    updateStats();

    // Boş durum kontrolü
    if (filtered.length === 0) {
        emptyState.classList.add('visible');
    } else {
        emptyState.classList.remove('visible');
    }
}

// ===== İstatistikleri Güncelle =====
function updateStats() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;

    totalCount.textContent = `${total} görev`;
    completedCount.textContent = `${completed} tamamlandı`;
}

// ===== LocalStorage'a Kaydet =====
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// ===== HTML Escape (Güvenlik) =====
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
