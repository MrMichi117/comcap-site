# Sitio web de COMCAP

Primera versión informativa, adaptable y preparada para desplegarse en un hosting estático o servidor Node.js.

## Iniciar en local

Requiere Node.js 20 o superior. No necesita instalar paquetes.

```bash
npm start
```

Abre http://127.0.0.1:4174/. El servidor local usa módulos nativos de Node y admite peticiones de video MP4 por rangos.

## Estructura

- `index.html`: contenido semántico y metadatos SEO.
- `css/styles.css`: identidad visual, estilos y adaptabilidad.
- `js/main.js`: presentación de contenido, navegación y video.
- `js/site-data.js`: textos, productos, servicios, proyectos y fuentes editables.
- `assets/images/`: logo y fotografías provisionales creadas para el rediseño; se reemplazarán por las fotos definitivas que compartirás.
- `COMCAP.mp4`: video original en la portada y en la sección audiovisual.
- `server.js`: servidor liviano para desarrollo y pruebas manuales.
- `robots.txt` y `sitemap.xml`: base para indexación.

## Revisión editorial

La descripción institucional y los servicios parten del sitio de COMCAP y del portafolio público de la Universidad de la Amazonia. Los antecedentes se contrastaron con fuentes de WWF Colombia, Red Adelco y el Fondo Europeo para la Paz. Se presentan como referencias regionales o históricas, no como proyectos activos hoy.

Los teléfonos y el correo usan la página de contacto publicada actualmente por COMCAP. El portafolio histórico contiene números y una dirección que difieren; no se replican como actuales. No hay precios verificables vigentes, así que no se inventó una lista. El enlace social confirmado es Facebook; Instagram queda fuera hasta encontrar una cuenta oficial.

## Antes de publicar

1. Sustituir `https://example.com` en `index.html`, `robots.txt` y `sitemap.xml` por el dominio real y configurar HTTPS.
2. Confirmar productos disponibles, precios, domicilio, redes sociales y permiso de uso del video.
3. Desplegar conservando las rutas. Si el hosting es estático, revisar que responda con `206 Partial Content` cuando el reproductor lo requiera.
4. Publicar el sitemap y comprobar el canonical, Open Graph y datos estructurados en el dominio final.

## SEO implementado

HTML semántico en español colombiano; título y descripción; robots, sitemap y canonical pendiente de dominio; metadatos Open Graph y Twitter; imagen social; preload de la imagen principal; carga diferida de imágenes secundarias; datos estructurados Schema.org para Organization; enlaces descriptivos, accesibilidad, navegación móvil y reducción de movimiento.

## Backend y datos

No se requiere base de datos para publicar esta página informativa: su contenido institucional es fijo. Incluyo un servidor de desarrollo en Node, sin paquetes externos, para visualizar el sitio localmente y servir el video. Si más adelante desean un panel para editar contenido, recibir solicitudes o gestionar pedidos, diseñamos el backend y el almacenamiento adecuados para ese flujo.

Bootstrap 5.3.8, AOS 2.3.4 y DM Sans/Manrope se cargan por CDN. JavaScript de interacción propio; sin framework, paquetes de servidor ni base de datos.
