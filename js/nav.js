/* ============================================================
   Amaterasu — comportamiento de la barra de navegación
   Se ejecuta en todas las páginas (requiere data.js cargado antes)
   ============================================================ */

function renderNav() {
  const cartCountEl = document.querySelector("[data-cart-count]");
  if (cartCountEl) {
    const cart = Store.getCart();
    const total = cart.reduce((sum, i) => sum + i.cantidad, 0);
    cartCountEl.textContent = total;
    cartCountEl.hidden = total === 0;
  }

  const session = Store.getSession();
  const authSlot = document.querySelector("[data-auth-slot]");
  if (!authSlot) return;

  authSlot.innerHTML = "";

  if (!session) {
    authSlot.innerHTML = `<a class="nav-link nav-link--accent" href="login.html">Iniciar sesión</a>`;
    return;
  }

  const roleLabels = {
    cliente: { href: "cuenta.html", label: "Mi cuenta" },
    admin: { href: "admin.html", label: "Panel admin" },
    "dueño": { href: "panel-negocio.html", label: "Panel de negocio" },
    logistica: { href: "logistica.html", label: "Panel de envíos" },
  };

  const roleInfo = roleLabels[session.role];
  if (roleInfo) {
    const a = document.createElement("a");
    a.className = "nav-link";
    a.href = roleInfo.href;
    a.textContent = roleInfo.label;
    authSlot.appendChild(a);
  }

  const nameSpan = document.createElement("span");
  nameSpan.className = "nav-user";
  nameSpan.textContent = session.nombre;
  authSlot.appendChild(nameSpan);

  const logoutBtn = document.createElement("button");
  logoutBtn.className = "nav-link nav-link--ghost";
  logoutBtn.type = "button";
  logoutBtn.textContent = "Cerrar sesión";
  logoutBtn.addEventListener("click", () => {
    Store.clearSession();
    window.location.href = "index.html";
  });
  authSlot.appendChild(logoutBtn);
}

// Redirige si la página requiere un rol de sesión específico
function requireRole(role) {
  const session = Store.getSession();
  if (!session || session.role !== role) {
    window.location.href = `login.html?redirect=${encodeURIComponent(window.location.pathname.split("/").pop())}`;
    return null;
  }
  return session;
}

document.addEventListener("DOMContentLoaded", renderNav);
