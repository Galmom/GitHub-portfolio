# Solaria · Bienes Raíces

Landing page conceptual de una inmobiliaria, creada como proyecto propio de
portfolio. Inmobiliaria ficticia: datos, precios y fotografías son
demostrativos.

## Stack

HTML + CSS + JavaScript vanilla, sin frameworks ni backend.

## Estructura

```
index.html          Página única con todas las secciones
css/styles.css      Estilos (dirección editorial: hueso/tinta/bronce)
js/propiedades.js   Datos de las 12 propiedades (ficticias)
js/main.js          Render, filtros, buscador del hero, menú y formulario
assets/img/         Fotografías locales (Unsplash, ver creditos-fotos.md)
assets/capturas/    Capturas del diseño terminado (escritorio/móvil)
```

## Ejecución local

Cualquier servidor estático sirve. Por ejemplo:

```
python -m http.server 8471
```

y abrir http://localhost:8471.

## Funcionalidad

- Buscador del hero que aplica filtros y lleva al catálogo.
- Filtros reales del catálogo por operación, tipo y ubicación.
- Formulario de contacto de demostración (no envía datos).
- Enlace de WhatsApp con número de demostración (editable en index.html).
- Navegación responsive con menú móvil.

## Estado

Proyecto conceptual no publicado. Ver `assets/capturas/` para las capturas
destinadas a la tarjeta del portfolio.