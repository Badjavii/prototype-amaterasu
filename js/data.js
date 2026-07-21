/* ============================================================
   Amaterasu — capa de datos (localStorage como "base de datos")
   Prototipo estático: no hay backend real. Todo vive en el
   navegador para que se pueda navegar, editar y ver resultados.
   ============================================================ */

const DB_KEYS = {
  products: "amaterasu_products",
  users: "amaterasu_users",
  orders: "amaterasu_orders",
  cart: "amaterasu_cart",
  session: "amaterasu_session",
};

const SEED_PRODUCTS = [
  { id: "p1", nombre: "Farol de papel washi", categoria: "Decoración", precio: 18.0, emoji: "🏮",
    descripcion: "Farol plegable hecho a mano con papel washi translúcido, ideal para iluminar espacios interiores." },
  { id: "p2", nombre: "Set de té de cerámica", categoria: "Hogar", precio: 32.0, emoji: "🍵",
    descripcion: "Tetera de cerámica esmaltada con dos tazas a juego. Pieza decorativa y funcional." },
  { id: "p3", nombre: "Kimono ligero de verano", categoria: "Moda", precio: 45.0, emoji: "👘",
    descripcion: "Kimono de algodón liviano, corte tradicional, apto para uso diario o como bata de casa." },
  { id: "p4", nombre: "Difusor de incienso de sándalo", categoria: "Bienestar", precio: 22.0, emoji: "🪔",
    descripcion: "Difusor de cerámica con varillas de incienso de sándalo incluidas." },
  { id: "p5", nombre: "Cuaderno de tapa de bambú", categoria: "Papelería", precio: 9.5, emoji: "📓",
    descripcion: "Cuaderno de 120 hojas con tapa dura de bambú natural y cierre elástico." },
  { id: "p6", nombre: "Abanico pintado a mano", categoria: "Accesorios", precio: 14.0, emoji: "🪭",
    descripcion: "Abanico plegable de tela con motivos florales pintados a mano." },
  { id: "p7", nombre: "Lámpara de sal con base de madera", categoria: "Decoración", precio: 27.0, emoji: "🪨",
    descripcion: "Lámpara ambiental con base de madera tallada, luz cálida regulable." },
  { id: "p8", nombre: "Auriculares inalámbricos edición Sakura", categoria: "Tecnología", precio: 39.0, emoji: "🎧",
    descripcion: "Auriculares Bluetooth con estuche de carga, acabado rosa sakura." },
  { id: "p9", nombre: "Set de pinceles de caligrafía", categoria: "Papelería", precio: 16.0, emoji: "🖌️",
    descripcion: "Juego de 3 pinceles de caligrafía con mango de bambú y estuche de bambú enrollable." },
  { id: "p10", nombre: "Almohada de bambú", categoria: "Hogar", precio: 24.0, emoji: "🛏️",
    descripcion: "Almohada ortopédica con funda de fibra de bambú, transpirable e hipoalergénica." },
  { id: "p11", nombre: "Bonsái artificial en maceta de cerámica", categoria: "Decoración", precio: 19.0, emoji: "🌳",
    descripcion: "Bonsái decorativo de materiales sintéticos, no requiere mantenimiento." },
  { id: "p12", nombre: "Mochila estilo streetwear coreano", categoria: "Moda", precio: 37.0, emoji: "🎒",
    descripcion: "Mochila urbana resistente al agua, con compartimento acolchado para laptop." },
];

const SEED_USERS = [
  { email: "ana@correo.com", password: "cliente123", role: "cliente", nombre: "Ana Gómez" },
  { email: "admin@amaterasu.com", password: "admin123", role: "admin", nombre: "Equipo de Tienda" },
  { email: "mariangel@amaterasu.com", password: "negocio123", role: "dueño", nombre: "Mariangel Chacón" },
  { email: "envios@amaterasu.com", password: "envios123", role: "logistica", nombre: "Encargado de Envíos" },
];

const SEED_ORDERS = [
  {
    id: "ORD-1001",
    clienteEmail: "ana@correo.com",
    items: [
      { productId: "p2", nombre: "Set de té de cerámica", precio: 32.0, cantidad: 1 },
      { productId: "p5", nombre: "Cuaderno de tapa de bambú", precio: 9.5, cantidad: 2 },
    ],
    envio: 4.0,
    metodoPago: "Tarjeta de crédito",
    total: 55.0,
    estado: "Entregado",
    fecha: "2026-07-10",
  },
];

function seedIfEmpty() {
  if (!localStorage.getItem(DB_KEYS.products)) {
    localStorage.setItem(DB_KEYS.products, JSON.stringify(SEED_PRODUCTS));
  }
  if (!localStorage.getItem(DB_KEYS.users)) {
    localStorage.setItem(DB_KEYS.users, JSON.stringify(SEED_USERS));
  }
  if (!localStorage.getItem(DB_KEYS.orders)) {
    localStorage.setItem(DB_KEYS.orders, JSON.stringify(SEED_ORDERS));
  }
  if (!localStorage.getItem(DB_KEYS.cart)) {
    localStorage.setItem(DB_KEYS.cart, JSON.stringify([]));
  }
}
seedIfEmpty();

const Store = {
  getProducts() { return JSON.parse(localStorage.getItem(DB_KEYS.products) || "[]"); },
  saveProducts(list) { localStorage.setItem(DB_KEYS.products, JSON.stringify(list)); },

  getUsers() { return JSON.parse(localStorage.getItem(DB_KEYS.users) || "[]"); },

  getOrders() { return JSON.parse(localStorage.getItem(DB_KEYS.orders) || "[]"); },
  saveOrders(list) { localStorage.setItem(DB_KEYS.orders, JSON.stringify(list)); },

  getCart() { return JSON.parse(localStorage.getItem(DB_KEYS.cart) || "[]"); },
  saveCart(list) { localStorage.setItem(DB_KEYS.cart, JSON.stringify(list)); },

  getSession() {
    const raw = sessionStorage.getItem(DB_KEYS.session);
    return raw ? JSON.parse(raw) : null;
  },
  setSession(user) { sessionStorage.setItem(DB_KEYS.session, JSON.stringify(user)); },
  clearSession() { sessionStorage.removeItem(DB_KEYS.session); },

  nextOrderId() {
    const orders = this.getOrders();
    const n = 1001 + orders.length;
    return `ORD-${n}`;
  },
  nextProductId() {
    const products = this.getProducts();
    let max = 0;
    products.forEach((p) => {
      const n = parseInt(String(p.id).replace("p", ""), 10);
      if (!isNaN(n) && n > max) max = n;
    });
    return `p${max + 1}`;
  },
};

function formatPrice(n) {
  return `$${Number(n).toFixed(2)}`;
}
