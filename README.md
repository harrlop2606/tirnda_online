# Olivar de la Sierra · Práctica UD3 (accesibilidad de una tienda online)

Nombre y apellidos:Hugo Arrabal López

## Enlaces

- Repositorio:https://github.com/harrlop2606/tirnda_online
- Página publicada (GitHub Pages):https://harrlop2606.github.io/tirnda_online/

## 1. Las 15 mejoras

Rellena una fila por cada mejora que apliques. En «Dónde» indica el fichero y el elemento (por ejemplo, 'index.html', etiqueta '<html>'). En «Por qué» explica el problema y a qué usuarios afecta, con tus palabras.

| Nº  | Dónde | Qué he cambiado | Criterio WCAG (nº y nivel) | Por qué (problema y a quién ayuda) |
| --- | ----- | --------------- | -------------------------- | ---------------------------------- |
| 1 | 'index.html', '<html>' | Añadí 'lang="es"' | 3.1.1 (A) | Sin idioma, el lector de pantalla leía mal el texto en español. Ayuda a personas ciegas.|
| 2 | `index.html`, `<title>` | Cambié «Document» por un título descriptivo | 2.4.2 (A) | «Document» no decía qué página era. Ayuda a personas ciegas, que lo oyen al entrar, y a quien tiene muchas pestañas abiertas. |
| 3 | `index.html`, `<img>` del logo y de los 3 productos | Cambié `alt="logo.png"` por un texto con sentido y añadí `alt` a las 3 fotos de producto | 1.1.1 Contenido no textual (A) | El logo se leía como «logo punto png» y las fotos no tenían `alt`, así que no se sabía qué producto era cada una. Ayuda a personas ciegas que usan lector de pantalla. |
| 4 | `index.html`, cabecera, menú, contenido y pie | Cambié los `div` por `<header>`, `<nav>`, `<main>` y `<footer>` | 1.3.1 Información y relaciones (A) | Todo eran `div` y el lector de pantalla no podía saltar entre cabecera, menú, contenido y pie. Ayuda a personas ciegas, que navegan por regiones. |
| 5 | `index.html` (inicio del `<body>`) y `estilos.css` | Añadí un enlace «Saltar al contenido» que apunta al `<main id="contenido">` | 2.4.1 Saltar bloques (A) | Para llegar al contenido había que pasar por el logo y los 4 enlaces del menú en cada visita. Ayuda a quien usa solo teclado y a personas ciegas con lector. |
| 6 | `index.html`, título del hero, títulos de sección y nombres de producto | Cambié el `div` del título por `<h1>`, los `<h4>` por `<h2>` y los `<h2>` de producto por `<h3>` | 1.3.1 Información y relaciones (A) | No había `h1` y los niveles estaban desordenados (`h4` antes que `h2`), así que el esquema de la página no tenía sentido. Ayuda a personas ciegas, que saltan por encabezados. |
| 7 | `index.html`, enlace del hero y los 3 «Más información» | Cambié «haz clic aquí» por «Descargar el catálogo completo» y añadí texto oculto (`sr-only`) con el nombre del producto a cada «Más información» | 2.4.4 Propósito de los enlaces en contexto (A) | «Haz clic aquí» no decía a dónde llevaba y los tres «Más información» sonaban iguales en la lista de enlaces. Ayuda a personas ciegas que navegan por la lista de enlaces. |
| 8 | `estilos.css`, regla `*:focus` | Quité `outline: none` y añadí `:focus-visible` con un contorno de 3 px | 2.4.7 Foco visible (AA) | Con `outline: none` no se veía dónde estaba el foco al pulsar Tab. Ayuda a quien usa teclado y a personas con poca visión. |
| 9 | `estilos.css`, colores de texto, enlaces, precio, botón, pie y borde de campos | Oscurecí el gris `#999999` a `#595959`, los enlaces a `#5C6B1E`, el precio a `#8A5A00`, el texto del botón a `#2B3318` y el borde de los campos a `#767676` | 1.4.3 Contraste mínimo (AA) y 1.4.11 Contraste no textual (AA) | El texto gris claro sobre blanco y el texto blanco sobre el botón amarillo casi no se leían. Ayuda a personas con poca visión, con daltonismo o que miran la pantalla con mucha luz. |
| 10 | `index.html`, `<meta name="viewport">` | Quité `maximum-scale=1` y `user-scalable=no` | 1.4.4 Cambio de tamaño del texto (AA) | El meta bloqueaba el zoom en el móvil y no se podía ampliar el texto. Ayuda a personas con poca visión que amplían la página con los dedos. |
| 11 | `estilos.css` (`.cabecera`, `.principal`, `.producto`, `.formulario`, `.hero__texto`) e `index.html` (tabla) | Cambié los anchos fijos por `max-width` y `flex-wrap`, añadí un `@media` para móvil y envolví la tabla en un contenedor con `overflow-x: auto` | 1.4.10 Reflow (AA) | Los anchos fijos de 1000 px y 320 px obligaban a hacer scroll horizontal al ampliar o en móvil. Ayuda a personas con poca visión que amplían mucho y a quien usa el móvil. |
| 12 | `index.html`, tabla de gastos de envío, y `estilos.css` | Cambié los `<td>` de la cabecera por `<th scope="col">`, puse la zona como `<th scope="row">` y añadí un `<caption>` oculto | 1.3.1 Información y relaciones (A) | Todas las celdas eran `td`, así que el lector no sabía qué era «Zona», «Plazo» o «Precio». Ayuda a personas ciegas que leen la tabla con lector de pantalla. |
| 13 | `index.html`, formulario de contacto | Añadí un `<label for>` a cada campo, quité los `placeholder`, y puse `type="email"`/`"tel"` y `autocomplete` | 1.3.1 Información y relaciones (A), 3.3.2 Etiquetas o instrucciones (A) y 1.3.5 Identificar el propósito de la entrada (AA) | Los campos solo tenían `placeholder`, que desaparece al escribir, y el lector decía «campo de edición» sin nombre. Ayuda a personas ciegas y a quien tiene dificultades de memoria o motoras (la etiqueta se puede pulsar). |
| 14 | `index.html`, los 3 botones «Añadir al carrito» y «Enviar mensaje», y `estilos.css` (`.boton`) | Cambié los `div onclick` por `<button type="button">` y añadí `aria-label` a los tres botones de producto | 2.1.1 Teclado (A) y 4.1.2 Nombre, función, valor (A) | Los `div` no recibían Tab ni respondían a Enter o Espacio, y el lector no los anunciaba como botones. Ayuda a quien usa solo teclado y a personas ciegas. |
| 15  |       |                 |                            |                                    |

