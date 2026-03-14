// ===== 页面切换 =====
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const page = link.dataset.page;
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        document.getElementById(page).classList.add('active');
        link.classList.add('active');
    });
});

// ===== 暗色模式 =====
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
});

function updateThemeIcon(theme) {
    themeToggle.innerHTML = theme === 'dark' ? '<i class="ri-sun-line"></i>' : '<i class="ri-moon-line"></i>';
}

// ===== 工具箱 =====
function openTool(url) {
    window.open(url, '_blank');
}

// ===== 笔记系统 =====
let notes = JSON.parse(localStorage.getItem('blog_notes') || '[]');
let currentNoteId = null;

function renderNotes() {
    const list = document.getElementById('notesList');
    if (notes.length === 0) {
        list.innerHTML = '<p style="color:var(--text-secondary);text-align:center;padding:2rem;font-size:0.9rem;">还没有笔记<br>写点什么吧 ✍️</p>';
        return;
    }
    list.innerHTML = notes.map((note, i) => `
        <div class="note-item ${note.id === currentNoteId ? 'active' : ''}" onclick="selectNote(${i})">
            <div style="font-weight:500;">${note.title || '无标题'}</div>
            <div class="note-date">${note.date}</div>
        </div>
    `).join('');
}

function selectNote(index) {
    const note = notes[index];
    currentNoteId = note.id;
    document.getElementById('noteTitle').value = note.title;
    document.getElementById('noteContent').value = note.content;
    renderNotes();
}

function newNote() {
    currentNoteId = null;
    document.getElementById('noteTitle').value = '';
    document.getElementById('noteContent').value = '';
    renderNotes();
}

document.getElementById('saveNote').addEventListener('click', () => {
    const title = document.getElementById('noteTitle').value.trim();
    const content = document.getElementById('noteContent').value.trim();
    if (!title && !content) return;

    const now = new Date().toLocaleDateString('zh-CN');
    if (currentNoteId) {
        const note = notes.find(n => n.id === currentNoteId);
        if (note) { note.title = title; note.content = content; note.date = now; }
    } else {
        notes.unshift({ id: Date.now(), title, content, date: now });
        currentNoteId = notes[0].id;
    }
    localStorage.setItem('blog_notes', JSON.stringify(notes));
    renderNotes();
    showMsg('笔记已保存 ✅');
});

document.getElementById('deleteNote').addEventListener('click', () => {
    if (!currentNoteId) return;
    notes = notes.filter(n => n.id !== currentNoteId);
    localStorage.setItem('blog_notes', JSON.stringify(notes));
    newNote();
    showMsg('笔记已删除 🗑️');
});

function showMsg(text) {
    const el = document.createElement('div');
    el.textContent = text;
    Object.assign(el.style, {
        position: 'fixed', bottom: '2rem', right: '2rem',
        background: 'var(--primary)', color: '#fff',
        padding: '0.8rem 1.5rem', borderRadius: '8px',
        fontSize: '0.9rem', zIndex: 999,
        animation: 'fadeIn 0.3s ease'
    });
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2000);
}

// ===== 页脚年份 =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== 初始化 =====
renderNotes();
