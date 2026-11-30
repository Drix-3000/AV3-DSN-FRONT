
/* =================================
   PRODUCTS.JS
   Gerenciamento da página de produtos
================================= */

// Elementos da página
const productsList = document.getElementById("products-list");
const totalProducts = document.getElementById("total-products");
const searchInput = document.getElementById("search-id");
const searchButton = document.getElementById("search-button");
const clearSearchButton = document.getElementById("clear-search");
const productsMessage = document.getElementById("products-message");
const emptyState = document.getElementById("empty-state");

// Carrega todos os produtos
async function loadProducts() {
    try {
        showMessage("", "");

        const products = await api.get("/products");

        totalProducts.textContent = products.length;

        renderProducts(products);

    } catch (error) {
        showMessage("Erro ao carregar os produtos.", "error");
        console.error(error);
    }
}

// Exibe os produtos na tabela
function renderProducts(products) {

    productsList.innerHTML = "";

    if (!products || products.length === 0) {
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;

    products.forEach(product => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${product.id}</td>
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.description || "-")}</td>
            <td>${formatCurrency(product.price)}</td>

            <td>
                <div class="product-actions">

                    <a href="product-details.html?id=${product.id}"
                       class="action-btn"
                       title="Visualizar">
                       Ver
                    </a>

                    <a href="product-edit.html?id=${product.id}"
                       class="action-btn"
                       title="Editar">
                       Editar
                    </a>

                    <button
                        class="action-btn delete"
                        onclick="deleteProduct(${product.id})"
                        title="Excluir">
                        Excluir
                    </button>

                </div>
            </td>
        `;

        productsList.appendChild(row);
    });
}

// Pesquisa produto pelo ID
async function searchProduct() {

    const id = searchInput.value.trim();

    if (!id) {
        showMessage("Digite um ID para pesquisar.", "error");
        return;
    }

    if (!/^[1-9]\d*$/.test(id)) {
        showMessage("Digite um ID válido.", "error");
        return;
    }

    try {
        const product = await api.get(`/products/${id}`);

        totalProducts.textContent = "1";
        renderProducts([product]);

        showMessage("Produto encontrado!", "success");

    } catch (error) {
        totalProducts.textContent = "0";
        renderProducts([]);
        showMessage("Produto não encontrado.", "error");
    }
}

// Limpa a pesquisa
function clearSearch() {
    searchInput.value = "";
    loadProducts();
}

// Exclui um produto
async function deleteProduct(id) {

    const confirmed = confirm(
        `Tem certeza que deseja excluir o produto ${id}?`
    );

    if (!confirmed) return;

    try {
        await api.remove(`/products/${id}`);

        showMessage("Produto excluído com sucesso!", "success");

        loadProducts();

    } catch (error) {
        showMessage("Erro ao excluir o produto.", "error");
        console.error(error);
    }
}

// Exibe mensagens na página
function showMessage(message, type) {

    productsMessage.textContent = message;
    productsMessage.className = "message";

    if (type) {
        productsMessage.classList.add(type);
    }

    productsMessage.hidden = !message;
}

// Evita inserir HTML vindo dos dados do produto
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Eventos dos botões
searchButton.addEventListener("click", searchProduct);
clearSearchButton.addEventListener("click", clearSearch);

searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        searchProduct();
    }
});

// Carrega os produtos quando a página abre
document.addEventListener("DOMContentLoaded", loadProducts);
