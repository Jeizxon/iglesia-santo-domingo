# Documentación de Librerías, Animaciones y Recursos Fotográficos (`LIBRERIAS.md`)

**Proyecto:** Sitio Web Institucional y Patrimonial — Iglesia de Santo Domingo de Tunja (Fases 1 y 2)  
**Stack Base:** HTML5 Semántico + CSS3 Nativo Modular (`@layer`) + JavaScript Vanilla (`IntersectionObserver`, `<dialog>`, validación accesible)

---

## 1. Resumen de Dependencias Externas

Con el objetivo de cumplir estrictamente con la separación de responsabilidades (`.html`, `.css`, `.js`), garantizar máximo rendimiento en dispositivos móviles y escritorio, y mantener control total sobre la estética institucional y esquemórfica, **no se utilizó ningún framework de CSS (como Bootstrap o Tailwind) ni librerías pesadas de JavaScript (como jQuery, AOS o GSAP)**.

El único servicio externo invocado en tiempo de ejecución corresponde a **Google Fonts**, acompañado de un catálogo verificado de fotografías reales obtenidas de **Wikimedia Commons** almacenadas localmente en `assets/img/` para evitar bloqueos de red o enlaces rotos.

---

## 2. Librerías / Servicios Externos Utilizados

### 2.1. Google Fonts API (Tipografías Web)

* **Proveedor / CDN:** `https://fonts.googleapis.com` y `https://fonts.gstatic.com`
* **Licencia:** SIL Open Font License 1.1 (Uso libre académico, cultural y de producción).
* **Archivos donde se incluye:** Cabecera (`<head>`) de las 7 páginas (`index.html`, `iglesia.html`, `patrimonio.html`, `galeria.html`, `actualidad.html`, `visita.html`, `museo.html`) y declarada mediante variables en `css/tokens.css`.
* **Familias tipográficas cargadas y justificación exacta de uso:**
  1. **`Cormorant Garamond` (Pesos 500, 600, 700 e itálicas 400/600):**
     * **Para qué se utilizó:** Títulos principales (`h1`, `h2`, `h3`), identidad institucional del encabezado, capitulares editoriales (`.dropcap-paragraph`), citas documentales (`blockquote`) y epigrafía de los componentes esquemórficos.
     * **Justificación de diseño:** Remite directamente a la tradición tipográfica garalda del siglo XVI y a la jerarquía institucional sobria de portales eclesiásticos de referencia (como `vatican.va`).
  2. **`Outfit` (Pesos 300, 400, 500, 600):**
     * **Para qué se utilizó:** Cuerpo de lectura general (`p`, listas), enlaces del menú de navegación común, etiquetas de formularios, controles interactivos y pies de página.
     * **Justificación de diseño:** Sans-serif geométrica-humanista contemporánea con excelente altura de equis (`x-height`) que asegura lectura descansada en párrafos y pantallas móviles.
  3. **`JetBrains Mono` (Pesos 400, 500):**
     * **Para qué se utilizó:** Signaturas catalográficas de las fichas de archivo colonial (`SD-PAT-001`, `SD-TUN-1560`), numeración de folios del códice abierto, coordenadas geográficas (`5°32′07″N 73°22′04″O`), fechas de publicación, créditos de licencia Creative Commons y etiquetas (`[Contenido de ejemplo]`, `Museo virtual próximamente`).

---

## 3. Arquitectura de Animaciones y Scroll Reveal (Nativo sin AOS/GSAP)

Para cumplir con los requisitos de dinamismo visual de la Fase 2 manteniendo una **sobriedad solemne** (duración entre `0.6s` y `0.9s`), se implementó un motor propio y ligero usando **CSS3 (`@keyframes` y transiciones aceleradas por GPU)** junto con la API estándar del navegador **`IntersectionObserver`** en `js/scroll-animations.js`:

1. **Variables de Tiempo y Curva Solemne (`css/tokens.css`):**
   * `--ease-solemn: cubic-bezier(0.22, 1, 0.36, 1)` (desaceleración suave sin rebotes bruscos).
   * `--duration-reveal-text: 0.72s` (dentro del rango `0.6s–0.9s`).
   * `--duration-reveal-image: 0.84s` (dentro del rango `0.6s–0.9s`).
2. **Entrada Escalonada del Hero (`index.html` + `css/components.css`):**
   * Mediante `@keyframes solemnFadeInUp` y las clases `.hero-stagger-1` a `.hero-stagger-4` (retardos de `60ms`, `170ms`, `280ms` y `390ms`), el antetítulo, el título principal, la presentación breve y los botones de piedra tallada emergen con fluidez (`opacity: 0 -> 1`, `translateY(18px) -> 0`).
