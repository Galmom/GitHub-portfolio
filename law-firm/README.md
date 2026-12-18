# Olavarría · Estudio Jurídico — sitio conceptual

Landing institucional para un estudio jurídico **ficticio**, creada con fines de portfolio. Concepto: *Modern Legal / Contemporary Law Firm* — autoridad y confianza sin ostentación.

## Identidad

- **Paleta:** papel `#F2F1EC` · tinta `#131A16` · verde `#23473A` · latón `#A3814A`
- **Tipografías:** Newsreader (display, serif editorial) + Archivo (texto)
- **Sin imágenes stock:** todo tipográfico, sin fotos de martillos ni columnas griegas

## Técnica

- HTML/CSS/JS vanilla, sin frameworks ni backend
- Acordeón de áreas de práctica con `<details>/<summary>` nativo (accesible por defecto)
- Reveal on scroll con IntersectionObserver y fallback para `prefers-reduced-motion`
- SEO: meta tags, canonical, Open Graph, JSON-LD `LegalService`, `robots.txt` y `sitemap.xml`
- Sin recursos raster pesados → Core Web Vitals por debajo de los umbrales

## Estructura

```
law-firm/
├── index.html
├── robots.txt
├── sitemap.xml
├── assets/favicon.svg
├── css/styles.css
└── js/main.js
```