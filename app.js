const STORAGE_KEY = 'todo.tasks'

let tasks = []

function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
}

function load() {
    const raw = localStorage.getItem(STORAGE_KEY)
    tasks = raw ? JSON.parse(raw) : []
}

function render() {
    const ul = document.getElementById('tasks')
    ul.innerHTML = ''
    tasks.forEach((t, idx) => {
        const li = document.createElement('li')
        li.className = 'task' + (t.completed ? ' completed' : '')

        const chk = document.createElement('input')
        chk.type = 'checkbox'
        chk.checked = !!t.completed
        chk.dataset.idx = idx

        const span = document.createElement('div')
        span.className = 'text'
        span.textContent = t.text

        const del = document.createElement('button')
        del.className = 'btn-icon'
        del.textContent = '✕'
        del.dataset.idx = idx

        li.appendChild(chk)
        li.appendChild(span)
        li.appendChild(del)
        ul.appendChild(li)
    })

    const rem = tasks.filter(t => !t.completed).length
    document.getElementById('count').textContent = `${rem} remaining`
}

function addTask(text) {
    if (!text || !text.trim()) return
    tasks.push({ text: text.trim(), completed: false })
    save();
    render();
}

function toggleTask(idx) {
    if (tasks[idx]) {
        tasks[idx].completed = !tasks[idx].completed
        save();
        render();
    }
}

function deleteTask(idx) {
    tasks.splice(idx, 1)
    save();
    render();
}

document.addEventListener('DOMContentLoaded', () => {
    load();
    render();

    document.getElementById('add-btn').addEventListener('click', () => {
        const v = document.getElementById('task-input')
        addTask(v.value)
        v.value = ''
        v.focus()
    })

    document.getElementById('task-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') document.getElementById('add-btn').click()
    })

    document.getElementById('tasks').addEventListener('click', (e) => {
        const idx = e.target.dataset && e.target.dataset.idx
        if (!idx) return
        if (e.target.type === 'checkbox') toggleTask(Number(idx))
        if (e.target.classList.contains('btn-icon')) deleteTask(Number(idx))
    })

    document.getElementById('clear-completed').addEventListener('click', () => {
        tasks = tasks.filter(t => !t.completed)
        save();
        render();
    })
})