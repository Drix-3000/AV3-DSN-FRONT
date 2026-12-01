/* =================================
   USER-CREATE.JS
   Cadastro de usuários
================================= */

// Elementos da página
const userForm = document.getElementById("user-form");

const userName = document.getElementById("user-name");
const userEmail = document.getElementById("user-email");
const userPassword = document.getElementById("user-password");
const userFunction = document.getElementById("user-function");

const userMessage = document.getElementById("user-message");

// Exibe mensagens
function showMessage(message, type) {
  userMessage.textContent = message;
  userMessage.className = "message";

  if (type) {
    userMessage.classList.add(type);
  }

  userMessage.hidden = !message;
}

// Cadastra um novo usuário
async function createUser(event) {
  event.preventDefault();

  const name = userName.value.trim();
  const email = userEmail.value.trim();
  const password = userPassword.value;
  const user_function = userFunction.value.trim();

  // Validações
  if (!name) {
    showMessage("Informe o nome do usuário.", "error");
    userName.focus();
    return;
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showMessage("Informe um e-mail válido.", "error");
    userEmail.focus();
    return;
  }

  if (password.length < 8) {
    showMessage("A senha deve ter pelo menos 8 caracteres.", "error");
    userPassword.focus();
    return;
  }

  // Dados enviados ao backend
  const userData = {
    name,
    email,
    password,
    user_function: user_function || null,
  };

  const submitButton = userForm.querySelector('[type="submit"]');

  try {
    submitButton.disabled = true;
    submitButton.textContent = "Cadastrando...";

    const response = await api.post("/users", userData);

    console.log("Usuário cadastrado:", response);

    showMessage("Usuário cadastrado com sucesso!", "success");

    userForm.reset();

    // Retorna para a lista de usuários
    setTimeout(() => {
      window.location.href = "./users.html";
    }, 1500);
  } catch (error) {
    console.error("Erro ao cadastrar usuário:", error);

    showMessage(
      error.message || "Não foi possível cadastrar o usuário.",
      "error",
    );
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Cadastrar usuário";
  }
}

// Evento de envio do formulário
userForm.addEventListener("submit", createUser);