3. **Scroll Reveal de Fotografías y Bloques (`js/scroll-animations.js` + `css/components.css`):**
   * Los contenedores de texto y tarjetas (`[data-reveal="text"]`) realizan una transición de `opacity: 0; transform: translateY(18px)` a `opacity: 1; transform: translateY(0)`.
   * Las fotografías de **Inicio**, **La iglesia**, **Patrimonio**, **Galería**, **Actualidad** y **Museo virtual** (`[data-reveal="image"]`) realizan una transición progresiva al entrar en el viewport combinando `opacity: 0 -> 1`, desplazamiento vertical `translateY(16px) -> 0` y escalado sutil `scale(0.98) -> scale(1)`.
   * **Mejora progresiva y accesibilidad:** El script añade la clase `html.js-motion-ready` solo cuando el observador está activo y respeta estrictamente `@media (prefers-reduced-motion: reduce)`, mostrando todo el contenido de forma inmediata si el usuario prefiere movimiento reducido.

---

## 4. Catálogo de Fotografías Reales (Wikimedia Commons — `Category:Iglesia de Santo Domingo, Tunja`)

Todas las fotografías corresponden estrictamente al **Templo de Santo Domingo de Tunja (Boyacá, Colombia)** y fueron descargadas desde Wikimedia Commons en la carpeta `assets/img/` para garantizar carga inmediata, proporciones consistentes (`object-fit: cover`) y preservación íntegra de los créditos de autoría y licencia:

| Archivo local en `assets/img/` | Archivo original en Wikimedia Commons | Autor / Fuente | Licencia | Asignación exacta en el sitio |
| :--- | :--- | :--- | :--- | :--- |
| `fachada-santo-domingo-real.jpg` | `File:CENTRO72.jpg` | Ivan Tunja (Wikimedia Commons) | CC BY-SA 3.0 | **Inicio (`index.html`)**: Hero principal (fachada colonial en piedra y torre campanario).<br>**La iglesia (`iglesia.html`)**: Reseña histórica.<br>**Galería (`galeria.html`)**: Lámina 01. |
| `nave-principal-santo-domingo.jpg` | `File:Iglesia de Santo Domingo, Boyacá. Colombia.JPG` | Kamilokardona (Wikimedia Commons) | CC BY-SA 3.0 | **Inicio (`index.html`)**: Presentación breve (nave principal).<br>**La iglesia (`iglesia.html`)**: Descripción arquitectónica.<br>**Galería (`galeria.html`)**: Lámina 02. |
| `capilla-del-rosario-real.jpg` | `File:PMa CO 014 Tunja.jpg` | PMRMaeyaert (Wikimedia Commons) | CC BY-SA 4.0 | **Patrimonio (`patrimonio.html`)**: Joya 1 — *Capilla de Nuestra Señora del Rosario*.<br>**Galería (`galeria.html`)**: Lámina 03. |
| `retablo-mayor-dorado.jpg` | `File:Altar de la Iglesia de Santo Domingo, Tunja.jpg` | Eber Roncancio (Wikimedia Commons) | CC BY 4.0 | **Patrimonio (`patrimonio.html`)**: Joya 2 — *Retablo Mayor en Madera Tallada y Dorada*.<br>**Galería (`galeria.html`)**: Lámina 04.<br>**Actualidad (`actualidad.html`)**: Publicación 1. |
| `artesonado-mudejar-real.jpg` | `File:Santo Domingo & Capilla del Rosario 06.JPG` | Stefanrevollo (Wikimedia Commons) | CC BY-SA 4.0 | **Patrimonio (`patrimonio.html`)**: Joya 3 — *Artesonado Mudéjar y Pintura Mural del Siglo XVI*.<br>**Galería (`galeria.html`)**: Lámina 06.<br>**Actualidad (`actualidad.html`)**: Publicación 3. |
| `arco-toral-capilla.jpg` | `File:Santo Domingo & Capilla del Rosario 14.JPG` | Stefanrevollo (Wikimedia Commons) | CC BY-SA 4.0 | **Galería (`galeria.html`)**: Lámina 05 — *Arcos torales tallados y tribuna hacia las naves*. |
| `pulpito-esculturas-santo-domingo.jpg` | `File:Santo Domingo & Capilla del Rosario 30.JPG` | Stefanrevollo (Wikimedia Commons) | CC BY-SA 4.0 | **Galería (`galeria.html`)**: Lámina 07 — *Púlpito tallado, imaginería de santos y pilastra antropomorfa*. |
| `pintura-mural-colonial.png` | `File:Arte colonial en la Iglesia de Santo Domingo, Tunja.png` | Eber Roncancio (Wikimedia Commons) | CC BY 4.0 | **Galería (`galeria.html`)**: Lámina 08 — *Pintura mural colonial al temple del siglo XVI*. |
| `relieves-retablo-rosario.jpg` | `File:Santo Domingo & Capilla del Rosario 04.JPG` | Stefanrevollo (Wikimedia Commons) | CC BY-SA 4.0 | **Actualidad (`actualidad.html`)**: Publicación 2.<br>**Museo virtual (`museo.html`)**: Composición estática de portada. |
