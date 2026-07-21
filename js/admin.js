/* ============================================================
   Amaterasu — panel administrativo (admin.html)
   CRUD de productos sobre localStorage
   ============================================================ */

function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle("toast-error", isError);
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderProductsTable() {
  const tbody = document.getElementById("products-tbody");
  const products = Store.getProducts();
  tbody.innerHTML = "";
  products.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.emoji} ${p.nombre}</td>
      <td>${p.categoria}</td>
      <td>${formatPrice(p.precio)}</td>
      <td style="white-space:nowrap;">
        <button class="btn btn-outline btn-sm" data-edit="${p.id}">Editar</button>
        <button class="btn btn-danger btn-sm" data-delete="${p.id}">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll("[data-edit]").forEach((b) => b.addEventListener("click", () => startEdit(b.dataset.edit)));
  tbody.querySelectorAll("[data-delete]").forEach((b) => b.addEventListener("click", () => deleteProduct(b.dataset.delete)));
}

function startEdit(productId) {
  const product = Store.getProducts().find((p) => p.id === productId);
  if (!product) return;
  document.getElementById("product-id").value = product.id;
  document.getElementById("p-nombre").value = product.nombre;
  document.getElementById("p-categoria").value = product.categoria;
  document.getElementById("p-precio").value = product.precio;
  document.getElementById("p-emoji").value = product.emoji;
  document.getElementById("p-descripcion").value = product.descripcion;
  document.getElementById("form-title").textContent = "Editar producto";
  document.getElementById("submit-btn").textContent = "Guardar cambios";
  document.getElementById("cancel-edit").hidden = false;
  window.scrollTo({ top: document.getElementById("product-form").offsetTop - 100, behavior: "smooth" });
}

function resetForm() {
  document.getElementById("product-form").reset();
  document.getElementById("product-id").value = "";
  document.getElementById("form-title").textContent = "Agregar producto";
  document.getElementById("submit-btn").textContent = "Agregar producto";
  document.getElementById("cancel-edit").hidden = true;
}

function deleteProduct(productId) {
  const products = Store.getProducts().filter((p) => p.id !== productId);
  Store.saveProducts(products);
  renderProductsTable();
  showToast("Producto eliminado del catálogo.");
}

document.addEventListener("DOMContentLoaded", () => {
  const session = requireRole("admin");
  if (!session) return;

  renderProductsTable();

  document.getElementById("cancel-edit").addEventListener("click", resetForm);

  document.getElementById("product-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("product-id").value;
    const nombre = document.getElementById("p-nombre").value.trim();
    const categoria = document.getElementById("p-categoria").value.trim();
    const precio = parseFloat(document.getElementById("p-precio").value);
    const emoji = document.getElementById("p-emoji").value.trim() || "🎁";
    const descripcion = document.getElementById("p-descripcion").value.trim();

    const products = Store.getProducts();

    if (id) {
      const idx = products.findIndex((p) => p.id === id);
      if (idx !== -1) products[idx] = { ...products[idx], nombre, categoria, precio, emoji, descripcion };
      showToast("Producto actualizado.");
    } else {
      products.push({ id: Store.nextProductId(), nombre, categoria, precio, emoji, descripcion });
      showToast("Producto agregado al catálogo.");
    }

    Store.saveProducts(products);
    renderProductsTable();
    resetForm();
  });
});
