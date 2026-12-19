# Fernwild — Contemporary Pet Lifestyle (frontend ficticio)

Tienda online de estilo de vida para mascotas, creada como **pieza de portfolio**. Todo el
comercio es simulado en el navegador: no hay backend, ni pagos reales, ni correos.

## Ejecutar

Abrir `index.html` con cualquier servidor estático (los módulos JS no funcionan con
`file://`):

```
python -m http.server 8000
# o
npx serve .
```

URL publicada: <https://galmom.github.io/GitHub-portfolio/ecommerce-mascotas/>

## Estructura

```
index.html            Home editorial
catalogo.html         Catálogo con búsqueda, filtros, orden y paginación
producto.html         Ficha de producto con variantes (?id=p01)
carrito.html          Carrito persistido en localStorage
checkout.html          Checkout en 4 pasos con validaciones
cuenta.html           Auth simulada, direcciones y pedidos
contacto.html         Contacto simulado
css/styles.css        Hoja de estilos única (3 colores de marca)
js/ui.js              Chrome común: header, footer, toasts, badge del carrito
js/data/products.js   26 productos, 6 categorías, variantes
js/services/*.js      Capa de servicios "mock" (sustituible por API real)
js/pages/*.js         Lógica por página
assets/img/           29 fotografías (créditos en assets/creditos-fotos.md)
```

## Capa de servicios mock (cómo sustituirla por una API real)

Toda la lógica de datos vive en `js/services/` y se exporta como funciones async.
Las páginas solo las consuman; para conectar un backend basta reescribir el cuerpo de
cada función con `fetch()` manteniendo la misma firma:

| Módulo | Funciones | Sustitución real típica |
|---|---|---|
| `products.js` | `listCategories()`, `listProducts({q,category,sort,min,max})`, `getProductById(id)`, `getRelated(id,n)`, `priceFor(product,variantId)` | `GET /categories`, `GET /products?...`, `GET /products/:id` |
| `cart.js` | `getLines()`, `add()`, `setQty()`, `remove()`, `clear()`, `count()`, `subtotal()` + evento `fw:cart-changed` | Ya persiste en `localStorage` (`fw:cart`); opcional: sincronizar con `/cart` |
| `users.js` | `register()`, `login()`, `recover()`, `logout()`, `session()`, `update()`, `addAddress()`, `removeAddress()` | `POST /auth/register`, `POST /auth/login`, JWT/cookie de sesión |
| `shipping.js` | `listMethods()`, `costFor(methodId,subtotal)` | `GET /shipping-methods` (envío gratis ≥ 60 € en estándar) |
| `payments.js` | `cardErrors()` (validación Luhn-ish local), `charge({number})` (simula 1,4 s) | Pasarela real (Stripe etc.) — nunca validar en el cliente en producción |
| `orders.js` | `create({userId,items,subtotal,shippingCost,total,method})`, `listFor(userId)` | `POST /orders`, `GET /orders` |

Datos demo: usuario `demo@fernwild.test` / `fernwild24`; tarjeta de prueba: cualquier
número de 16 dígitos (p. ej. `4242 4242 4242 4242`), caducidad futura y CVC de 3–4 dígitos.

## Decisiones

- HTML/CSS/JS sin dependencias y sin build; rutas relativas para GitHub Pages.
- Paleta exacta de 3 colores: bosque `#24483D`, crema `#F4F0E6`, terracota `#D17B5B`
  (mostrada con sus HEX en el footer).
- Tipografías Fraunces (display) + Inter (texto) vía Google Fonts.
- Accesibilidad: skip-link, `aria-live` en toasts y badge del carrito, labels y errores
  asociados a cada campo, foco visible.
- Animaciones siempre activas (sin `prefers-reduced-motion`), por regla del workspace.