# Bitácora

Claude Code agrega una entrada al terminar cada tarea, la más reciente arriba.

Formato:
```
## AAAA-MM-DD — Título de la tarea (quién)
**Qué se hizo:** …
**Archivos:** …
**Conceptos aprendidos:** … (explicación sencilla)
**Pendientes / notas:** …
```

---

## 2026-12-30 — Modo claro, carrusel nuevo y sección sin título (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/modo-claro`) tema claro por defecto con botón para el oscuro; carrusel con 2 fotos nuevas; se quitó el título "Problemas que resolvemos"; en celular angosto el botón "Cotizar" va sin ícono (bajo 400 px) y bajo 360 px el encabezado muestra solo el emblema.
- **Verificado en Edge real:** 66 rutas (incluida la 404) × 375/768/1440 px × claro y oscuro (396 capturas), con contraste, desbordes, imágenes y consola; botón de tema, carrusel, menú, WhatsApp y los dos formularios. Encabezado también a 320, 360, 1024 y 1100 px. Lint, tipos, build y audit (nivel alto) sin errores.
**Archivos:** `globals.css`, `layout.tsx`, `src/lib/tema.ts`, `BotonTema.tsx`, `Encabezado.tsx`, `Logo.tsx`, `HeroCarrusel.tsx`, `Problemas.tsx`, componentes y páginas (clases de color), `public/referencia/` (+2 WebP), `docs/`, `CLAUDE.md`.
**Conceptos aprendidos:** *tokens de color:* el componente dice "color de texto", no "blanco"; así un tema nuevo se cambia en un solo archivo. *Parpadeo de tema:* se evita con un script mínimo que corre antes de pintar.
**Pendientes / notas:**
- Confirmar autorización de las 2 fotos del carrusel (hay personas reconocibles y un casco con el nombre de otra empresa).
- Next.js 16.4.3 tiene avisos de seguridad moderados: actualizar en tarea aparte (PR #22 de Dependabot propone 16.4.5; el aviso pide 16.5.x).

## 2026-12-14 — Fotos nuevas en el catálogo (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/fotos-productos-diciembre`) de 24 fotos recibidas se usaron 7 (10 archivos WebP): reemplazo de la segunda foto de Camisas Oxford, Polo, Camisa en jean y Chaqueta en jean; fotos extra en Trajes impermeables, Botiquín rojo con reflectivo y las tres fichas de señales. Todas conservan "Imagen de referencia".
**Archivos:** `src/lib/catalogo.ts`, `public/catalogo/` (+10 WebP), `docs/`.
**Conceptos aprendidos:** *revisar antes de publicar:* una imagen generada con IA puede traer rótulos equivocados (un frasco de alcohol llamado "toalla higiénica"); hay que leer cada texto.
**Pendientes / notas:**
- No se usaron (falta respuesta o permiso): fotos de personas para el carrusel (01, 02), botas Westland (15–21) y productos nuevos (cintas reflectivas, canecas, topes y barreras, botas de caucho, camiseta manga larga, camisa con reflectivos). El carrusel no cambió.
- Descartadas: 03 (documento y caras), 04 (parece vista previa de banco de imágenes), 23 (rótulos cambiados). La 07 no se sabe qué producto es.
- Quedan sin uso, sin borrar: `camisas-oxford-2.webp`, `camisa-tipo-polo-2.webp`, `camisa-en-jean-2.webp`, `chaqueta-en-jean-2.webp`.
- Las fotos originales y el script de recorte (`fotos_diciembre.py`) están en `_fuentes/`.

## 2026-11-30 — Video de dotación nuevo en "Problemas que resolvemos" (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/video-dotacion-ia`) el video de prueba de TikTok se cambió por un video generado con IA para Fesapy (trabajadores con dotación reflectiva, bombero, soldador y enfermera con botiquín), comprimido a 0,96 MB sin audio, con un fotograma como poster.
- **Verificado en Edge real** (390 y 1440 px): reproduce en pantalla, pausa al salir, botón y teclado, reducir movimiento, video bloqueado → poster, CLS 0, sin errores; inicio y las 10 páginas sin cambios.
**Archivos:** `src/components/inicio/Problemas.tsx`, `public/video/dotacion.mp4` y `dotacion-poster.jpg` (se borró `prueba-bomberos.mp4`).
**Pendientes / notas:** aparece el logo de WD-40 en dos escenas (ver DECISIONES).

## 2026-11-27 — Categorías Emergencias y Aseo (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/categorias-aseo-emergencias`)
1. Dos categorías nuevas: "Emergencias y control de derrames" y "Aseo y recolección de residuos" (aparecen en el inicio, en /productos, en los chips y en el formulario de cotización).
2. Portada con foto de referencia de Pexels (extintor y canecas de reciclaje), etiqueta "Imagen de referencia" y créditos en `docs/CREDITOS-IMAGENES.md`.
- **Verificado en Edge real** (390 y 1440 px): tarjetas con foto cargada, clic en la tarjeta → página de la categoría, "Pedir cotización" → formulario con la categoría elegida; contador del carrusel "n / 9"; el resto de pruebas sin cambios.

**Archivos:** `src/lib/contenido.ts`, `src/components/catalogo/TarjetaCategoria.tsx`, `src/components/inicio/Categorias.tsx`, `public/referencia/` (2 WebP, +44 KB), `docs/`, `CLAUDE.md`.

**Conceptos aprendidos:** *licencia de una foto:* "gratis" no siempre significa que se pueda usar en un negocio; Pexels sí lo permite, pero se guarda de dónde salió cada foto.

**Pendientes / notas:** `TODO(contenido)`: productos con foto de Emergencias y Aseo, y el menú desplegable con subcategorías.

## 2026-11-27 — Sección de reseñas de clientes en el inicio (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/resenas-clientes`)
1. Sección "Lo que dicen nuestros clientes" al final del inicio, antes del pie: tarjetas de reseñas (salen de `src/lib/resenas.ts`, hoy vacía) y formulario "Deja tu reseña" que se envía por WhatsApp o correo.
2. Calificación con 5 estrellas que son radios reales (funcionan con clic, toque y flechas del teclado).
3. Política de datos 0.2 con el apartado de reseñas.
4. La misma sección va **al final de cada ficha de producto** ("Opiniones de clientes"), como en la referencia agrofarbef.com: muestra solo las reseñas de ese producto y el mensaje dice de qué producto es.
- **Verificado en Edge real** (390 y 1440 px): errores al enviar vacío y foco al primero, clic en estrellas, WhatsApp una sola vez (con doble clic) y mensaje codificado, correo con asunto, aviso de gracias, formulario limpio, teclado en estrellas con foco visible, sin desborde, CLS 0; tarjetas revisadas con 2 reseñas de prueba (solo local, no se subieron); el resto de pruebas del sitio sin cambios.

**Archivos:** `src/components/inicio/Resenas.tsx`, `src/components/inicio/FormularioResena.tsx`, `src/lib/resenas.ts`, `src/lib/validaciones/resena.ts`, `src/app/(sitio)/page.tsx`, `src/app/(sitio)/politica-de-datos/page.tsx`, `src/lib/contenido.ts`, `CLAUDE.md`, `docs/`.

**Conceptos aprendidos:**
- *Radio oculto con etiqueta visible:* el botón real (radio) se esconde a la vista pero sigue ahí para el teclado y el lector de pantalla; lo que se ve es la estrella de su etiqueta.
- *Autorización:* publicar el nombre de alguien es tratar sus datos personales; por eso la casilla pide permiso explícito.

**Pendientes / notas:** `TODO(contenido)`: cargar las reseñas reales autorizadas en `src/lib/resenas.ts` y el enlace del perfil de Google de Fesapy.

## 2026-11-27 — Enlaces del pie que no llevaban a la página en iPhone (Sebastián con Claude Code)
**Qué se hizo:** (rama `fix/enlaces-pie-iphone`) los enlaces del pie (Páginas y logo) pasan de `<Link>` de Next.js a `<a>` normales: el navegador carga la página completa desde arriba. En Chrome funcionaban, pero en un iPhone tocarlos no llevaba a la página.
- **Verificado en Edge real** (390 y 1440 px): los 6 enlaces desde 3 páginas llegan a su página y la muestran desde arriba (antes la prueba solo miraba la dirección). Falta confirmarlo en el iPhone.
**Archivos:** `src/components/sitio/PiePagina.tsx`.
**Conceptos aprendidos:** `<Link>` cambia de página sin recargar (más rápido); `<a>` recarga la página completa (más simple y funciona igual en todos los navegadores).

## 2026-11-27 — Carrusel de vuelta en el hero y video en "Problemas que resolvemos" (Sebastián con Claude Code)
**Qué se hizo:** (rama `fix/video-en-problemas`)
1. El hero vuelve a tener el carrusel de 8 fotos (el video de prueba del 2026-11-26 sale de ahí).
2. El video pasa al panel izquierdo de "Problemas que resolvemos", con la foto del trabajador con chaleco como poster. Componente reutilizable `src/components/ui/VideoReferencia.tsx`. En celular el marco es 4:5; en escritorio el video vertical se ve completo sobre negro.
3. Se revisaron todos los enlaces del pie con clics reales.
- **Verificado en Edge real** (390 y 1440 px): video (reproduce en pantalla, pausa al salir, botón, Tab, reducir movimiento, video bloqueado → poster, CLS 0, sin errores en consola), carrusel del hero, 6 enlaces del pie desde 3 páginas, las 10 páginas en oscuro y el catálogo.

**Archivos:** `src/components/inicio/Hero.tsx`, `src/components/inicio/Problemas.tsx`, `src/components/ui/VideoReferencia.tsx` (antes `inicio/VideoHero.tsx`), `public/video/prueba-bomberos.mp4`.

**Conceptos aprendidos:** *object-cover* recorta el video para llenar el marco; *object-contain* lo muestra completo y deja bandas. Un video vertical en un marco horizontal se recorta mucho, por eso cambia según el tamaño de pantalla.

**Pendientes / notas:** el video es de PRUEBA: trae marca de agua de TikTok (`@cbmscoficial`) y logos MSA, sin permiso de uso. Cambiarlo por un video de Fesapy o con licencia libre.

## 2026-11-26 — Inicio sin la sección "Cómo cotizar" (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/inicio-sin-como-cotizar`) se quitó toda la sección "Cómo cotizar" (3 pasos y botón "Cotizar ahora") y se borró su componente `ComoCotizar.tsx`. Para cotizar quedan los botones del hero, los de cada categoría, la franja dorada y el WhatsApp del encabezado y la burbuja.
**Archivos:** `src/app/(sitio)/page.tsx`, `src/components/inicio/ComoCotizar.tsx` (borrado).
**Pendientes / notas:** ninguno.

## 2026-11-26 — Inicio: sin la línea "Sin crear cuenta · horario" (Sebastián con Claude Code)
**Qué se hizo:** (rama `fix/sin-linea-horario`) se quitó la línea pequeña bajo "Cotizar ahora" en "Cómo cotizar". El horario sigue en el pie y en `/cotizacion`.
**Archivos:** `src/components/inicio/ComoCotizar.tsx`.
**Pendientes / notas:** el video que se pidió para reemplazar el carrusel del hero **no se usó**: trae marca de agua de TikTok (`@cbmscoficial`) y logos MSA, y no hay permiso de uso. Falta un video propio de Fesapy o con licencia libre.

## 2026-11-26 — Todo el sitio en tema oscuro (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/sitio-oscuro`)
1. Todas las páginas internas con el estilo oscuro del inicio (fondos negro y carbón, texto blanco, botones dorados).
2. Formulario de cotización con campos oscuros y errores en rojo claro legible.
3. `/nosotros` → "Cómo te atendemos": se quitó la frase "Tenemos sedes en…" (las sedes siguen en la introducción y en el pie).
- **Verificado en Edge real** (390 y 1440 px, 10 páginas): sin fondos claros fuera de marcos de foto, contraste AA en todos los textos, un `h1`, sin desborde; formulario (errores, WhatsApp, correo) y pruebas del inicio y del catálogo sin cambios.

**Archivos:** `src/app/globals.css`, páginas de `src/app/(sitio)/`, `src/components/catalogo/`, `src/components/cotizacion/FormularioCotizacion.tsx`, `src/components/inicio/Categorias.tsx`, `src/components/sitio/EncabezadoPagina.tsx`, `docs/`, `CLAUDE.md`.

**Conceptos aprendidos:**
- *Contraste:* el mismo color no sirve en cualquier fondo. El rojo oscuro de los errores se leía sobre blanco, pero sobre negro hay que usar uno más claro.
- *Quitar una opción que ya nadie usa:* al ser todo oscuro, la propiedad `tema` sobraba; se borró para no mantener dos versiones.

**Pendientes / notas:** ninguno nuevo.

## 2026-11-26 — Stickers, personalización y lubricantes en el catálogo (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/catalogo-stickers-lubricantes`)
1. 8 productos nuevos con foto de referencia: 4 de stickers y personalización y 4 de lubricantes y mantenimiento (recortados de `hoja-stickers.png` y `hoja-lubricantes.png`).
2. Los 4 avisos reflectivos para vehículos pasan a "Stickers y personalización"; las direcciones viejas redirigen (308).
3. Bordado y estampado: botón "Ver personalización" en su ficha (opción A).
4. Portadas para las dos categorías que antes solo decían "Pídenos cotización".

**Archivos:** `src/lib/catalogo.ts`, `src/lib/contenido.ts`, `next.config.ts`, `src/app/(sitio)/productos/[categoria]/[producto]/page.tsx`, `public/catalogo/` (8 WebP), `docs/`, `CLAUDE.md`.

**Conceptos aprendidos:**
- *Redirección 308:* le dice al navegador y a Google que una página se mudó para siempre; así un enlace viejo no da error 404.
- *Campo opcional:* `enlace?` en el tipo `Producto` permite que solo algunos productos tengan un botón extra, sin tocar los demás.

**Pendientes / notas:** `TODO(contenido)` en los 8 productos (material, medidas, marcas, presentaciones, cantidad mínima); confirmar qué es el aerosol verde.

## 2026-11-16 — Inicio con diseño oscuro de impacto y "Envíos nacionales" (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/diseno-oscuro-impacto`)
1. Hero negro con título en dos colores, botón de WhatsApp dorado y botón de contorno blanco; franja de beneficios en carbón con íconos dorados.
2. "Cómo cotizar" en tarjetas carbón con números 01, 02, 03 en dorado; "Problemas que resolvemos" en panel dividido con foto de referencia; categorías en tarjetas oscuras y franja dorada "¿No ves lo que buscas?".
3. "Envíos nacionales e internacionales" pasa a "Envíos nacionales" en beneficios, problemas, descripción de la home, `/nosotros`, `CLAUDE.md` y `BRIEF.md`.
4. Etiqueta "Imagen de referencia" sobre el carrusel y la foto de "Problemas".
5. Video: **no se hizo** (falta `dotacion.mp4` y ffmpeg); ver `DECISIONES.md`.
- **Verificado en Edge real** (390 y 1440 px): menú, carrusel (punto y pausa), "Cotizar ahora", clic sobre la foto de una tarjeta, botón "Cotizar" de una tarjeta, franja dorada, WhatsApp del encabezado (dorado) y burbuja (verde), foco visible, contrastes ≥ 4,5:1, CLS 0, sin desborde, `reducir movimiento` sin nada oculto y `/productos` sigue claro.

**Archivos:** `src/components/inicio/` (`Hero`, `ComoCotizar`, `Problemas`, `Categorias`, `HeroCarrusel`), `src/components/catalogo/` (`TarjetaCategoria`, `CarruselCategorias`), `src/components/ui/` (`Boton`, `EtiquetaReferencia` nuevo), `src/app/globals.css`, `docs/`, `CLAUDE.md`.

**Conceptos aprendidos:**
- *Tema por propiedad:* un mismo componente sirve para fondo claro y oscuro con una propiedad (`tema="oscuro"`), sin duplicar código ni tocar las páginas que siguen claras.
- *Token de color:* `--carbon` se define una vez en `globals.css` y Tailwind crea `bg-carbon`; cambiar el tono es cambiar una línea.

**Pendientes / notas:** video corto (falta el archivo y ffmpeg); "4 años en el mercado" sigue como lo confirmó Sebastián el 2026-11-12, pero el año de fundación exacto sigue como `TODO(contenido)` en `/nosotros`.

## 2026-11-13 — Botón de WhatsApp del encabezado en dorado y título de tallas (Sebastián con Claude Code)
**Qué se hizo:** (rama `fix/whatsapp-dorado-tallas`)
1. El botón "Cotizar por WhatsApp" del encabezado vuelve al dorado con texto negro; se borró la variante `whatsapp` de `Boton.tsx`. La burbuja flotante sigue en verde.
2. Problemas: "Tallas para todo tu equipo" pasa a "Pedidos con las tallas de tu equipo" (no promete todas las tallas).
3. `CLAUDE.md` y `docs/DECISIONES.md` actualizados con la nueva regla del verde.

**Archivos:** `src/components/sitio/Encabezado.tsx`, `src/components/ui/Boton.tsx`, `src/components/inicio/Problemas.tsx`, `src/app/globals.css`, `CLAUDE.md`, `docs/DECISIONES.md`.

**Conceptos aprendidos:** una *variante* de botón es un estilo con nombre; si ya nadie la usa, se borra para no dejar código muerto.

**Pendientes / notas:** las tallas siguen sin confirmar (`TODO(contenido)`).

## 2026-11-12 — Inicio con menos texto y más imágenes (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/inicio-menos-texto`)
1. **"Cómo cotizar"** (componente nuevo `ComoCotizar`) reemplaza "Solicita tu cotización" y "Trabajar con Fesapy es más fácil": 3 tarjetas (mosaico de 3 fotos sin marcas, celular con chat y documento con check en SVG), número en círculo dorado, título de una línea, botón "Cotizar ahora" y "Sin crear cuenta · horario".
2. **Beneficios** en una fila de íconos con título: Asesoría para tu equipo, Envíos nacionales e internacionales, Atención todos los días, Facturación electrónica.
3. **Problemas que resolvemos:** 6 tarjetas con ícono y solo título (íconos nuevos: escudo con check y casco).
4. "Envíos nacionales e internacionales" también en la descripción de la home para Google y WhatsApp.
- **Verificado en Edge real** (1280 y 390 px): textos viejos fuera; 3 pasos; 1 párrafo en "Cómo cotizar" (la línea del horario) y 0 en "Problemas"; 6 tarjetas; beneficios en 1 fila (escritorio) y 2 × 2 (celular); mosaico con 3 fotos cargadas y con `alt`; 2 SVG con `aria-label`; clic real en "Cotizar ahora" lleva a `/cotizacion`; CLS 0, sin desborde y nada escondido con "reducir movimiento".

**Archivos:** `src/app/(sitio)/page.tsx`, `src/components/inicio/` (`ComoCotizar` nuevo, `Hero` solo la franja de beneficios, `Problemas`; `BloqueCotizacion` y `Ventajas` borrados), `src/components/ui/iconos.tsx`, `docs/`.

**Conceptos aprendidos:**
- *SVG en línea:* un dibujo hecho con figuras (rectángulos, círculos, caminos) escrito en el código. Pesa casi nada, se ve nítido en cualquier pantalla y toma los colores de la marca con clases como `fill-dorado`.
- *Marco de proporción fija:* cada imagen vive en una caja 4:3; aunque la foto tarde en llegar, el espacio ya está reservado y nada se mueve (CLS 0).

**Pendientes / notas:** confirmar con Fesapy el título "Tallas para todo tu equipo" (puede leerse como que hay todas las tallas, y las tallas siguen como `TODO(contenido)`); alcance de la asesoría (`TODO(contenido)`).

## 2026-11-12 — Carrusel del hero con 8 fotos y cambio cada 3 s (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/hero-mas-fotos`) 4 fotos nuevas de Pexels con el mismo estilo (casco y chaleco, arnés en techo, señalización vial, chaleco junto a un andamio; personas de espaldas, sin logos), registradas en `CREDITOS-IMAGENES.md`. El carrusel pasa de 5 s a 3 s por foto. Los puntos miden 32 px de ancho en celular (44 px de alto) para que los 8 quepan en una fila.
**Verificado** (Edge, 1280 y 390 px): 8 fotos; cambia cada ~3 s (3,03–3,10 s medidos); clic real en un punto; puntos en una sola fila sin desborde; CLS del carrusel 0.
**Archivos:** `src/components/inicio/HeroCarrusel.tsx`, `src/app/globals.css` (comentario), `public/referencia/` (4 fotos), `docs/`.
**Conceptos aprendidos:** *peso de una foto:* una textura fina (pavimento, grava) casi no se comprime; por eso se descartó una foto de conos que pesaba 200 KB.
**Pendientes / notas:** en 1 de 2 cargas a 1280 px se midió un CLS de 0,0008 en el menú del encabezado (al terminar de cargar la fuente); ya estaba en `main`, no lo causa este cambio. Revisar aparte.

## 2026-11-12 — Catálogo con fotos nuevas y categoría "Protección personal" (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/catalogo-fotos-nuevas`, un commit por punto; tabla aprobada por Sebastián antes de empezar)
1. **Categorías de 8 a 7:** "Elementos de protección personal" y "Trabajo en alturas e izaje" se unen en **Protección personal** (13 productos: cascos V-Gard, cascos dieléctricos, protector auditivo, máscaras y respiradores, guantes, trajes, 4 arneses y 3 grupos de eslingas). `/productos/trabajo-en-alturas` y sus fichas redirigen con **308** (`next.config.ts`); `?categoria=trabajo-en-alturas` en `/cotizacion` elige la nueva. El contador del carrusel del celular pasa a "n / 7".
2. **12 productos nuevos** desde las hojas de Fesapy: 4 botiquines, 3 grupos de señales, 4 de avisos reflectivos para vehículos y el overol con reflectivo plateado. Descripción solo con lo que se ve; material, medidas, normas y contenido = `TODO(contenido)`.
3. **Foto de referencia** como 2.ª foto en Camisas Oxford, Camisa tipo Polo, Camisa en Jean, Chaqueta en Jean y Pantalón en Jean (la del portafolio sigue como principal). La ficha muestra "Imagen de referencia" cuando se ve una de estas fotos.
- **Peso de `public/catalogo/`:** antes 1.039.202 bytes (62 fotos), después 1.266.558 bytes (80 fotos): +227 KB.
- **Verificado en Edge real** (1280 y 390 px): 308 de las dos direcciones viejas; 7 categorías; clic real en la tarjeta de Botiquines y en una ficha nueva; aviso "Imagen de referencia" solo en la foto de referencia y sin mover la página; `/cotizacion?producto=botiquin-maletin-rojo` elige la categoría y escribe "Quiero cotizar: Botiquín tipo maletín rojo"; 13 productos en Protección personal; contador "1 / 7"; CLS 0 y sin desborde.

**Archivos:** `src/lib/contenido.ts`, `src/lib/catalogo.ts`, `next.config.ts`, `src/components/catalogo/GaleriaProducto.tsx` (y comentarios en `CarruselCategorias` y `Categorias`), `public/catalogo/` (18 fotos), `CLAUDE.md`, `docs/`.

**Conceptos aprendidos:**
- *Redirección 308:* le dice al navegador y a Google "esta página se mudó para siempre a esta otra dirección". Así los enlaces viejos no se rompen.
- *Renglón reservado:* el texto "Imagen de referencia" siempre ocupa su espacio (vacío o lleno), para que la página no salte al cambiar de foto.

**Pendientes / notas:** `TODO(contenido)` de los 12 productos; confirmar si el overol nuevo es el mismo "Overol con Reflectivos"; lubricantes y stickers siguen sin productos (marcador "Pídenos cotización"); las vistas extra están en `_fuentes/fotos-nuevas/recortes/` y algunas espaldas necesitan retoque.

## 2026-11-12 — Contacto, sedes por ciudad, sin barra de anuncio, sin clientes/reseñas, formulario sin NIT y WhatsApp en verde (Sebastián con Claude Code)
**Corrección pedida a mitad de la tarea (commits nuevos en la misma rama):** Fesapy **sí tiene sedes** en Madrid (Cundinamarca), Bogotá y Villavicencio. El pie dice "Sedes: Madrid (Cundinamarca), Bogotá y Villavicencio", sin direcciones ni mapas (la línea "Dirección" se eliminó); también `/nosotros`, la política de datos y las descripciones. Además: se quitó la sección **Clientes y reseñas** de la home (solo tenía marcadores) y el formulario de cotización **ya no pide NIT** (campo, validación, mensaje de WhatsApp/correo, mensaje prellenado y política). Lo que dice abajo "sin sede física" quedó reemplazado por esto. También se actualizó la experiencia a **"4 años en el mercado"** (pie y `/nosotros`; antes "Más de 4 años de experiencia").
**Qué se hizo:** (rama `chore/contacto-redes-sin-sede`, un commit por punto)
1. **Primera versión: "sin sede física"** (corregida después, ver arriba): se quitaron la línea "Dirección" y los TODO de dirección del pie y de la política de datos. Los datos de contacto quedan en un solo lugar (`src/lib/contenido.ts`): horario "Todos los días, 7:00 a. m. a 8:00 p. m.", Instagram y Facebook reales sin parámetros de rastreo, correo `asistente.fesapy@gmail.com` y "Sitio web: www.fesapy.tech" (solo como enlace).
2. **Redes con ícono:** componente nuevo `RedesSociales` (íconos SVG en línea, 44 px, `aria-label` "Instagram de Fesapy (se abre en otra pestaña)") en el pie, en `/cotizacion` (bloque "¿Prefieres escribirnos directo?") y en `/nosotros` ("Cómo te atendemos").
3. **Facebook sin redirección:** el enlace corto `facebook.com/share/…` redirigía agregando `?rdid=…`; se usa la dirección final `facebook.com/fesapy.distribuciones/`.
4. **Se quitó la barra de anuncio** de arriba ("Cotiza por WhatsApp y te respondemos pronto"). El encabezado queda arriba del todo, sin hueco.
5. **WhatsApp en verde oficial:** botón del encabezado verde `#25D366` con texto e ícono negro (hover `#1FB855`); burbuja flotante verde con el logo blanco, sin borde. Logo oficial de WhatsApp (Simple Icons, CC0) en un solo componente (`IconoWhatsApp`) que usan todos los botones de WhatsApp.
- **Verificado en Edge real** (1280 y 390 px, clics de mouse): clic en botón y burbuja de WhatsApp (abren `wa.me` con el mensaje), en Instagram, Facebook, sitio web y correo del pie, de `/cotizacion` y de `/nosotros` (URL final sin parámetros de rastreo); ninguna página muestra sede, dirección ni mapa; CLS 0 y sin desborde horizontal en inicio, `/cotizacion`, `/nosotros`, `/politica-de-datos` y `/productos`.

**Archivos:** `src/lib/contenido.ts`, `src/components/sitio/` (`PiePagina`, `RedesSociales` nuevo, `Encabezado`, `WhatsAppFlotante`, `AnuncioBarra` borrado), `src/components/ui/` (`iconos`, `Boton`), `src/components/inicio/Ventajas.tsx`, `src/app/globals.css`, `src/app/(sitio)/` (`layout`, `page`, `cotizacion`, `nosotros`, `politica-de-datos`), `CLAUDE.md`, `docs/`.

**Conceptos aprendidos:**
- *Parámetros de rastreo:* lo que va después de `?` en un enlace compartido (`?igsh=`, `?rdid=`, `utm_…`) sirve para que la red sepa de dónde vino la visita. Para enlazar no hace falta: se usa la dirección limpia.
- *Contraste del verde de WhatsApp:* blanco sobre `#25D366` da ≈ 2:1 (no sirve para texto); negro da ≈ 10:1. Por eso el botón con texto lleva letras negras y solo la burbuja (sin texto, con `aria-label`) lleva el logo blanco.
- *Una sola fuente de datos:* el horario se escribe una vez en `contenido.ts` y lo leen el pie, `/cotizacion`, `/nosotros` y "Ventajas".

**Pendientes / notas:**
- **No hay JSON-LD** en el sitio (nunca se creó `LocalBusiness`), así que no había nada que pasar a `Organization`. Queda en el PLAN para la tarea de SEO, con `areaServed`: Colombia y las tres ciudades.
- `TODO(dominio)`: `www.fesapy.tech` solo es enlace; `metadataBase` y canónicos se agregan cuando el dominio esté conectado en Vercel.
- `TODO(contenido)`: razón social, NIT y domicilio según el RUT (política de datos); tiempo de respuesta (Ventajas).

## 2026-11-10 — Pulir movimiento y experiencia (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/pulir-movimiento-y-experiencia`, un commit por punto + un arreglo encontrado al probar)
1. **Accesibilidad base:** un solo anillo de foco para todo el sitio (`:focus-visible` en `globals.css`: franja negra por dentro y línea dorada por fuera, se ve sobre crema, blanco y negro); `aria-current="page"` y subrayado fijo en el enlace de la página actual; migas con zona táctil de 44 px sin cambiar su aspecto. Revisión de contraste: no se encontró texto dorado sobre crema o blanco (el dorado como texto solo está sobre negro: pie, logo e íconos de "Ventajas"). El enlace "Saltar al contenido" ya existía y se probó con el teclado.
2. **Formulario de cotización:** valida al salir de cada campo y al enviar (no mientras escribe); errores conectados con `aria-invalid` y `aria-describedby`; zona `aria-live` que anuncia errores, "Abriendo…" y el mensaje de gracias; foco al primer error; botones con "Abriendo WhatsApp…" / "Abriendo correo…" que evitan el doble envío sin cambiar de ancho; mensaje de gracias con fundido en un espacio reservado desde el clic.
3. **Carruseles:** el hero se puede deslizar con el dedo o arrastrar con el mouse (*pointer events*), responde a ← → cuando tiene el foco, el punto activo se llena como barra de progreso y se pausa también fuera de pantalla; anuncio accesible solo cuando la persona navega. El carrusel de categorías del celular anuncia "Categoría 2 de 8" y tiene botones anterior/siguiente.
4. **Entradas escalonadas:** `Reveal escalonar` hace que las tarjetas de una grilla aparezcan una tras otra (70 ms), solo la primera vez.
5. **Carga de imágenes:** `ImagenSuave` deja ver el fondo crema mientras carga la foto y la muestra con un fundido de 300 ms; `sizes` ajustados al ancho real; `preload` solo en la primera foto del hero.
6. **Menú del celular:** botón de hamburguesa (menos de 1024 px) con panel que abre en 200 ms; se cierra con Escape, tocando fuera, al navegar y al agrandar la ventana; bloquea el scroll del fondo y el foco no se escapa; al cerrar vuelve al botón.
- **Arreglos encontrados probando con clics reales:** (a) si un mensaje de error aparecía o desaparecía al salir de un campo con el mouse, el formulario se movía entre presionar y soltar y **el clic se perdía** (la casilla de autorización no se marcaba); (b) `/cotizacion` tenía CLS 0,0013 porque el "Cargando formulario…" era más bajo que el formulario.
- **Verificado en Edge real** (1280, 768 y 390 px, con mouse, toques y teclado): lint, build y `npm audit` sin errores; clic en tarjetas de categoría y producto (foto y botón "Cotizar"); flechas, puntos, arrastre, deslizar y teclado del hero; menú del celular (Escape, tocar fuera, enlaces, Tab/Shift+Tab); formulario con errores y con éxito (WhatsApp y correo); `prefers-reduced-motion` (sin avance automático ni animaciones); **CLS 0** en la home, `/productos`, una categoría y `/cotizacion`, a 1280 y a 390 px.

**Archivos:** `src/app/globals.css`, `src/app/(sitio)/cotizacion/page.tsx`, `src/components/sitio/` (`Encabezado`, `EnlacesMenu` y `MenuMovil` nuevos, `CabeceraPegajosa`, `Logo`, `PiePagina`, `WhatsAppFlotante`), `src/components/cotizacion/FormularioCotizacion.tsx`, `src/components/inicio/` (`HeroCarrusel`, `Categorias`, `Problemas`, `Ventajas`), `src/components/catalogo/` (`CarruselCategorias`, `TarjetaCategoria`, `TarjetaProducto`, `GaleriaProducto`, `ChipsCategorias`, `Migas`), `src/components/ui/` (`Reveal`, `ImagenSuave` nuevo, `Boton`), `src/lib/menu.ts` (nuevo), páginas de producto y `/nosotros` (solo clases de foco), `CLAUDE.md`, `docs/`.

**Conceptos aprendidos:**
- *`:focus-visible`:* el navegador lo activa cuando se navega con el teclado y no al hacer clic con el mouse. Una sola regla global da a todo el sitio el mismo foco; va fuera de las capas de Tailwind para ganarles.
- *Pointer events:* un mismo tipo de evento sirve para dedo, mouse y lápiz. Con `touch-action: pan-y` el navegador sigue haciendo el scroll vertical y nos deja el movimiento horizontal para "deslizar".
- *La animación como reloj:* la barra de progreso del hero es una animación de CSS de 5 s; cuando termina (`animationend`) pasa la foto. Al pausar (`animation-play-state: paused`) se detiene donde iba.
- *`aria-live`:* una zona invisible que el lector de pantalla lee cuando cambia su texto. Se usa para avisar lo que no se ve (errores, "Abriendo…") y se deja callada en el avance automático para no interrumpir.
- *Trampa de foco:* mientras el menú está abierto, Tab y Shift+Tab dan vueltas solo entre sus elementos, para que quien usa teclado no termine en el contenido tapado.
- *Un clic son dos momentos:* presionar y soltar. Si algo mueve el diseño entre los dos (por ejemplo, un mensaje de error que aparece), el clic cae en otro lugar. Por eso la validación al salir espera a que termine el clic.
- *`aria-disabled` en vez de `disabled`:* un botón `disabled` pierde el foco del teclado; con `aria-disabled` se queda donde está y simplemente no hace nada.

**Pendientes / notas:**
- No se hicieron transiciones entre páginas ni animaciones en el detalle de producto (ver `DECISIONES.md`).
- Las capturas de las pruebas quedaron en el computador de Sebastián (GitHub no permite adjuntar imágenes a un PR desde la terminal).
- En esta bitácora hay una línea suelta ` feat/categoria-seguridad-vial` debajo de esta entrada (resto de una fusión anterior); no se tocó.

---

 feat/categoria-seguridad-vial
## 2026-11-09 — Catálogo del portafolio, carruseles y animaciones (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/catalogo-carruseles`, 4 commits: catálogo, carrusel del hero, animaciones y carrusel móvil)
- **Catálogo (sin base de datos):** `src/lib/catalogo.ts` con los **30 productos** del portafolio de Fesapy (PDF de 40 páginas), transcritos tal cual (descripciones, características, diferenciadores y normas; el verificador por script confirmó 232 de 238 textos literalmente en el PDF y los otros 6 son listas internas que se unieron con ";" y dos líneas de normas que se combinaron). Páginas estáticas: `/productos` (chips + 8 categorías con portada), `/productos/<categoria>` y `/productos/<categoria>/<producto>` (galería, referencias, normas, relacionados, migas). Categorías sin productos en el portafolio (botiquines, stickers, lubricantes) dicen "Pídenos cotización de esta categoría". `/cotizacion?categoria=&producto=` valida ambos y escribe "Quiero cotizar: <producto>" (editable).
- **62 fotos** extraídas del PDF con un script propio (Python + Pillow, sin instalar nada): se unieron foto + máscara de transparencia, se descartaron sombras, fondos, logos y sellos de normas, y se optimizaron a WebP: **0,99 MB en total**, la más pesada 86 KB. El PDF y los scripts quedan en `_fuentes/` (ignorada por Git).
- **Carrusel del hero** (`HeroCarrusel.tsx`): una imagen que cambia cada 5 s con fundido de 700 ms, puntos, flechas y botón de pausa; se pausa con mouse, foco y pestaña oculta; con `prefers-reduced-motion` no cambia sola.
- **Animaciones discretas:** aparición al hacer scroll (`Reveal`), hover de tarjetas, presión de botones, subrayado del menú, sombra del encabezado y entrada del botón flotante. Solo `opacity`/`transform` (CLS 0) y todo se apaga con `prefers-reduced-motion`.
- **Carrusel de categorías en celular:** `scroll-snap` con contador "2 / 8" y puntos; grilla desde 768 px. Toda la tarjeta es clicable.
- Pie y `/nosotros` con la razón social, años de experiencia, usuario de redes y sitio actual del portafolio. `CLAUDE.md`, `PLAN.md`, `DECISIONES.md` y `CREDITOS-IMAGENES.md` actualizados.
- **Verificado en Edge real** (1280, 768 y 390 px): lint, build y `npm audit` sin errores; rastreo de 83 páginas y 67 imágenes sin enlaces ni fotos rotas; hero rotando, pausando y con reducción de movimiento; carrusel móvil con gestos táctiles y teclado; sin desborde horizontal de la página; CLS 0.

**Archivos:** `src/lib/catalogo.ts`, `src/lib/contenido.ts`, `public/catalogo/` (62 fotos), `src/app/(sitio)/productos/` (3 páginas), `src/app/(sitio)/cotizacion/page.tsx`, `src/components/catalogo/`, `src/components/inicio/` (`HeroCarrusel`, `Categorias`, secciones con `Reveal`), `src/components/ui/` (`Reveal`, `Boton`), `src/components/sitio/` (`CabeceraPegajosa`, `Encabezado`, `PiePagina`, `WhatsAppFlotante`), `src/app/globals.css`, `.gitignore`, `CLAUDE.md`, `docs/`.

**Conceptos aprendidos:**
- *Enlace estirado (stretched link):* un `::after` absoluto que cubre toda la tarjeta hace clicable la tarjeta sin poner un enlace dentro de otro. **Trampa que encontramos probando:** si ese enlace lleva `transform` o `scale` (aunque sea solo al presionar), se convierte en el contenedor de su `::after`, este se encoge al tamaño del botón y el clic se pierde. Por eso los enlaces estirados no llevan la presión al clic.
- *`scroll-snap`:* CSS que hace que, al soltar el dedo, el desplazamiento se "pegue" a una tarjeta. No necesita JavaScript.
- *`prefers-reduced-motion`:* preferencia del sistema de personas a quienes el movimiento les molesta o marea; se respeta con CSS y con `matchMedia`.
- *Atributo en vez de estado:* `Reveal` y la sombra del encabezado cambian un atributo del elemento directamente (no `useState`) para no repintar componentes en cada scroll.
- *Cache Components y rutas dinámicas:* `generateStaticParams` debe devolver al menos un valor y `dynamicParams` no existe. La primera visita a una URL inventada responde 200 (con "404" y `noindex`) y las siguientes 404.
- *Probar de verdad:* medir con un navegador real (clics, gestos y `elementsFromPoint`) encontró un error que ni el lint ni el build ven.

**Pendientes / notas:**
- **Confirmar con Fesapy** que puede usar las fotos del portafolio en la web (algunas muestran marcas como Kondor, SAGA, Westland, MSA, 3M o INSAFE) y pedir los originales: la mayoría mide 200–400 px de ancho.
- `TODO(contenido)`: qué referencia es cada foto en Botas Westland, Bota alta soldador y Guantes; confirmar los enlaces de Instagram/Facebook, NIT, dirección y horario; posible error de tipeo del PDF en `ANSI/ASSEA10.32-2012`; el título de la eslinga IN 8040-R repite el de la 8020-1.
- El portafolio tiene 3 fichas de eslingas (la lista inicial pedía 2): se agregó la de IN 8020 / 8020-R / 8020-1.

---

## 2026-11-09 — Categoría "Señalización y seguridad vial" (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/categoria-seguridad-vial`) Fesapy también vende conos y productos de ese tipo.
- La categoría "Señalización y letreros" pasó a **"Señalización y seguridad vial"** (slug `senalizacion-y-seguridad-vial`) y su descripción menciona letreros y señales, conos, cintas de demarcación, barreras y delineadores. Siguen siendo **8 categorías**.
- Como las categorías viven en un solo lugar (`src/lib/contenido.ts`), el cambio llegó solo a la home, a `/productos`, a la lista del formulario de `/cotizacion` y a la preselección por `?categoria=`. Un slug viejo (`senalizacion`) en la dirección se ignora sin error.
- Textos ajustados: metadata de `/productos`, `/nosotros`, "Problemas que resolvemos", `CLAUDE.md` y `docs/BRIEF.md`.
- Nueva frase con botón al final de las categorías (home y `/productos`): "¿No ves lo que buscas? Cuéntanos qué necesitas y te cotizamos." → `/cotizacion`. No se afirma que haya de todo ni se prometen plazos o inventario.
- Verificado en el navegador a 1280 y 390 px: 8 categorías en la lista, los 8 enlaces de la home preseleccionan bien, el slug viejo se ignora, sin desborde; lint, build y `npm audit` sin errores.

**Archivos:** `src/lib/contenido.ts`, `src/components/inicio/Categorias.tsx`, `src/components/inicio/Problemas.tsx`, `src/app/(sitio)/productos/page.tsx`, `src/app/(sitio)/nosotros/page.tsx`, `CLAUDE.md`, `docs/BRIEF.md`, `docs/BITACORA.md`, `docs/DECISIONES.md`.

**Conceptos aprendidos:**
- *Una sola fuente de datos:* al definir las categorías en un archivo y leerlas desde todas partes, renombrar una es cambiar una línea y no se pueden quedar enlaces con el nombre viejo.
- *Slug:* el nombre corto de una categoría que viaja en la dirección (`?categoria=...`). Si cambia, los enlaces guardados con el viejo dejan de coincidir: aquí simplemente no preseleccionan nada.

**Pendientes / notas:** `TODO(contenido)`: confirmar con Fesapy qué otros productos de seguridad vial venden (solo se mencionan los ejemplos dados: conos, cintas de demarcación, barreras y delineadores) y fotos de la categoría. `PLAN.md` no se tocó.

## 2026-11-09 — Quitar todo lo de base de datos (Sebastián con Claude Code)
**Qué se hizo:** (rama `chore/quitar-base-de-datos`, desde `main`) Cambio de rumbo: se cancela Neon y se descartan base de datos, panel y login.
- **Borrado:** carpeta `prisma/`, `src/lib/prisma.ts`, `src/lib/env.ts` y `src/lib/env.client.ts`. Antes de borrar se comprobó con grep que solo `prisma.ts` importaba `env.ts` y que nadie importaba `env.client.ts`. No existían `dal/`, `cripto.ts`, `limite.ts`, `antibots.ts`, `auth.ts`, `permisos.ts`, `auditoria.ts`, `proxy.ts`, `admin/` ni `api/`.
- **`package.json`:** se quitaron `prisma`, `@prisma/client`, los scripts `db:*`, el `postinstall` de Prisma y el `overrides` de `deepmerge-ts`. `package-lock.json` perdió 35 paquetes y no cambió ninguna versión ni se agregó nada. Se conservó `zod` (lo usa `/cotizacion`) y `@tailwindcss/turbopack` (lo usa `next.config.ts`).
- **Sin variables de entorno:** `.env.example` ahora solo explica cómo agregar una; el sitio ya no necesita ninguna y el build no puede fallar en Vercel por una variable faltante.
- **ESLint:** se quitaron las reglas de `$queryRawUnsafe` y `$executeRawUnsafe`; se mantiene la que prohíbe `process.env` (solo `next.config.ts`).
- **CI y Dependabot:** la CI conserva lint, build, `npm audit` y gitleaks (no tenía pasos de Prisma); `dependabot.yml` ya no ignora Prisma.
- **Docs:** `CLAUDE.md` (stack, estructura y reglas de seguridad), `ARQUITECTURA-Y-SEGURIDAD.md` (reescrito: de 451 a unas 150 líneas), `PLAN.md` (Días 2–7 marcados como reemplazados + plan nuevo breve), `COLABORACION.md`, `BRIEF.md`, README y `DECISIONES.md` (decisión nueva con porqué y alternativas descartadas).
- **El aspecto del sitio no cambió:** se comparó pixel por pixel contra `main` en las 6 páginas a 1280 y 390 px.
- Verificado: lint, build y `npm audit` sin errores, también en un clon limpio sin ningún `.env` (como Vercel); grep sin rastros de Prisma, Neon ni las variables viejas fuera del historial.

**Archivos:** `prisma/` (borrada), `src/lib/prisma.ts`, `src/lib/env.ts`, `src/lib/env.client.ts` (borrados), `package.json`, `package-lock.json`, `.env.example`, `eslint.config.mjs`, `next.config.ts` (solo comentarios), `.github/dependabot.yml`, `.github/workflows/ci.yml` (solo un comentario), `README.md`, `CLAUDE.md`, `docs/ARQUITECTURA-Y-SEGURIDAD.md`, `docs/PLAN.md`, `docs/COLABORACION.md`, `docs/BRIEF.md`, `docs/DECISIONES.md`, `docs/BITACORA.md`.

**Conceptos aprendidos:**
- *Dependencia "de pares" (peer):* `@prisma/client` pedía a `prisma`; por eso `npm audit --omit=dev` lo contaba como de producción. Al quitar los dos desaparece también el parche (`overrides`) que lo arreglaba.
- *Lockfile:* quitar paquetes con `npm install` solo borra líneas; si aparecieran versiones nuevas, algo salió mal. Se revisó que solo hubo remociones.
- *`postinstall`:* un script que npm corre solo al instalar. Si se deja uno que llama a una herramienta que ya no está (`prisma generate`), `npm ci` falla; por eso se quitó antes de reinstalar.
- *Variables obligatorias y el build:* un archivo que exige variables y que se importa desde una página hace fallar el build en Vercel si faltan. Sin variables, esa clase de error desaparece.

**Pendientes / notas:**
- A mano: borrar el proyecto de Neon, quitar las variables de Vercel, borrar las claves guardadas y los `.env.local`.
- El PR #7 (lista de pendientes para Paula) queda desactualizado y va a chocar con este (mismos documentos): hay que rehacerlo o ajustarlo después de fusionar este.
- Las entradas antiguas de `BITACORA.md` y las decisiones antiguas de `DECISIONES.md` mencionan Prisma y Neon a propósito: son historial. main

---

## 2026-11-09 — Home estilo Dwork y página de cotización (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/home-estilo-dwork`) Cambio de rumbo: sin base de datos, catálogo, login ni panel. El sitio es WhatsApp + un formulario de cotización que NO guarda datos. Prioridad: escritorio primero, celular después.
- **Home rehecha** con la estructura de referencia de dwork.com.co (solo el orden de las secciones; textos, imágenes y nombre son de Fesapy): barra de anuncio, encabezado con menú (Inicio, Productos, Personalización, Nosotros, Cotización) y botón de WhatsApp, hero con 2 botones y 4 beneficios, bloque dorado "Solicita tu cotización", 3 ventajas, 6 "problemas que resolvemos", las 8 categorías con botón "Cotizar" (→ `/cotizacion?categoria=<slug>`), clientes y reseñas (con `TODO(contenido)`), pie con sede única de Madrid.
- **`/cotizacion`:** formulario con Zod en el navegador. Dos botones: "Enviar por WhatsApp" (abre `wa.me` con el mensaje) y "Enviar por correo" (abre `mailto:`). No hay Server Actions, base de datos ni almacenamiento. Casilla Habeas Data obligatoria y sin marcar.
- **Páginas cortas:** `/productos` (solo categorías, sin precios), `/personalizacion`, `/nosotros` y `/politica-de-datos` (borrador de la Ley 1581 de 2012, a revisar por la empresa). Ningún enlace del menú queda roto.
- **Marco común** en `src/app/(sitio)/layout.tsx`: barra, encabezado, pie, botón flotante de WhatsApp y enlace "Saltar al contenido". Títulos con plantilla ("Productos — Fesapy Distribuciones").
- **Datos centralizados** en `src/lib/contenido.ts` (categorías, sede, redes, datos legales). `CLAUDE.md`: se corrigió la última mención a varias sedes.
- Sin paquetes nuevos y sin tocar `next.config.ts` (la CSP no bloquea nada).
- Verificado: lint, build y `npm audit` sin errores; `/cotizacion` sale como *Partial Prerender* y las demás páginas como estáticas; en un navegador real (Edge): un solo `h1` por página, sin desborde horizontal a 390, 768 y 1280 px, enlaces externos con `noopener noreferrer`, botones de 44 px o más, la validación rechaza lo inválido, ignora categorías inventadas en la URL y el intento de meter saltos de línea (`Bcc:`) en el asunto del correo queda en una sola línea.

**Archivos:** `src/app/(sitio)/` (`layout.tsx`, `page.tsx`, `cotizacion/`, `productos/`, `personalizacion/`, `nosotros/`, `politica-de-datos/`), `src/app/layout.tsx`, `src/components/` (`inicio/`, `sitio/`, `ui/`, `cotizacion/FormularioCotizacion.tsx`), `src/lib/` (`contenido.ts`, `sanitizar.ts`, `correo.ts`, `mensajeCotizacion.ts`, `validaciones/cotizacion.ts`), `CLAUDE.md`, `docs/BITACORA.md`, `docs/DECISIONES.md`.

**Conceptos aprendidos:**
- *Grupo de rutas `(sitio)`:* la carpeta con paréntesis agrupa páginas que comparten un `layout.tsx` sin cambiar la dirección (`/nosotros`, no `/sitio/nosotros`).
- *`searchParams` y `<Suspense>`:* leer `?categoria=` depende de cada visita; con `cacheComponents` esa parte se envuelve en `<Suspense>` y el resto de la página se prepara de antemano (*Partial Prerender*).
- *Validar en el navegador no es seguridad:* sirve para ayudar a quien escribe. Como aquí no se guarda nada, el riesgo es bajo; si algún día se guardan datos, hay que repetir la validación en el servidor.
- *Inyección de cabeceras en `mailto:`:* un salto de línea en el asunto podría colar otras cabeceras de correo; por eso el asunto se limpia y va en una sola línea.
- *Mensajes de error accesibles:* `aria-invalid`, `aria-describedby` y llevar el foco al primer campo con error ayudan a quien usa lector de pantalla o teclado.

**Pendientes / notas:** (lista de `TODO(contenido)` en el PR) dirección y horario de la sede, Instagram y Facebook, razón social y NIT para la política de datos, plazo de conservación, logos y reseñas de clientes, fotos por categoría, historia y año de fundación, tiempos y mínimos de personalización. La limpieza de Prisma/Neon va en otra rama (`chore/quitar-base-de-datos`); `PLAN.md` no se tocó aquí.

---

## 2026-11-01 — Página de inicio simple (Sebastián con Claude Code)
**Qué se hizo:** (rama `feat/pagina-inicio`)
- Colores: `--dorado: #E8B53E` (del logo) reemplaza a `--amarillo`, y se agregó `--crema: #F5F4F0`. Se actualizaron `CLAUDE.md` (colores, nombre "Fesapy Distribuciones", una sola sede) y `BRIEF.md`.
- `src/lib/contenido.ts` (nombre, lema, ciudad; WhatsApp y correo como `TODO(contenido)`) y `src/lib/whatsapp.ts` (enlace `wa.me` con mensaje prellenado y `encodeURIComponent`).
- Página de inicio sin menú: encabezado negro con logo y botón dorado, portada crema con collage 2x2, "Lo que ofrecemos" (4 puntos), "Sectores que atendemos" (3 tarjetas), franja dorada, pie de página y botón flotante de WhatsApp con `aria-label`.
- 4 fotos de referencia de Pexels optimizadas en `public/referencia/` y `docs/CREDITOS-IMAGENES.md`.
- Metadata de la página (título y descripción); `lang="es-CO"` ya estaba.
- Verificado: lint y build sin errores, página estática, un solo `h1`, enlaces con `noopener noreferrer`, CSP sin cambios, capturas en celular y escritorio.

**Archivos:** `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/lib/contenido.ts`, `src/lib/whatsapp.ts`, `src/components/ui/` (BotonWhatsApp, iconos), `src/components/sitio/` (Encabezado, Logo, PiePagina, WhatsAppFlotante), `src/components/inicio/` (Portada, CollageFotos, LoQueOfrecemos, Sectores, FranjaCotizar), `public/marca/`, `public/referencia/`, `CLAUDE.md`, `docs/BRIEF.md`, `docs/CREDITOS-IMAGENES.md`, `docs/PLAN.md`, `docs/DECISIONES.md`.

**Conceptos aprendidos:**
- *`encodeURIComponent`:* convierte espacios, tildes y saltos de línea en códigos que una URL acepta (`%20`, `%0A`). Sin eso el mensaje de WhatsApp llega cortado.
- *`rel="noopener noreferrer"`:* la pestaña que se abre no puede controlar nuestra página ni saber de dónde venía.
- *Importación estática de imágenes:* `import foto from ".../foto.webp"` le dice a Next.js el tamaño exacto; reserva el espacio y la página no "salta" al cargar.
- *`sizes` en `next/image`:* le dice al navegador qué tan grande se verá la foto para que descargue la versión justa, no la gigante.
- *Contraste AA:* el texto debe tener al menos 4,5:1 con su fondo para leerse bien. Por eso el dorado nunca va como texto sobre blanco.
- *Mobile first:* las clases sin prefijo son para celular; `sm:` y `lg:` cambian el diseño en pantallas más grandes.

**Pendientes / notas:**
- Datos de contacto agregados el mismo día en `src/lib/contenido.ts`: WhatsApp `573123329422` (en el pie de página: +57 312 332 9422) y correo `asistente.fesapy@gmail.com`.
- Reemplazar las fotos de referencia por fotos propias (sobre todo un overol con logo bordado) y conseguir el logo en SVG o PNG transparente.
- `PLAN.md` todavía menciona 3 sedes en la tarea de contacto del Día 4; ajustar cuando se replanifique.

---

## 2026-11-01 — Día 1: base de datos en Neon y primera migración (Sebastián con Claude Code)
**Qué se hizo:** (rama `chore/primera-migracion`)
- `env.local.txt` (creado con el Bloc de notas) se renombró a `.env.local`: con el nombre anterior Git no lo ignoraba y Prisma/Next.js no lo leían.
- Scripts `npm run db:migrar`, `db:estado` y `db:studio`, que cargan `.env.local` (la CLI de Prisma solo lee `.env`).
- Primera migración `20261101153708_inicial` aplicada en la rama `production` de Neon: 2 enums, 6 tablas, 7 índices y la relación Producto → Categoria.
- Rol `fesapy_app` creado **con SQL** (no por la consola, que lo haría miembro de `neon_superuser`), con solo SELECT/INSERT/UPDATE/DELETE, permisos por defecto para tablas futuras y sin acceso a `_prisma_migrations`.
- Rama `development` creada desde `production`, con contraseñas propias para `fesapy_app` y `neondb_owner`.
- `.env.local` apunta a `development`: `DATABASE_URL` con `fesapy_app` (pooled) y `DIRECT_URL` con `neondb_owner` (directa), ambas con `sslmode=require`; secretos generados con Node; llaves de prueba de Turnstile.
- Verificado: `env.ts` acepta `.env.local`; `development` tiene la migración; `fesapy_app` lee las 6 tablas pero no puede crear, borrar, alterar ni vaciar tablas, leer `_prisma_migrations` ni crear roles (prueba con ROLLBACK, sin tocar datos); Prisma Studio muestra las tablas.
- Se restauraron en `PLAN.md` las marcas `[x]` y la tarea de cookies que un commit anterior había revertido.

**Archivos:** `package.json`, `prisma/migrations/`, `CLAUDE.md`, `.env.example`, `docs/ARQUITECTURA-Y-SEGURIDAD.md`, `docs/COLABORACION.md`, `docs/DECISIONES.md`, `docs/PLAN.md`.

**Conceptos aprendidos:**
- *Migración:* archivo SQL versionado que lleva la base de "como está" a "como dice el esquema". Se sube a Git; `_prisma_migrations` registra cuáles ya se aplicaron.
- *Rama de Neon:* copia instantánea de la base para probar sin tocar producción.
- *Mínimo privilegio en la base:* la app usa un rol que solo maneja datos; la estructura solo la cambia el dueño.
- *Transacción y ROLLBACK:* agrupa cambios y permite deshacerlos todos; así se probó el bloqueo de `DROP TABLE` sin riesgo.
- *Llave por base de datos:* quien comparte una base debe compartir la llave de cifrado, o no podrá leer lo que cifraron los demás.

**Pendientes / notas:**
- Paula: conectar Vercel y cargar variables (Production → `production`, Preview → `development`) según DECISIONES 2026-11-01; activar Deployment Protection.
- Compartir con Paula, por Bitwarden, las contraseñas de `fesapy_app` y las llaves de `development`.
- Guardar la `DIRECT_URL` de `production` en el gestor de contraseñas (para `migrate deploy` futuros).
- Turnstile real en Production antes de publicar el formulario (Día 4).

---

## 2026-10-26 — Día 1: seguridad base (Sebastián con Claude Code)
**Qué se hizo:** (rama `chore/seguridad-base`)
- Commit de los documentos nuevos: `CLAUDE.md` de Fesapy y plan de seguridad ampliado.
- Esquema Prisma (sin migrar): `Cotizacion` con `nitCifrado`, `correoCifrado`, `correoHash`, `telefonoCifrado` y `politicaVersion`; `IntentoEnvio` reemplazado por `IntentoLimitado` (enum `AccionLimitada`: COTIZACION | LOGIN, `clave` HMAC).
- `src/lib/env.ts`: única lectura de `process.env` en el servidor, validada con Zod, con `import "server-only"`. Los errores muestran solo nombres de variables, nunca valores. `src/lib/env.client.ts` solo con `NEXT_PUBLIC_TURNSTILE_SITE_KEY`. `prisma.ts` usa `env.DATABASE_URL` y tiene `server-only`.
- ESLint prohíbe `process.env` fuera de los archivos de entorno y `$queryRawUnsafe` / `$executeRawUnsafe`.
- `next.config.ts`: HSTS sin `preload`, `Cross-Origin-Opener-Policy: same-origin`, Permissions-Policy con `payment=()` y `usb=()`.
- `.npmrc` con `save-exact=true` y todas las versiones de `package.json` exactas.
- `.env.example` con `DATA_ENCRYPTION_KEY`, `IP_HASH_SECRET`, `TURNSTILE_SECRET_KEY` y `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, y cómo generar cada una.
- `.github/dependabot.yml` (npm y Actions, semanal, agrupado) y `.github/workflows/ci.yml` (`npm ci` → lint → build → `npm audit --audit-level=high --omit=dev` + gitleaks), con las acciones fijadas por SHA.
- `npm audit` encontró 3 vulnerabilidades altas en `deepmerge-ts` (vía Prisma 6) → override a 8.0.2 (ver DECISIONES).
- Verificado: build, lint y `npm audit` (completo y de producción) sin errores; gitleaks 8.30.1 sobre todo el historial sin hallazgos; un componente cliente que importa `env.ts` rompe el build; ESLint detecta `process.env` y `$queryRawUnsafe`; `env.ts` rechaza variables faltantes o mal formadas sin mostrar valores.

**Archivos:** `prisma/schema.prisma`, `src/lib/env.ts`, `src/lib/env.client.ts`, `src/lib/prisma.ts`, `eslint.config.mjs`, `next.config.ts`, `.npmrc`, `package.json`, `package-lock.json`, `.env.example`, `.github/dependabot.yml`, `.github/workflows/ci.yml`, `docs/PLAN.md`, `docs/DECISIONES.md`.

**Conceptos aprendidos:**
- *Cifrado vs. hash:* lo cifrado se puede descifrar con la llave (correo, teléfono); un hash/HMAC no se revierte, pero sirve para comparar y buscar (`correoHash`).
- *HMAC:* un hash que además usa un secreto. Sin el secreto nadie puede calcularlo, así que no se puede "adivinar" una IP probando todas.
- *`server-only`:* marca un archivo como exclusivo del servidor; si llega al navegador, el build falla.
- *Versiones exactas y lockfile:* todos instalan exactamente lo mismo; las actualizaciones son PRs deliberados (Dependabot).
- *CI:* revisión automática en cada PR; si falla, no se fusiona.
- *Override de npm:* fuerza la versión de una sub-dependencia sin cambiar el paquete que la trae.
- *Fijar acciones por SHA:* la etiqueta `v7` se puede mover; el SHA identifica un código exacto.

**Pendientes / notas:**
- La CI corre por primera vez al subir el repo a GitHub: revisar que quede en verde.
- Instalar gitleaks en cada computador: `winget install Gitleaks.Gitleaks` (opcional: como pre-commit local).
- Generar los secretos locales (`AUTH_SECRET`, `DATA_ENCRYPTION_KEY`, `IP_HASH_SECRET`) y guardar `DATA_ENCRYPTION_KEY` de Production en un gestor de contraseñas.
- ⚠️ Colores: `CLAUDE.md` define `--amarillo: #FFC400` y `--gris: #F4F4F4`, pero `globals.css` tiene `#ffd100` y `#4a4a4a` (gris para texto). Decidir cuál queda y alinear en otra tarea.
- Quitar el override de `deepmerge-ts` al migrar a Prisma 7.

---

## 2026-10-26 — Día 1: base del proyecto (Sebastián con Claude Code)
**Qué se hizo:**
- Proyecto Next.js **16.4.3** (React 19.3, Tailwind v4, ESLint, App Router, `src/`), creado en una carpeta temporal y movido aquí sin tocar `CLAUDE.md` ni `docs/`.
- `tsconfig.json` con `"strict": true` (ya venía activado).
- Prisma 6.19.3 + Zod 4. Esquema `prisma/schema.prisma` con Categoria, Producto, Cliente, Testimonio, Cotizacion (con `aceptaDatosEn`) e IntentoEnvio (`ipHash`). Sin tablas de Auth.js. **No se corrieron migraciones** (aún no hay base de datos).
- `src/lib/prisma.ts`: cliente único (singleton) para no agotar conexiones en desarrollo.
- Script `postinstall: prisma generate` para que Vercel siempre genere el cliente.
- `.env.example` con nombres y comentarios, sin valores. `.gitignore` ignora `.env*` excepto `.env.example`.
- Tokens `--amarillo`, `--negro`, `--gris` (+ `--blanco`) en `globals.css` con `@theme`; fuentes Barlow y Barlow Condensed con `next/font/google`; página provisional "Fesapy — sitio en construcción" en negro y amarillo.
- Cabeceras de seguridad en `next.config.ts` (HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, CSP básica) y se quitó `X-Powered-By`.
- `.gitattributes` (finales de línea LF) y README en español.
- Verificado: `npm run build` y `npm run lint` sin errores; cabeceras presentes con `next start`; fuentes servidas desde el propio sitio.

**Archivos:** `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.gitignore`, `.gitattributes`, `.env.example`, `README.md`, `AGENTS.md`, `prisma/schema.prisma`, `src/lib/prisma.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `docs/PLAN.md`, `docs/DECISIONES.md`.

**Conceptos aprendidos:**
- *ORM (Prisma):* traduce entre TypeScript y la base de datos; evita escribir SQL a mano y con eso la inyección SQL.
- *URL pooled vs. directa (Neon):* la pooled reparte pocas conexiones entre muchas visitas (ideal para Vercel); la directa la usa Prisma para crear tablas (migraciones).
- *Singleton:* una sola instancia compartida de algo, aquí el cliente de la base de datos.
- *Design tokens:* nombres para los colores y fuentes de marca; se cambian en un solo lugar.
- *Cabeceras de seguridad / CSP:* instrucciones al navegador sobre qué puede cargar y ejecutar la página.

**Pendientes / notas:**
- A mano: repo privado en GitHub + colaboradora, 2FA, secret scanning, push protection, Dependabot; base en Neon; conectar Vercel y cargar variables (Production y Preview).
- Primera migración cuando exista Neon: `npx prisma migrate dev --name inicial` (una sola persona).
- Día 7: endurecer la CSP.
- ⚠️ `CLAUDE.md` contiene las instrucciones de **otro proyecto** ("Content Studio"), no de Fesapy. Hay que reemplazarlo por el correcto (en una rama `docs/claude-md`).
- `AGENTS.md` lo genera Next.js 16 para los asistentes de IA: avisa que esta versión de Next.js cambió y que hay que leer la documentación incluida en `node_modules/next/dist/docs/`.
