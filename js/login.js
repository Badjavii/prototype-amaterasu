/* ============================================================
   Amaterasu — inicio de sesión (login.html)
   ============================================================ */

const ROLE_HOME = {
  cliente: "cuenta.html",
  admin: "admin.html",
  "dueño": "panel-negocio.html",
  logistica: "logistica.html",
};

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  const errorEl = document.getElementById("login-error");

  const existingSession = Store.getSession();
  if (existingSession) {
    window.location.href = ROLE_HOME[existingSession.role] || "index.html";
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const user = Store.getUsers().find(
      (u) => u.email.toLowerCase() === email && u.password === password
    );

    if (!user) {
      errorEl.textContent = "Correo o contraseña incorrectos. Revisa las cuentas de prueba de abajo.";
      errorEl.hidden = false;
      return;
    }

    errorEl.hidden = true;
    Store.setSession(user);

    const params = new URLSearchParams(window.location.search);
    const redirect = params.get("redirect");
    window.location.href = redirect || ROLE_HOME[user.role] || "index.html";
  });
});
