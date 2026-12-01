const usersList = document.getElementById("users-list");
const totalUsers = document.getElementById("total-users");
const searchInput = document.getElementById("search-user");
const searchButton = document.getElementById("search-button");
const clearSearchButton = document.getElementById("clear-search");
const usersMessage = document.getElementById("users-message");
const emptyState = document.getElementById("empty-state");

// Armazena os usuários carregados pela API
let allUsers = [];

async function loadUsers() {
  try {
    showMessage("", "");

    const users = await api.get("/users");

    allUsers = users;

    totalUsers.textContent = allUsers.length;

    renderUsers(allUsers);
  } catch (error) {
    console.error("Erro ao carregar usuários:", error);

    showMessage("Erro ao carregar os usuários.", "error");
  }
}

function renderUsers(users) {
  usersList.innerHTML = "";

  if (!users || users.length === 0) {
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;

  users.forEach((user) => {
    const row = document.createElement("tr");

    row.innerHTML = `
            <td>${escapeHTML(user.id)}</td>

            <td>${escapeHTML(user.name)}</td>

            <td>${escapeHTML(user.email)}</td>

            <td>${escapeHTML(user.user_function || "-")}</td>

            <td>
                <div class="user-actions">

                    <a
                        href="user-edit.html?name=${encodeURIComponent(user.name)}"
                        class="action-btn"
                        title="Editar usuário"
                    >
                        Editar
                    </a>

                    <button
                        type="button"
                        class="action-btn delete"
                        data-id="${escapeHTML(user.id)}"
                        title="Excluir usuário"
                    >
                        Excluir
                    </button>

                </div>
            </td>
        `;

    usersList.appendChild(row);
  });
}

function searchUsers() {
  const search = searchInput.value.trim().toLowerCase();

  if (!search) {
    renderUsers(allUsers);
    showMessage("", "");
    return;
  }

  const filteredUsers = allUsers.filter((user) => {
    const name = String(user.name || "").toLowerCase();
    const email = String(user.email || "").toLowerCase();

    return name.includes(search) || email.includes(search);
  });

  renderUsers(filteredUsers);

  if (filteredUsers.length > 0) {
    showMessage(`${filteredUsers.length} usuário(s) encontrado(s).`, "success");
  } else {
    showMessage("Nenhum usuário encontrado.", "error");
  }
}

function clearSearch() {
  searchInput.value = "";

  renderUsers(allUsers);

  showMessage("", "");
}

async function deleteUser(id) {
  const confirmed = confirm("Tem certeza que deseja excluir este usuário?");

  if (!confirmed) return;

  try {
    await api.remove(`/users/${encodeURIComponent(id)}`);

    showMessage("Usuário excluído com sucesso!", "success");

    await loadUsers();
  } catch (error) {
    console.error("Erro ao excluir usuário:", error);

    showMessage("Erro ao excluir o usuário.", "error");
  }
}

function showMessage(message, type) {
  usersMessage.textContent = message;

  usersMessage.className = "message";

  if (type) {
    usersMessage.classList.add(type);
  }

  usersMessage.hidden = !message;
}

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );
}

searchButton.addEventListener("click", searchUsers);

clearSearchButton.addEventListener("click", clearSearch);

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchUsers();
  }
});

// Evento de exclusão na tabela
usersList.addEventListener("click", (event) => {
  const button = event.target.closest(".action-btn.delete");

  if (!button) return;

  deleteUser(button.dataset.id);
});

document.addEventListener("DOMContentLoaded", loadUsers);
