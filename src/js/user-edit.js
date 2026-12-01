
const form = document.getElementById("user-edit-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const functionInput = document.getElementById("user-function");

const message = document.getElementById("message");
const saveButton = document.getElementById("save-button");

// Recebe o nome do usuário pela URL
const params = new URLSearchParams(window.location.search);
const userName = params.get("name");

// Exibe mensagens na tela
function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
}

// Busca os dados do usuário
async function loadUser() {

    if (!userName) {
        showMessage("Nome do usuário não informado.", "error");
        saveButton.disabled = true;
        return;
    }

    try {
        const user = await api.get(
            `/users/${encodeURIComponent(userName)}`
        );

        if (!user || Array.isArray(user)) {
            throw new Error("Usuário não encontrado.");
        }

        nameInput.value = user.name || "";
        emailInput.value = user.email || "";
        functionInput.value = user.user_function || "";

    } catch (error) {
        console.error("Erro ao buscar usuário:", error);

        showMessage(
            error.message || "Erro ao carregar usuário.",
            "error"
        );

        saveButton.disabled = true;
    }
}

// Atualiza os dados do usuário
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const user_function = functionInput.value;

    if (!name || !email || !user_function) {
        showMessage("Preencha todos os campos.", "error");
        return;
    }

    const userData = {
        name,
        email,
        user_function
    };

    try {
        saveButton.disabled = true;
        saveButton.textContent = "Salvando...";

        await api.put(
            `/users/${encodeURIComponent(userName)}`,
            userData
        );

        showMessage("Usuário atualizado com sucesso!", "success");

        setTimeout(() => {
            window.location.href = "users.html";
        }, 1500);

    } catch (error) {
        console.error("Erro ao atualizar usuário:", error);

        showMessage(
            error.message || "Erro ao atualizar usuário.",
            "error"
        );

    } finally {
        saveButton.disabled = false;
        saveButton.textContent = "Salvar Alterações";
    }
});

// Inicializa a página
loadUser();