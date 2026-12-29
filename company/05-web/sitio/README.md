# Sitio web nniklab

Sitio de una sola página, construido a partir de la propuesta de diseño v1 en Claude Design.
HTML, CSS y JavaScript sin dependencias ni paso de compilación: se puede abrir directo en el navegador o subir tal cual a cualquier hosting estático.

## Versión

**v1.16.1** (2026-12-29): Imagen nueva al compartir el enlace (WhatsApp, LinkedIn), con la portada en 3D. Archivo `og-portada.jpg`, con otro nombre para que las redes no muestren la anterior. **v1.16** (2026-12-29): Portada nueva: "Datos, automatización e IA para tu empresa" sobre una red de sistemas en 3D que se dibuja en vivo. Lo que llega (Hojas, WhatsApp, Correo) entra al núcleo "ni" y sale resuelto (tablero al día, pedido registrado, respuesta lista), y en el título se ilumina el servicio que está trabajando. En computador se ven las tres historias y la escena responde al mouse; en celular, una a la vez, con un solo resultado y sin "Empieza por lo que necesitas.". Reemplaza a los videos de la portada (unos 3 MB por visita), que quedan guardados en `assets/video/` sin usarse. **v1.15.1** (2026-12-29): "Qué puedes lograr": en computador y tablet, la tarjeta animada mide lo mismo que las demás. **v1.15** (2026-12-28): "Qué puedes lograr": el recuadro "Un pedido, de principio a fin" pasa a ser la última tarjeta de la fila, con una animación en 2D y sin sonido, en el estilo de mapa del video del pedido por WhatsApp (mensaje → la IA lo interpreta → se registra → el dashboard se actualiza). En computador y tablet la fila se desliza con flechas dentro del ancho del menú (4, 3 o 2 tarjetas a la vista) y la sección es más baja; en celular es la quinta tarjeta y el carrusel deja de avanzar solo al llegar a ella. **v1.14.1** (2026-12-28): Celular y tablet: el recuadro de "Tecnologías" pierde el contorno y su fondo se difumina en el de la página, como en computador; en celular los logos pasan de borde a borde de la pantalla y se desvanecen a ambos lados. **v1.14** (2026-12-28): "Qué puedes lograr": cuatro tarjetas en fila en computador; cada una muestra el problema sobre su foto y el botón "¿Cómo lo arreglamos?" la transforma en la solución, en modo claro (una abierta a la vez; "Ver el problema" o Esc para volver). En celular, el mismo efecto dentro del carrusel, que deja de avanzar solo al abrir una tarjeta. Todos los botones comparten el efecto de "Ver servicios": un relleno los recorre al tocarlos o al pasar el mouse. Celular y tablet en modo oscuro completo, con el fondo de la portada (#121416) y sin líneas entre secciones; `claro-movil.css` pasa a llamarse `movil.css`. **v1.13.1** (2026-12-28): Computador: el recuadro de "Tecnologías" pierde el contorno y su fondo se difumina en el de la página; los logos también se desvanecen a la derecha y el texto queda alineado con el título. "Cómo trabajamos" sin la línea que se llenaba entre los pasos; los cuadritos quedan fijos en verde. Texto de la barra: "Nos adaptamos a lo que ya usa tu empresa." **v1.13** (2026-12-28): "Tecnologías" pasa de seis tarjetas a una barra en movimiento con 15 logos originales (se pausa al pasar el mouse o tocarla; quieta con movimiento reducido). "Conoce a nuestro equipo" va antes de "Tecnologías", en secciones y menú. El cierre queda sin animaciones. Computador (desde 861 px): todas las secciones con el fondo de la portada (#111418), "Cómo trabajamos" pasa de clara a oscura, y títulos y tarjetas aparecen con el scroll, salvo en la portada y el cierre. Celular: solo cambian la barra, el orden y el cierre. **v1.12.1** (2026-12-28): Portada de computador centrada: la animación y su botón de pausa terminan donde termina el menú (ancho de 1200 px) y ya no se pegan al borde de la ventana; alto máximo de 580 px para no tapar el título y borde derecho suavizado. Celular sin cambios. **v1.12** (2026-12-28): Nuevo orden: "Servicios" pasa antes de "Qué puedes lograr", en computador, en celular y en el menú (portada → servicios → qué puedes lograr → cómo trabajamos → tecnologías → equipo → cierre). **v1.11** (2026-12-28): Servicios con textos que dicen lo que recibe el cliente (una frase y una lista por tarjeta) y el título antes de la animación; en celular, pestañas Datos / Automatización / IA debajo de la tarjeta, sin avance automático y con la sección ajustada al alto de la pantalla (`100svh`, máximo 768 px). Botones "Agenda una reunión", "Ver servicios" y "Escríbenos por WhatsApp" con un cuadro de flecha que se expande al pasar el mouse o al tocar. Los otros carruseles tienen botón de pausa y dejan de avanzar solos cuando la persona elige. Google: título y descripción nuevos, `canonical`, datos del negocio y `sitemap.xml`. Además: correo y teléfono con zona de toque de 44 px, portada de computador alineada con el resto, "Un pedido, de principio a fin" en una línea desde 1181 px, el menú se cierra con Escape y los estilos llevan `?v=` para que cada versión se vea al instante. **v1.10.1** (2026-12-28): "Datos, automatización e IA" (antes "o IA") en la portada, en la descripción y en la imagen del enlace compartido, igual que en "Servicios". **v1.10** (2026-12-28): Cierre: botón "Escríbenos por WhatsApp" junto a "Agenda una reunión por correo" (debajo en celular); abre un chat con el +593 99 578 4113 y un mensaje ya escrito. Usa un ícono de chat genérico, no el logo de WhatsApp. **v1.9** (2026-12-28): Celular: portada nueva con fondo #121416 completo (título, texto sin marco, animación al centro y botones abajo); "Agenda una reunión" con calendario y flecha, "Ver servicios" con rayo; sin botón de pausa a la vista: la animación se pausa y se reactiva al tocarla; menú de tres líneas; las cinco secciones del medio con la misma altura (768 px). Enlace compartido (WhatsApp, LinkedIn): imagen nueva con el tablero de la animación, direcciones completas en `og:image` y `og:url`, y descripción nueva. El diseño de computador no cambia. **v1.8.1** (2026-12-28): en celular, el botón "Ver servicios" de la portada pasa de blanco a grafito para que resalte sobre el fondo claro. **v1.8** (2026-12-28): portada con la animación "Del caos a la decisión" (documentos sueltos → Datos → Automatización → IA), un video para computador y otro para celular, y texto que presenta las soluciones por separado; tarjetas problema + solución en "Qué puedes lograr"; "Conoce a nuestro equipo" sin el recuadro "[FOTO DE JUAN]". Solo en celular (hasta 860 px): portada oscura, fondo claro desde los botones y cierre oscuro; tarjetas en grafito; todos los botones con esquinas de 8 px; un solo "Agenda una reunión" a la vista; flechas y barras de avance nuevas en los carruseles; tarjeta de equipo con espacio para la foto; cierre sin el título "¿Hablamos de tus datos?". v1.7 (2026-10-24): portada con flujos que rodean el texto y llegan al panel "Tus sistemas, conectados en un solo flujo" (sistemas → núcleo ni → tablero), halo anclado al panel; en celular, secciones con la mitad de espacio y sin el ejemplo combinado; "Conoce a nuestro equipo" con un solo resumen. v1.6 (2026-10-24): "Lo que hacemos" con una escena animada por servicio, flujo entre tarjetas y entrada escalonada; "Cómo trabajamos" con línea de tiempo que se llena con el scroll y miniatura de cada entregable; ambas compactas en celular. v1.5 (2026-10-24): en celular, el cierre pasa de 112 a 80 px de espacio arriba y abajo; una sola línea entre "Equipo" y el cierre. v1.4 (2026-10-19): sección de servicios con etiqueta `/lo_que_hacemos` y título nuevo; tarjetas de los carruseles más bajas en celular. v1.3.1 (2026-10-19): ancla `#nosotros` → `#equipo`. v1.3 (2026-10-19): nuevo orden de secciones, etiquetas más comerciales, carruseles en celular en cinco secciones y fondos alternados. v1.2 (2026-10-19): sin la sección "Cómo se conectan"; "Tecnologías" en tarjetas, con carrusel en celular. v1.1 (2026-10-19): etiquetas de sección más grandes y unificadas; `/ejemplos` pasa a `/soluciones`. v1.0 (2026-10-17): primera versión, fiel al diseño v1. Historial de cambios en `../README.md`.

## Estructura

```
sitio/
├── index.html              ← la página (secciones de ../estructura.md)
├── favicon.ico             ← ícono "ni" (16, 32, 48 px)
├── apple-touch-icon.png    ← ícono para iPhone (180 px)
├── site.webmanifest        ← nombre e íconos para Android
├── sitemap.xml             ← dirección de la web para Google
└── assets/
    ├── css/
    │   ├── fuentes.css     ← @font-face de las tres fuentes de la marca
    │   ├── nniklab.css     ← estados, animaciones, menú de celular
    │   ├── v18.css         ← botones de la portada, tarjetas problema → solución y efecto de los botones
    │   ├── portada.css     ← portada con la red de sistemas en 3D
    │   ├── pedido.css      ← fila con flechas y tarjeta animada de "Qué puedes lograr"
    │   └── movil.css       ← diseño de celular y tablet (fondo oscuro, tarjetas, equipo, cierre)
    ├── js/
    │   ├── nniklab.js      ← menú de celular, halo que sigue el mouse y carruseles de celular (`.nk-carrusel`)
    │   ├── pedido.js       ← animación "Un pedido, de principio a fin" (SVG) y flechas de la fila
    │   ├── portada.js      ← red en 3D de la portada (WebGL2, sin librerías); se detiene fuera de pantalla y en equipos lentos baja la resolución
    │   └── cta-celular.js  ← muestra "Agenda una reunión" en el encabezado solo cuando no hay otro a la vista
    ├── video/              ← videos de la portada anterior (v1.8 a v1.15.1); la página ya no los carga
    ├── fonts/              ← Space Grotesk, Inter, JetBrains Mono (woff2, licencia OFL)
    └── img/  (los logos de la barra de Tecnologías, en `img/tecnologias/`)
        ├── marca/          ← logos, íconos e imagen para compartir en redes (og-portada.jpg; og-nniklab.jpg es la anterior)
        └── fotos/          ← fotos de "El problema" (JPG + WebP, 900 px)
```

## Cómo verlo

- Doble clic en `index.html`, o
- con un servidor local desde esta carpeta: `python -m http.server 8000` y abrir http://localhost:8000

## Notas técnicas

- Los estilos del diseño van en línea en `index.html` (tal como salieron de Claude Design); `nniklab.css` tiene la base, los estados (hover), las animaciones y los ajustes de celular.
- Las fuentes se sirven desde el propio sitio, no desde Google Fonts: carga más rápida y sin enviar datos de los visitantes a terceros.
- Animaciones en CSS puro. Si el sistema del visitante pide reducir el movimiento, la página se muestra sin animaciones.
- Fotos con carga diferida (`loading="lazy"`) y en WebP con respaldo JPG.

## Pendiente

- Botón "Agenda una reunión" del cierre: conectar el formulario de n8n (los demás botones bajan hasta el cierre).
- Foto de Juan en "Conoce a nuestro equipo" (hoy es una silueta en celular): guardar `assets/img/fotos/juan-heredia.webp` y cambiar el `<svg>` de `.eq-foto` por la imagen; el código está en un comentario de `index.html`.
- Dominio propio (el sitio ya está publicado en GitHub Pages). Al tenerlo, cambiar la dirección en `canonical`, `og:image`, `og:url` y los datos del negocio (JSON-LD) de `index.html`, y en `sitemap.xml`.
- En cada versión: subir el número de `?v=` en los enlaces a CSS y JS de `index.html` (si no, quien ya visitó la web puede ver estilos viejos unos 10 minutos) y la fecha de `sitemap.xml`.
- Redes sociales en el pie de página.
