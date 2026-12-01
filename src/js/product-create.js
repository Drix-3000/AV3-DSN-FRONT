const productForm = document.getElementById("product-form");

const productName = document.getElementById("product-name");
const productDescription = document.getElementById("product-description");
const productPrice = document.getElementById("product-price");

const productMessage = document.getElementById("product-message");

// Exibe mensagens de sucesso ou erro
function showMessage(message, type) {
  productMessage.textContent = message;
  productMessage.className = "message";

  if (type) {
    productMessage.classList.add(type);
  }

  productMessage.hidden = !message;
}

// Cadastra um novo produto
async function createProduct(event) {
  event.preventDefault();

  const name = productName.value.trim();
  const description = productDescription.value.trim();
  const price = Number(productPrice.value);

  // Validação dos campos
  if (!name) {
    showMessage("Informe o nome do produto.", "error");
    productName.focus();
    return;
  }

  if (productPrice.value === "" || !Number.isFinite(price) || price < 0) {
    showMessage("Informe um preço válido.", "error");
    productPrice.focus();
    return;
  }

  const productData = {
    name,
    description,
    price,
  };

  try {
    const response = await api.post("/products", productData);

    console.log("Produto cadastrado:", response);

    showMessage("Produto cadastrado com sucesso!", "success");

    productForm.reset();

    // Retorna para a lista de produtos após o cadastro
    setTimeout(() => {
      window.location.href = "./products.html";
    }, 1500);
  } catch (error) {
    console.error("Erro ao cadastrar produto:", error);

    showMessage(
      error.message || "Não foi possível cadastrar o produto.",
      "error",
    );
  }
}

// Evento de envio do formulário
productForm.addEventListener("submit", createProduct);