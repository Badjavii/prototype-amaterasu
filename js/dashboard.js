/* ============================================================
   Amaterasu — panel de negocio (panel-negocio.html)
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const session = requireRole("dueño");
  if (!session) return;

  const orders = Store.getOrders();
  const products = Store.getProducts();

  const totalPedidos = orders.length;
  const ingresos = orders.reduce((sum, o) => sum + o.total, 0);
  const pendientes = orders.filter((o) => o.estado === "Pendiente" || o.estado === "Preparando").length;
  const ticketPromedio = totalPedidos ? ingresos / totalPedidos : 0;

  const statGrid = document.getElementById("stat-grid");
  const stats = [
    { label: "Pedidos totales", value: totalPedidos },
    { label: "Ingresos totales", value: formatPrice(ingresos) },
    { label: "Pedidos en curso", value: pendientes },
    { label: "Ticket promedio", value: formatPrice(ticketPromedio) },
  ];
  statGrid.innerHTML = stats
    .map((s) => `<div class="stat-card"><div class="stat-label">${s.label}</div><div class="stat-value">${s.value}</div></div>`)
    .join("");

  // Ventas por categoría
  const salesByCategory = {};
  orders.forEach((order) => {
    order.items.forEach((item) => {
      const product = products.find((p) => p.id === item.productId);
      const categoria = product ? product.categoria : "Otros";
      salesByCategory[categoria] = (salesByCategory[categoria] || 0) + item.precio * item.cantidad;
    });
  });

  const chartWrap = document.getElementById("bar-chart");
  const entries = Object.entries(salesByCategory);
  if (entries.length === 0) {
    chartWrap.innerHTML = `<p class="empty-state">Aún no hay ventas registradas para graficar.</p>`;
  } else {
    const max = Math.max(...entries.map(([, v]) => v));
    chartWrap.innerHTML = entries
      .map(([cat, value]) => {
        const heightPct = Math.max(6, Math.round((value / max) * 100));
        return `
          <div class="bar-col">
            <span class="bar-value">${formatPrice(value)}</span>
            <div class="bar" style="height:${heightPct}%;"></div>
            <span class="bar-label">${cat}</span>
          </div>
        `;
      })
      .join("");
  }

  // Pedidos recientes
  const recentWrap = document.getElementById("recent-orders");
  const emptyEl = document.getElementById("orders-empty");
  const sorted = [...orders].sort((a, b) => (a.fecha < b.fecha ? 1 : -1)).slice(0, 6);
  emptyEl.hidden = sorted.length !== 0;

  recentWrap.innerHTML = sorted
    .map(
      (o) => `
      <div style="padding:12px 0;border-bottom:1px solid #e5dabf;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
        <div>
          <strong>${o.id}</strong><br>
          <span style="font-size:0.82rem;color:var(--text-dark-muted);">${o.clienteEmail} · ${o.fecha}</span>
        </div>
        <div style="text-align:right;">
          <span class="status-pill status-${o.estado}">${o.estado}</span><br>
          <strong>${formatPrice(o.total)}</strong>
        </div>
      </div>
    `
    )
    .join("");
});
