# GitHub-portfolio

Sitio comercial de [Galmom](https://github.com/Galmom): diseño y desarrollo de páginas web,
landings y piezas de diseño gráfico para negocios y emprendedores.
Sitio estático (HTML + CSS + JavaScript) publicado con GitHub Pages.

🌐 **Sitio:** https://galmom.github.io/GitHub-portfolio/

## Contenido

| Ruta | Descripción |
| --- | --- |
| `index.html` | Página única: hero, servicios, trabajos y contacto |
| `css/styles.css` | Estilos: identidad visual, animaciones de entrada y diseño responsive |
| `js/main.js` | Navegación móvil, barra de progreso y animaciones al hacer scroll (respetan `prefers-reduced-motion`) |
| `assets/` | Favicon e ilustraciones SVG |

## Sección Trabajos

La galería de proyectos entregados se completa con trabajos reales
(capturas, descripciones y enlaces). Los proyectos se irán sumando a `index.html`.

## Desarrollo local

Es un sitio estático: basta con abrir `index.html` en el navegador, o servir la carpeta:

```powershell
# con Python
python -m http.server 8080
```

## Publicación

El sitio se publica automáticamente con **GitHub Pages** desde la rama `main` (carpeta raíz).
Cada push a `main` actualiza el sitio.