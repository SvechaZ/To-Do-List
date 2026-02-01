document.addEventListener('DOMContentLoaded', function () {

    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');
    const clearCompletedBtn = document.getElementById('clearCompleted');

    addBtn.onclick = function () {
        const text = taskInput.value.trim();
        if (text === '') return;

        const li = document.createElement('li');
        li.className =
            'list-group-item d-flex justify-content-between align-items-center';

        li.innerHTML = `
            <div>
                <input type="checkbox" class="form-check-input me-2">
                <span>${text}</span>
            </div>
            <button class="btn btn-sm btn-outline-danger">
                <i class="bi bi-trash"></i>
            </button>
        `;

        li.querySelector('input').onclick = function () {
            li.classList.toggle('completed');
        };

        li.querySelector('button').onclick = function () {
            li.remove();
        };

        taskList.appendChild(li);
        taskInput.value = '';
    };

    taskInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') addBtn.click();
    });

    clearCompletedBtn.onclick = function () {
        const items = taskList.querySelectorAll('li');
        items.forEach(function (li) {
            const checkbox = li.querySelector('input');
            if (checkbox.checked) {
                li.remove();
            }
        });
    };

});
