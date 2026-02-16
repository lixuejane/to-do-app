// ===== State =====
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let currentCategory = 'all';
let searchQuery = '';

// ===== DOM =====
const todoInput = document.getElementById('todoInput');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');
const prioritySelect = document.getElementById('prioritySelect');
const activeList = document.getElementById('activeList');
const completedList = document.getElementById('completedList');
const activeSection = document.getElementById('activeSection');
const completedSection = document.getElementById('completedSection');
const emptyState = document.getElementById('emptyState');
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');

// ===== Tarih Göster =====
function updateDate() {
    const now = new Date();
    const days = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
    const months = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

    document.getElementById('currentDay').textContent = `${now.getDate()} ${months[now.getMonth()]}`;
    document.getElementById('currentDate').textContent = days[now.getDay()];
}

// ===== Sayfa Yüklendiğinde =====
document.addEventListener('DOMContentLoaded', () => {
    updateDate();
    renderTodos();
});

// ===== Enter ile Ekleme =====
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

// ===== Yeni Görev Ekle =====
function addTodo() {
    const text = todoInput.value.trim();
    if (text === '') {
        todoInput.style.borderColor = '#CD8D7B';
        todoInput.style.boxShadow = '0 0 0 3px rgba(205,141,123,0.2)';
        setTimeout(() => {
            todoInput.style.borderColor = '';
            todoInput.style.boxShadow = '';
        }, 1500);
        return;
    }

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    const todo = {
        id: Date.now(),
        text: text,
        completed: false,
        category: categorySelect.value,
        priority: prioritySelect.value,
        time: timeStr
    };

    todos.unshift(todo);
    saveTodos();
    renderTodos();
    todoInput.value = '';
    todoInput.focus();
}

// ===== Tamamla =====
function toggleTodo(id) {
    todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveTodos();
    renderTodos();
}

// ===== Sil =====
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    renderTodos();
}

// ===== Tamamlananları Temizle =====
function clearCompleted() {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    renderTodos();
}

// ===== Kategori Filtrele =====
function filterByCategory(category) {
    currentCategory = category;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    renderTodos();
}

// ===== Arama =====
function searchTodos() {
    searchQuery = searchInput.value.trim().toLowerCase();
    renderTodos();
}

// ===== Kategori Bilgileri =====
const categoryInfo = {
    kisisel: { label: 'Kişisel', icon: 'yard' },
    is: { label: 'İş', icon: 'local_florist' },
    alisveris: { label: 'Alışveriş', icon: 'filter_vintage' }
};

const priorityIcons = {
    high: '🔴',
    normal: '',
    low: '🟢'
};

// ===== Render =====
function renderTodos() {
    let filtered = todos;

    // Kategori filtresi
    if (currentCategory !== 'all') {
        filtered = filtered.filter(t => t.category === currentCategory);
    }

    // Arama filtresi
    if (searchQuery) {
        filtered = filtered.filter(t => t.text.toLowerCase().includes(searchQuery));
    }

    const active = filtered.filter(t => !t.completed);
    const completed = filtered.filter(t => t.completed);

    // Aktif görevler
    activeList.innerHTML = '';
    active.forEach(todo => {
        activeList.appendChild(createTodoElement(todo));
    });

    // Tamamlanan görevler
    completedList.innerHTML = '';
    completed.forEach(todo => {
        completedList.appendChild(createTodoElement(todo));
    });

    // Section görünürlükleri
    activeSection.style.display = active.length > 0 ? 'block' : 'none';
    completedSection.style.display = completed.length > 0 ? 'block' : 'none';

    // Boş durum
    if (filtered.length === 0) {
        emptyState.classList.add('visible');
    } else {
        emptyState.classList.remove('visible');
    }

    // İstatistikler
    updateStats();
}

// ===== Todo Element Oluştur =====
function createTodoElement(todo) {
    const li = document.createElement('li');
    const cat = categoryInfo[todo.category] || categoryInfo.kisisel;
    const isCompleted = todo.completed;

    li.className = `todo-item ${isCompleted ? 'completed' : ''}`;
    li.dataset.category = todo.category;

    li.innerHTML = `
        <div class="checkbox" onclick="toggleTodo(${todo.id})">
            <input type="checkbox" ${isCompleted ? 'checked' : ''}>
            <span class="material-icons check-icon">check</span>
        </div>
        <div class="todo-content">
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <div class="todo-meta">
                <span class="todo-time">${todo.time || ''}</span>
                <span class="meta-dot ${todo.category}"></span>
                <span class="todo-category-label">${cat.label}</span>
                ${todo.priority !== 'normal' ? `<span class="todo-priority">${priorityIcons[todo.priority]}</span>` : ''}
            </div>
        </div>
        <span class="material-symbols-outlined todo-cat-icon ${todo.category}">${cat.icon}</span>
        <button class="delete-btn" onclick="event.stopPropagation(); deleteTodo(${todo.id})" title="Sil">
            <span class="material-icons">close</span>
        </button>
    `;

    return li;
}

// ===== İstatistikler =====
function updateStats() {
    const total = todos.length;
    const done = todos.filter(t => t.completed).length;
    totalCount.textContent = `${total} görev`;
    completedCount.textContent = `${done} tamamlandı`;
}

// ===== Kaydet =====
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// ===== HTML Escape =====
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
