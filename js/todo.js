const TRASH_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>';

window.onload = function () {
  const input = document.querySelector('#newtask input');
  const list = document.querySelector('#tasks');

  function addTask() {
    const text = input.value.trim();
    if (text.length === 0) {
      alert('Введите название задачи!');
      return;
    }
    const task = document.createElement('div');
    task.className = 'task';

    const name = document.createElement('span');
    name.textContent = text;            // textContent: ввод пользователя не выполняется как HTML

    const del = document.createElement('button');
    del.className = 'delete';
    del.title = 'Удалить задачу';
    del.setAttribute('aria-label', 'Удалить задачу');
    del.innerHTML = TRASH_ICON;
    del.onclick = function () { task.remove(); };

    task.append(name, del);
    list.append(task);
    input.value = '';
    input.focus();
  }

  document.querySelector('#push').onclick = addTask;
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') addTask(); });
};