## 2. Retos extra (opcional)

| Reto | Qué he hecho | Criterio WCAG | Por qué |
| ---- | ------------ | ------------- | ------- |
| A | `estilos.css`, banner animado | Añadí `@media (prefers-reduced-motion: reduce)` para quitar la animación | 2.2.2 Pausar, detener, ocultar (A) | El texto se movía sin parar y no se podía detener. Ayuda a personas con dislexia, TDAH o mareos por movimiento. |
| B | `index.html` (formulario y contador), `script.js` y `estilos.css` | Quité el `alert` y puse un mensaje de error de texto junto a cada campo, con `aria-invalid` y `aria-describedby`; el foco va al primer campo con error; valido que el correo tenga @; añadí `aria-live` al contador del carrito y un aviso con `role="status"` | 3.3.1 Identificación de errores (A), 1.4.1 Uso del color (A) y 4.1.3 Mensajes de estado (AA) | Los errores solo se marcaban con borde rojo y un `alert`, así que quien no distingue el rojo o usa lector no sabía qué campo fallaba. Ayuda a personas ciegas, con daltonismo y a quien usa teclado. |

## 3. Auditoría automática (antes y después)

Herramienta utilizada (axe DevTools, WAVE o Lighthouse):

- Resultado **antes** de mis cambios (nº de errores o puntuación):
- Resultado **después** de mis cambios:
- Problemas que la herramienta **no** detectó y que encontraste tú (indica cuáles y cómo los encontraste):

## 4. Pruebas manuales

(Marca con una X lo que has comprobado y anota qué has visto.)

- [ ] Recorrer la página solo con el teclado (Tab, Mayús+Tab, Enter y Espacio):
- [ ] Ampliar la página al 200 % y a 400 % (ancho equivalente de 320 px):
- [X] Probar el formulario con errores (vacío y con un correo sin @):
- [ ] Escuchar la página con un lector de pantalla (Orca en Linux, NVDA en Windows) durante al menos un minuto:

## 5. Reflexión

1. ¿Qué mejora crees que beneficia a más tipos de usuarios? Razónalo:
2. ¿Por qué un '<div onclick="...">' no equivale a un '<button>'? Pon al menos tres diferencias:
3. ¿Qué no puede detectar una herramienta automática y por qué sigue siendo necesaria la revisión manual?
4. ¿Qué nivel de conformidad WCAG (A, AA o AAA) crees que cumple ahora la página? ¿Qué más comprobarías para afirmarlo?
