// Datos de productos (arreglo de objetos)
const products = [
  {
    id: 1,
    name: "Nave Exploradora Nebula X1",
    price: 1200000,
    shortDescription: "Ideal para misiones de exploración interplanetaria.",
    description:
      "La Nebula X1 es una nave de exploración ligera, equipada con motores iónicos de bajo consumo y un sistema avanzado de navegación estelar.",
    image: "https://images.pexels.com/photos/23769/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    id: 2,
    name: "Caza Estelar Phantom V",
    price: 1850000,
    shortDescription: "Velocidad extrema y maniobrabilidad en combate.",
    description:
      "El Phantom V está diseñado para pilotos expertos que requieren precisión absoluta en maniobras de combate espacial.",
    image: "https://images.pexels.com/photos/2150/sky-earth-space-working.jpg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    id: 3,
    name: "Transporte Galáctico Aurora",
    price: 990000,
    shortDescription: "Perfecto para viajes familiares a través de la galaxia.",
    description:
      "Con capacidad para 8 pasajeros y un sistema de entretenimiento estelar, el Aurora redefine los viajes espaciales en familia.",
    image: "https://images.pexels.com/photos/572897/pexels-photo-572897.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    id: 4,
    name: "Drone Minero Titan M-4",
    price: 450000,
    shortDescription: "Extrae minerales en asteroides con total autonomía.",
    description:
      "El Titan M-4 es un drone minero de alta resistencia que automatiza la extracción de recursos en entornos extremos.",
    image: "https://images.pexels.com/photos/60132/pexels-photo-60132.jpeg?auto=compress&cs=tinysrgb&w=1200"
  }
];

// Utilidad para formatear precio CLP
function formatPriceCLP(value) {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0
  }).format(value);
}

// --- Carrito en localStorage ---
function getCart() {
  const cart = localStorage.getItem("cart");
  return cart ? JSON.parse(cart) : [];
}

function setCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Agregar producto al carrito
function addToCart(productId) {
  const cart = getCart();
  cart.push(productId);
  setCart(cart);
  updateCartCount();
}

// Vaciar carrito
function clearCart() {
  localStorage.removeItem("cart");
  updateCartCount();
  renderCartItems();
}

// Actualizar contador en navbar
function updateCartCount() {
  const cart = getCart();
  const countSpan = document.querySelector("#cart-count");
  if (countSpan) {
    countSpan.textContent = cart.length;
  }
}

// --- Render de productos en Home (index) ---
function renderProducts() {
  const listContainer = document.querySelector("#product-list");
  if (!listContainer) return;

  listContainer.innerHTML = "";

  products.forEach((product) => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-3 mb-4";

    col.innerHTML = `
      <article class="card h-100 product-card bg-dark text-light border-0">
        <img src="${product.image}" class="card-img-top" alt="${product.name}" />
        <div class="card-body d-flex flex-column">
          <h3 class="card-title h5">${product.name}</h3>
          <p class="card-text small text-secondary mb-2">${product.shortDescription}</p>
          <p class="fw-bold mb-3">${formatPriceCLP(product.price)}</p>
          <div class="mt-auto d-flex gap-2">
            <a href="product.html?id=${product.id}" class="btn btn-outline-light btn-sm">Ver más</a>
            <button class="btn btn-success btn-sm add-to-cart-btn" data-id="${product.id}">
              Agregar al carrito
            </button>
          </div>
        </div>
      </article>
    `;

    listContainer.appendChild(col);
  });

  // Eventos a los botones de agregar
  const addButtons = document.querySelectorAll(".add-to-cart-btn");
  addButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.getAttribute("data-id"));
      addToCart(id);
    });
  });
}

// --- Render de detalle de producto (product.html) ---
function getQueryParam(param) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(param);
}

function renderProductDetail() {
  const detailContainer = document.querySelector("#product-detail");
  if (!detailContainer) return;

  const productId = parseInt(getQueryParam("id")) || products[0].id;
  const product = products.find((p) => p.id === productId) || products[0];

  detailContainer.innerHTML = `
    <div class="col-12 col-lg-6">
      <img src="${product.image}" class="img-fluid rounded shadow" alt="${product.name}">
    </div>
    <div class="col-12 col-lg-6">
      <h1 class="h2 mb-3">${product.name}</h1>
      <p class="lead mb-3">${product.description}</p>
      <p class="fs-4 fw-bold mb-4">${formatPriceCLP(product.price)}</p>
      <div class="d-flex gap-2">
        <button class="btn btn-success" id="add-detail-btn" data-id="${product.id}">
          Agregar al carrito
        </button>
        <a href="cart.html" class="btn btn-outline-light">Ver carrito</a>
      </div>
      <p class="text-secondary mt-3 small">
        * Este es un producto ficticio para fines de evaluación en el módulo de e-commerce frontend.
      </p>
    </div>
  `;

  const addDetailBtn = document.querySelector("#add-detail-btn");
  if (addDetailBtn) {
    addDetailBtn.addEventListener("click", () => {
      const id = parseInt(addDetailBtn.getAttribute("data-id"));
      addToCart(id);
    });
  }
}

// --- Render del carrito (cart.html) ---
function renderCartItems() {
  const cartTableContainer = document.querySelector("#cart-items");
  const totalSpan = document.querySelector("#cart-total");
  if (!cartTableContainer || !totalSpan) return;

  const cart = getCart();

  if (cart.length === 0) {
    cartTableContainer.innerHTML = `
      <p class="text-secondary">Tu carrito está vacío. Vuelve al <a href="index.html">Inicio</a> para agregar productos.</p>
    `;
    totalSpan.textContent = formatPriceCLP(0);
    return;
  }

  // Contabilizar productos
  const counts = {};
  cart.forEach((id) => {
    counts[id] = (counts[id] || 0) + 1;
  });

  let total = 0;
  let tableHtml = `
    <table class="table table-dark table-striped table-cart">
      <thead>
        <tr>
          <th>Producto</th>
          <th class="text-center">Cantidad</th>
          <th class="text-end">Precio unitario</th>
          <th class="text-end">Subtotal</th>
        </tr>
      </thead>
      <tbody>
  `;

  Object.entries(counts).forEach(([id, quantity]) => {
    const product = products.find((p) => p.id === parseInt(id));
    if (!product) return;
    const subtotal = product.price * quantity;
    total += subtotal;

    tableHtml += `
      <tr>
        <td>${product.name}</td>
        <td class="text-center">${quantity}</td>
        <td class="text-end">${formatPriceCLP(product.price)}</td>
        <td class="text-end">${formatPriceCLP(subtotal)}</td>
      </tr>
    `;
  });

  tableHtml += `
      </tbody>
    </table>
  `;

  cartTableContainer.innerHTML = tableHtml;
  totalSpan.textContent = formatPriceCLP(total);
}

// --- Fecha footer ---
function setCurrentYear() {
  const yearSpans = document.querySelectorAll("#year");
  const currentYear = new Date().getFullYear();
  yearSpans.forEach((span) => (span.textContent = currentYear));
}

// --- Inicialización general ---
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  setCurrentYear();
  renderProducts();
  renderProductDetail();
  renderCartItems();

  const clearCartBtn = document.querySelector("#clear-cart-btn");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      if (confirm("¿Seguro que deseas vaciar el carrito?")) {
        clearCart();
      }
    });
  }
});
