const totalProducts = document.getElementById("dashboard-total-products");
const stockValue = document.getElementById("dashboard-stock-value");
const latestProduct = document.getElementById("dashboard-latest-product");
const recentProductsList = document.getElementById("dashboard-recent-products");

async function loadDashboard() {
  try {
    const products = await api.get("/products");

    updateIndicators(products);
    renderRecentProducts(products);
  } catch (error) {
    console.error("Erro ao carregar dashboard:", error);
  }
}

function updateIndicators(products) {
  // Total de produtos
  totalProducts.textContent = products.length;

  // Valor total dos produtos
  const total = products.reduce((sum, product) => {
    return sum + Number(product.price || 0);
  }, 0);

  stockValue.textContent = formatCurrency(total);

  // Produto mais recente
  if (products.length > 0) {
    const newestProduct = [...products].sort((a, b) => {
      return Number(b.id) - Number(a.id);
    })[0];

    latestProduct.textContent = newestProduct.name;
  } else {
    latestProduct.textContent = "Nenhum produto";
  }
}

function renderRecentProducts(products) {
  recentProductsList.innerHTML = "";

  if (products.length === 0) {
    recentProductsList.innerHTML = `
            <tr>
                <td colspan="4">Nenhum produto cadastrado.</td>
            </tr>
        `;
    return;
  }

  // Selecionar os 5 produtos mais recentes
  const recentProducts = [...products]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 5);

  recentProducts.forEach((product) => {
    const row = document.createElement("tr");

    row.innerHTML = `
            <td>${product.id}</td>
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.description || "-")}</td>
            <td>${formatCurrency(product.price)}</td>
        `;

    recentProductsList.appendChild(row);
  });
}

function formatCurrency(value) {
  return Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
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

document.addEventListener("DOMContentLoaded", loadDashboard);
