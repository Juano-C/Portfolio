# Portfolio — Juan Chauvet

Portfolio estático multilingüe en español, inglés y portugués brasileño.

Sitio publicado: <https://juano-c.github.io/Portfolio/>

## Archivos

- `index.html`: español
- `index-en.html`: inglés
- `index-pt.html`: portugués brasileño
- `styles.css`: estilos compartidos
- `lightbox.js`: vista ampliada de las capturas
- `ui.js`: cierre del menú móvil y año del footer
- `images/`: capturas de los proyectos y tarjeta para redes sociales
- `certificados/`: PDFs de las certificaciones (Udemy, Google/INCIBE y EF SET)
- `favicon.svg`: icono del sitio
- `sitemap.xml` y `robots.txt`: indexación

El diseño utiliza Bootstrap 5.3.3, Bootstrap Icons y Google Fonts desde CDN, por lo que esos recursos necesitan conexión a Internet para cargarse. Las fuentes se cargan con `preconnect` desde el `<head>`.

## Previsualización local

Al ser un sitio estático, alcanza con abrir `index.html` en el navegador. Para probarlo con un servidor local:

```bash
python -m http.server 8000
```

Luego visitar <http://localhost:8000/>.

## Imágenes

Las capturas de proyectos se guardan localmente en `images/`. GameVault muestra la biblioteca sincronizada; SocialTree, la página principal; Idle Forge Universe, una partida en desarrollo; y Valorant, una sección de la página estática. `og-portfolio.png` es la imagen 1200×630 que se usa al compartir el sitio en redes sociales.

### Ampliar capturas

Las capturas de la sección de proyectos se pueden pulsar para abrir una vista ampliada. Se cierra con el botón X, haciendo clic en el fondo oscuro o pulsando Escape. La funcionalidad está implementada en `lightbox.js` y no requiere dependencias adicionales.

## Idiomas y metadatos

Cada versión declara su `canonical`, las variantes `hreflang` y metadatos Open Graph/Twitter para que los enlaces compartidos muestren una vista previa correcta. Al agregar o modificar contenido, conviene actualizar las tres páginas para evitar diferencias de traducción.
