const API_URL = "https://backendlistsql.onrender.com";

async function loadTasks() {
  const response = await fetch(`${API_URL}/tasks`);

  const tasks = await response.json();

  const table = document.getElementById("taskTable");

  table.innerHTML = "";

  tasks.forEach((task) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td class="${task.completed ? "completed" : ""}">
        ${task.title}
      </td>

      <td>
        ${task.completed ? "Concluída" : "Pendente"}
      </td>

      <td>
        <button onclick="toggleTask(${task.id}, ${task.completed})">
          ✔
        </button>

        <button onclick="editTask(${task.id}, '${task.title}')">
          Editar
        </button>

        <button onclick="deleteTask(${task.id})">
          Deletar
        </button>
      </td>
    `;

    table.appendChild(row);
  });
}

async function addTask() {
  const input = document.getElementById("taskInput");

  if (!input.value) return;

  await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: input.value,
    }),
  });

  input.value = "";

  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: "DELETE",
  });

  loadTasks();
}

async function toggleTask(id, completed) {
  await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      completed: !completed,
    }),
  });

  loadTasks();
}

async function editTask(id, currentTitle) {
  const newTitle = prompt("Editar tarefa:", currentTitle);

  if (!newTitle) return;

  await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: newTitle,
    }),
  });

  loadTasks();
}

loadTasks();
