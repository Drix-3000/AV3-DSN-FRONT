const productId = document.getElementById("product-id");
const productName = document.getElementById("product-name");
const productDescription = document.getElementById("product-description");
const productPrice = document.getElementById("product-price");
const productContent = document.getElementById("product-content");
const productMessage = document.getElementById("product-message");
const editProduct = document.getElementById("edit-product");

// Obtém o ID pela URL
const params = new URLSearchParams(window.location.search);
const id = params.get("id");

// Carrega os detalhes do produto
async function loadProductDetails() {
  if (!id || !/^[1-9]\d*$/.test(id)) {
    showMessage("ID do produto inválido.", "error");
    return;
  }

  try {
    const product = await api.get(`/products/${id}`);

    // Preenche as informações
    productId.textContent = `ID: ${product.id}`;
    productName.textContent = product.name || "Sem nome";
    productDescription.textContent =
      product.description || "Nenhuma descrição cadastrada.";
    productPrice.textContent = formatCurrency(product.price);

    // Configura o link de edição
    editProduct.href = `./product-edit.html?id=${encodeURIComponent(product.id)}`;

    // Exibe o conteúdo
    productContent.hidden = false;
  } catch (error) {
    console.error("Erro ao carregar produto:", error);

    showMessage("Não foi possível encontrar o produto.", "error");
  }
}

// Formata o preço
function formatCurrency(value) {
  return Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// Exibe mensagens
function showMessage(message, type) {
  productMessage.textContent = message;
  productMessage.className = "message";

  if (type) {
    productMessage.classList.add(type);
  }

  productMessage.hidden = false;
}

// Carrega o produto ao abrir a página
document.addEventListener("DOMContentLoaded", loadProductDetails);
