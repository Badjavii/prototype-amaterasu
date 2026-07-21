/* ============================================================
   Amaterasu — catálogo (index.html)
   ============================================================ */

let activeCategory = "Todas";
let searchTerm = "";

function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle("toast-error", isError);
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderChips() {
  const products = Store.getProducts();
  const categories = ["Todas", ...new Set(products.map((p) => p.categoria))];
  const wrap = document.getElementById("category-chips");
  wrap.innerHTML = "";
  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.textContent = cat;
    btn.setAttribute("aria-pressed", String(cat === activeCategory));
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderChips();
      renderGrid();
    });
    wrap.appendChild(btn);
  });
}

function addToCart(productId) {
  const cart = Store.getCart();
  const existing = cart.find((i) => i.productId === productId);
  if (existing) {
    existing.cantidad += 1;
  } else {
    cart.push({ productId, cantidad: 1 });
  }
  Store.saveCart(cart);
  renderNav();
  const product = Store.getProducts().find((p) => p.id === productId);
  showToast(`Agregaste "${product.nombre}" al carrito.`);
}

function renderGrid() {
  const products = Store.getProducts();
  const grid = document.getElementById("product-grid");
  const emptyState = document.getElementById("empty-state");

  const filtered = products.filter((p) => {
    const matchesCategory = activeCategory === "Todas" || p.categoria === activeCategory;
    const matchesSearch = p.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = "";
  emptyState.hidden = filtered.length !== 0;

  filtered.forEach((p) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-media">${p.emoji}</div>
      <div class="card-body">
        <span class="badge">${p.categoria}</span>
        <h3>${p.nombre}</h3>
        <p class="desc">${p.descripcion}</p>
        <div class="card-footer">
          <span class="price">${formatPrice(p.precio)}</span>
          <button class="btn btn-primary btn-sm" data-add="${p.id}">Agregar</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll("[data-add]").forEach((btn) => {
    btn.addEventListener("click", () => addToCart(btn.dataset.add));
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderChips();
  renderGrid();
  document.getElementById("search-input").addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderGrid();
  });
});
