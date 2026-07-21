/* ============================================================
   Amaterasu — mi cuenta / historial de pedidos (cuenta.html)
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const session = requireRole("cliente");
  if (!session) return;

  document.getElementById("account-title").textContent = `Hola, ${session.nombre.split(" ")[0]}`;

  const orders = Store.getOrders()
    .filter((o) => o.clienteEmail === session.email)
    .sort((a, b) => (a.fecha < b.fecha ? 1 : -1));

  const wrap = document.getElementById("orders-wrap");
  const emptyEl = document.getElementById("orders-empty");
  emptyEl.hidden = orders.length !== 0;

  orders.forEach((order) => {
    const itemsList = order.items.map((i) => `${i.cantidad}× ${i.nombre}`).join(", ");
    const card = document.createElement("div");
    card.style.cssText = "padding:16px 0;border-bottom:1px solid #e5dabf;";
    card.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <strong>${order.id}</strong>
        <span class="status-pill status-${order.estado}">${order.estado}</span>
      </div>
      <p style="margin:8px 0 4px;font-size:0.88rem;color:var(--text-dark-muted);">${itemsList}</p>
      <p style="margin:0;font-size:0.85rem;color:var(--text-dark-muted);">Pedido el ${order.fecha} · ${order.metodoPago} · Total: <strong>${formatPrice(order.total)}</strong></p>
    `;
    wrap.appendChild(card);
  });
});
