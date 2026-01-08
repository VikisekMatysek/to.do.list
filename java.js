document.addEventListener('DOMContentLoaded', () => {

    const taskInput = document.querySelector('#task');
    const submitBtn = document.querySelector('#submit');
    const form = document.querySelector('#task-form');
    const taskList = document.querySelector('#tasks');

    submitBtn.disabled = true;

    taskInput.onkeyup = () => {
        submitBtn.disabled = taskInput.value.trim().length === 0;
    };

    form.onsubmit = () => {
        const li = document.createElement('li');
        li.textContent = taskInput.value;

        const del = document.createElement('button');
        del.textContent = "X";
        del.onclick = () => li.remove();

        li.appendChild(del);
        taskList.appendChild(li);

        taskInput.value = '';
        submitBtn.disabled = true;

        return false;
    };

});