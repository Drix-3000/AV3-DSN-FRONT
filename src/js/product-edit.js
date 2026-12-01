const productForm = document.getElementById("product-form");

const productName = document.getElementById("product-name");
const productDescription = document.getElementById("product-description");
const productPrice = document.getElementById("product-price");

const productMessage = document.getElementById("product-message");
const loadingMessage = document.getElementById("product-message-loading");

// Obtém o ID pela URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Exibe mensagens
function showMessage(element, message, type) {
  element.textContent = message;
  element.className = "message";

  if (type) {
    element.classList.add(type);
  }

  element.hidden = !message;
}

// Busca os dados do produto
async function loadProduct() {
  if (!id || !/^[1-9]\d*$/.test(id)) {
    showMessage(loadingMessage, "ID do produto inválido.", "error");
    return;
  }

  try {
    showMessage(loadingMessage, "Carregando produto...", "");

    const product = await api.get(`/products/${id}`);

    // Preenche os campos
    productName.value = product.name || "";
    productDescription.value = product.description || "";
    productPrice.value = product.price ?? "";

    // Exibe o formulário
    productForm.hidden = false;

    showMessage(loadingMessage, "", "");
  } catch (error) {
    console.error("Erro ao carregar produto:", error);

    showMessage(
      loadingMessage,
      "Não foi possível carregar o produto.",
      "error",
    );
  }
}

// Atualiza o produto
async function updateProduct(event) {
  event.preventDefault();

  const name = productName.value.trim();
  const description = productDescription.value.trim();
  const price = Number(productPrice.value);

  // Validações
  if (!name) {
    showMessage(productMessage, "Informe o nome do produto.", "error");
    productName.focus();
    return;
  }

  if (productPrice.value === "" || !Number.isFinite(price) || price < 0) {
    showMessage(productMessage, "Informe um preço válido.", "error");
    productPrice.focus();
    return;
  }

  const productData = {
    name,
    description,
    price,
  };

  try {
    const response = await api.put(`/products/${id}`, productData);

    console.log("Produto atualizado:", response);

    showMessage(productMessage, "Produto atualizado com sucesso!", "success");

    // Desabilita o botão para evitar envios duplicados
    const submitButton = productForm.querySelector('[type="submit"]');
    submitButton.disabled = true;

    setTimeout(() => {
      window.location.href = "./products.html";
    }, 1500);
  } catch (error) {
    console.error("Erro ao atualizar produto:", error);

    showMessage(
      productMessage,
      error.message || "Não foi possível atualizar o produto.",
      "error",
    );
  }
}

// Eventos
productForm.addEventListener("submit", updateProduct);

// Carrega o produto ao abrir a página
document.addEventListener("DOMContentLoaded", loadProduct);
