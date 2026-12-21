# Galmom · Portfolio

Sitio comercial de [Galmom](https://github.com/Galmom): diseño y desarrollo de
**experiencias digitales** en tres áreas — sitios web, e-commerce y
aplicaciones/software. Sitio estático (HTML + CSS + JavaScript) publicado con
GitHub Pages.

🌐 **Sitio:** https://galmom.github.io/GitHub-portfolio/

## Áreas

- **Diseño y desarrollo web** — landings y sitios para negocios.
- **E-commerce y experiencias digitales** — tiendas online con catálogo y carrito.
- **Aplicaciones y software** — herramientas de escritorio y software a medida.

## Contenido

| Ruta | Descripción |
| --- | --- |
| `index.html` | Página única: hero, servicios, trabajos y contacto |
| `css/styles.css` | Identidad visual, animaciones de entrada y diseño responsive |
| `js/main.js` | Navegación móvil, barra de progreso y animaciones al hacer scroll |
| `assets/` | Favicon, imagen OG y capturas de los trabajos |
| `solaria/`, `relojeria/`, `law-firm/`, `ecommerce-mascotas/`, `proyecto-estudio-arquitectura/` | Proyectos publicados como demos dentro del sitio |

## Trabajos

La galería se organiza en dos categorías:

### Web y experiencias digitales

Sitios, landings y tiendas online; combina trabajos publicados y proyectos
conceptuales:

- **Teamwork Logística** — landing publicada en twlogistica.com.ar.
- **Solaria · Bienes Raíces** — landing conceptual de inmobiliaria.
- **AURELE · Alta relojería** — landing conceptual de marca ficticia.
- **Olavarría · Estudio Jurídico** — landing conceptual para estudio jurídico,
  publicada como demo dentro del sitio.
- **Fernwild** — e-commerce de mascotas publicado como demo.
- **Umbral · Estudio de arquitectura** — sitio conceptual de estudio de
  arquitectura, publicado como demo dentro del sitio.

### Software y aplicaciones

Aplicaciones de desarrollo propio y de código abierto:

- **PC Monitor** — aplicación propia: teléfonos reutilizados como paneles de
  monitoreo de la PC (uso de disco, temperaturas y métricas del sistema).
  Repositorio: [Galmom/PC-Monitor](https://github.com/Galmom/PC-Monitor) ·
  [Releases](https://github.com/Galmom/PC-Monitor/releases)
- **Reloj con VU Meter** — aplicación propia: reloj de escritorio de temática
  evangélica con visualizador de audio estilo Winamp que reacciona a la salida
  de audio seleccionada. Repositorio:
  [Galmom/Evas-Time-VU](https://github.com/Galmom/Evas-Time-VU) ·
  [Releases](https://github.com/Galmom/Evas-Time-VU/releases)

El código fuente y las licencias de las aplicaciones están en los repositorios
indicados; los instaladores se distribuyen por sus Releases (el historial de
git no incluye binarios).

## Tecnología

Sitio: HTML, CSS y JavaScript vanilla, sin frameworks ni build.
Tipografías Archivo + JetBrains Mono. Animaciones de entrada al hacer scroll.

## Desarrollo local

Es un sitio estático: basta con abrir `index.html` en el navegador, o servir la carpeta:

```powershell
# con Python
python -m http.server 8080
```

## Publicación

El sitio se publica automáticamente con **GitHub Pages** desde la rama `main`
(carpeta raíz). Cada push a `main` actualiza el sitio.