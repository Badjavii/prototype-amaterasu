/* ============================================================
   Amaterasu — panel de envíos (logistica.html)
   ============================================================ */

const STATUS_FLOW = ["Pendiente", "Preparando", "Enviado", "Entregado"];

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

function nextStatus(current) {
  const idx = STATUS_FLOW.indexOf(current);
  return idx >= 0 && idx < STATUS_FLOW.length - 1 ? STATUS_FLOW[idx + 1] : null;
}

function renderOrders() {
  const orders = Store.getOrders().sort((a, b) => (a.fecha < b.fecha ? 1 : -1));
  const tbody = document.getElementById("orders-tbody");
  const emptyEl = document.getElementById("orders-empty");
  emptyEl.hidden = orders.length !== 0;

  tbody.innerHTML = orders
    .map((o) => {
      const next = nextStatus(o.estado);
      return `
        <tr>
          <td><strong>${o.id}</strong></td>
          <td>${o.clienteEmail}</td>
          <td>${o.direccion || "—"}</td>
          <td><span class="status-pill status-${o.estado}">${o.estado}</span></td>
          <td>${next ? `<button class="btn btn-outline btn-sm" data-advance="${o.id}">Marcar como “${next}”</button>` : "—"}</td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("[data-advance]").forEach((btn) => {
    btn.addEventListener("click", () => advanceOrder(btn.dataset.advance));
  });
}

function advanceOrder(orderId) {
  const orders = Store.getOrders();
  const order = orders.find((o) => o.id === orderId);
  if (!order) return;
  const next = nextStatus(order.estado);
  if (!next) return;
  order.estado = next;
  Store.saveOrders(orders);
  renderOrders();
  showToast(`Pedido ${orderId} actualizado a "${next}".`);
}

document.addEventListener("DOMContentLoaded", () => {
  const session = requireRole("logistica");
  if (!session) return;
  renderOrders();
});
