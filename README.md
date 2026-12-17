# GitHub-portfolio

Portfolio personal de programación y desarrollo web de [Galmom](https://github.com/Galmom).
Sitio estático (HTML + CSS + JavaScript) publicado con GitHub Pages.

🌐 **Sitio:** https://galmom.github.io/GitHub-portfolio/

## Contenido

| Ruta | Descripción |
| --- | --- |
| `index.html` | Página única del portfolio (perfil, tecnologías, proyectos, contacto) |
| `css/styles.css` | Estilos: identidad visual, jerarquía tipográfica y diseño responsive |
| `js/main.js` | Navegación móvil y animaciones de entrada (respetan `prefers-reduced-motion`) |
| `assets/` | Favicon e ilustraciones SVG |

## Proyectos destacados

- **[NOA](https://github.com/Galmom/NOA)** — Asistente robótico con ESP32-S3: pantalla ST7789, cámara, servidor MCP en Python con Telegram.
- **[CADP2021](https://github.com/Galmom/CADP2021)** — Prácticas universitarias de algoritmos y estructuras de datos en Pascal.

## Desarrollo local

Es un sitio estático: basta con abrir `index.html` en el navegador, o servir la carpeta:

```powershell
# con Python
python -m http.server 8080
```

## Publicación

El sitio se publica automáticamente con **GitHub Pages** desde la rama `main` (carpite raíz).
Cada push a `main` actualiza el sitio.