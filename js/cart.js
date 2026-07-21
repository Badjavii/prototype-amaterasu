/* ============================================================
   Amaterasu — carrito y checkout (carrito.html)
   ============================================================ */

const SHIPPING_FLAT = 4.0;
const FREE_SHIPPING_THRESHOLD = 60.0;

function showToast(message, isError = false) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.toggle("toast-error", isError);
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function getCartWithDetails() {
  const products = Store.getProducts();
  const cart = Store.getCart();
  return cart
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter(Boolean);
}

function updateQty(productId, delta) {
  const cart = Store.getCart();
  const item = cart.find((i) => i.productId === productId);
  if (!item) return;
  item.cantidad += delta;
  const filtered = item.cantidad <= 0 ? cart.filter((i) => i.productId !== productId) : cart;
  Store.saveCart(filtered);
  renderCart();
  renderNav();
}

function removeItem(productId) {
  const cart = Store.getCart().filter((i) => i.productId !== productId);
  Store.saveCart(cart);
  renderCart();
  renderNav();
}

function computeTotals(details) {
  const subtotal = details.reduce((sum, i) => sum + i.product.precio * i.cantidad, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FLAT;
  const total = subtotal + shipping;
  return { subtotal, shipping, total };
}

function renderCart() {
  const details = getCartWithDetails();
  const itemsWrap = document.getElementById("cart-items");
  const emptyEl = document.getElementById("cart-empty");
  const checkoutPanel = document.getElementById("checkout-panel");

  itemsWrap.innerHTML = "";
  emptyEl.hidden = details.length !== 0;
  checkoutPanel.style.opacity = details.length === 0 ? 0.5 : 1;
  checkoutPanel.querySelectorAll("input, select, button").forEach((el) => (el.disabled = details.length === 0));

  details.forEach(({ product, cantidad }) => {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <div class="emoji">${product.emoji}</div>
      <div class="info">
        <strong>${product.nombre}</strong><br>
        <span style="font-size:0.85rem;color:var(--text-dark-muted);">${formatPrice(product.precio)} c/u</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" data-decrease="${product.id}" aria-label="Quitar una unidad">−</button>
        <span>${cantidad}</span>
        <button class="qty-btn" data-increase="${product.id}" aria-label="Agregar una unidad">+</button>
      </div>
      <strong class="cart-price">${formatPrice(product.precio * cantidad)}</strong>
      <button class="btn btn-danger btn-sm" data-remove="${product.id}">Quitar</button>
    `;
    itemsWrap.appendChild(row);
  });

  itemsWrap.querySelectorAll("[data-increase]").forEach((b) => b.addEventListener("click", () => updateQty(b.dataset.increase, 1)));
  itemsWrap.querySelectorAll("[data-decrease]").forEach((b) => b.addEventListener("click", () => updateQty(b.dataset.decrease, -1)));
  itemsWrap.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => removeItem(b.dataset.remove)));

  const { subtotal, shipping, total } = computeTotals(details);
  document.getElementById("summary-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("summary-shipping").textContent = shipping === 0 ? "Gratis" : formatPrice(shipping);
  document.getElementById("summary-total").textContent = formatPrice(total);
}

function confirmOrder() {
  const session = Store.getSession();
  const errorEl = document.getElementById("checkout-error");
  const address = document.getElementById("shipping-address").value.trim();

  if (!session || session.role !== "cliente") {
    window.location.href = "login.html?redirect=carrito.html";
    return;
  }

  const details = getCartWithDetails();
  if (details.length === 0) return;

  if (!address) {
    errorEl.textContent = "Ingresa una dirección de envío para continuar.";
    errorEl.hidden = false;
    return;
  }
  errorEl.hidden = true;

  const { subtotal, shipping, total } = computeTotals(details);
  const paymentMethod = document.getElementById("payment-method").value;

  const order = {
    id: Store.nextOrderId(),
    clienteEmail: session.email,
    items: details.map((d) => ({
      productId: d.product.id,
      nombre: d.product.nombre,
      precio: d.product.precio,
      cantidad: d.cantidad,
    })),
    envio: shipping,
    metodoPago: paymentMethod,
    direccion: address,
    total,
    estado: "Pendiente",
    fecha: new Date().toISOString().slice(0, 10),
  };

  const orders = Store.getOrders();
  orders.push(order);
  Store.saveOrders(orders);
  Store.saveCart([]);

  showToast(`Pedido ${order.id} confirmado. Enviamos un correo de confirmación a ${session.email}.`);
  setTimeout(() => { window.location.href = "cuenta.html"; }, 1500);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  document.getElementById("confirm-order").addEventListener("click", confirmOrder);
});
