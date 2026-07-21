# Amaterasu — Prototipo

Prototipo estático (HTML, CSS y JavaScript puro, sin frameworks ni build) del proyecto Amaterasu, basado en el Brief v0.1. No tiene backend: usa `localStorage`/`sessionStorage` del navegador como base de datos de prueba, con productos, usuarios y pedidos ya cargados.

## Cómo publicarlo en GitHub Pages

1. Crea un repositorio nuevo en GitHub (puede ser público o privado con Pages habilitado).
2. Sube el **contenido de esta carpeta** a la raíz del repositorio (no la carpeta contenedora, sino `index.html`, `css/`, `js/`, etc. directamente en la raíz o en `/docs`).
3. Ve a **Settings → Pages**, elige la rama (`main`) y la carpeta (`/root` o `/docs` según donde lo hayas subido).
4. Espera unos minutos y GitHub te dará una URL tipo `https://tu-usuario.github.io/tu-repo/`.

No requiere instalar nada ni configurar variables de entorno: es HTML/CSS/JS plano.

## Cuentas de prueba

| Rol | Correo | Contraseña | A dónde entra |
|---|---|---|---|
| Cliente | ana@correo.com | cliente123 | Catálogo, carrito, "Mi cuenta" |
| Administrador de tienda | admin@amaterasu.com | admin123 | Panel administrativo (CRUD de productos) |
| Propietario del negocio | mariangel@amaterasu.com | negocio123 | Panel de negocio (métricas y ventas) |
| Encargado de logística | envios@amaterasu.com | envios123 | Panel de envíos (avanzar estado de pedidos) |

Las credenciales también se muestran directamente en la pantalla de login del prototipo.

## Qué se puede probar (mapeado a las épicas del Backlog)

- **Catálogo:** buscar y filtrar productos por categoría desde la página de inicio, sin necesidad de iniciar sesión.
- **Carrito y checkout:** agregar/quitar productos, ver subtotal + envío + total, elegir método de pago y confirmar el pedido (pide iniciar sesión como cliente si aún no lo has hecho).
- **Cuenta de cliente:** iniciar sesión como `ana@correo.com` y ver su historial de pedidos en "Mi cuenta" (ya trae un pedido de ejemplo con estado "Entregado").
- **Panel administrativo:** iniciar sesión como `admin@amaterasu.com` para agregar, editar o eliminar productos. Los cambios se reflejan de inmediato en el catálogo.
- **Panel de negocio:** iniciar sesión como `mariangel@amaterasu.com` para ver pedidos totales, ingresos, ticket promedio y un gráfico de ventas por categoría.
- **Panel de envíos:** iniciar sesión como `envios@amaterasu.com` para ver los pedidos y avanzar su estado (Pendiente → Preparando → Enviado → Entregado).
- **Postventa:** al confirmar un pedido en el carrito, aparece un mensaje simulando el envío del correo de confirmación.

## Qué NO incluye (a propósito)

Esto es un prototipo de validación, no el producto final:
- No hay servidor ni base de datos real: todo vive en el navegador (si borras el historial/datos del sitio, se reinician los datos de ejemplo).
- No hay pasarela de pago real ni envío de correos reales.
- Las funcionalidades marcadas como "Release 2" en el Backlog (cupones, reseñas, tracking con transportistas, notificaciones por WhatsApp, etc.) no están implementadas todavía.

## Estructura de archivos

```
amaterasu-prototype/
├─ index.html            → Catálogo (home)
├─ login.html            → Inicio de sesión
├─ carrito.html          → Carrito y checkout
├─ cuenta.html           → Historial de pedidos (cliente)
├─ admin.html            → CRUD de productos (administrador)
├─ panel-negocio.html    → Métricas de ventas (propietario)
├─ logistica.html        → Estado de pedidos (logística)
├─ css/style.css
└─ js/
   ├─ data.js       (datos de prueba + helpers de localStorage)
   ├─ nav.js        (barra de navegación + control de acceso por rol)
   ├─ catalog.js
   ├─ login.js
   ├─ cart.js
   ├─ account.js
   ├─ admin.js
   ├─ dashboard.js
   └─ logistics.js
```
