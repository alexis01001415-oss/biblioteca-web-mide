# Día Nu en el MIDE

Módulo en React con estilos CSS y secuencia WebP. [Ver página](https://alexis01001415-oss.github.io/biblioteca-web-mide/secciones/dia-nu/).

Importa `DiaNuSection` y usa el contenido de ejemplo de `content.ts`. Sirve `assets/` en `/modulos/dia-nu/` o pasa las rutas públicas del proyecto en la prop `assets`.

```tsx
import { DiaNuSection } from './DiaNuSection'
import { diaNuAssets, diaNuDemo } from './content'

<DiaNuSection id="dia-nu" content={diaNuDemo} assets={diaNuAssets} />
```

El módulo usa Sharp Grotesk Book 15 instalada o configurada por el sitio, con respaldo de sistema. La secuencia usa Canvas 2D. [Ubicación del MIDE](https://www.mide.org.mx/ven-al-mide).

## Animación del croquis

La composición vectorial de seis segundos, creada en After Effects y exportada con Bodymovin 5.12.2, transforma el logotipo de la colaboración Nu–MIDE en el pin de Tacuba 17. El archivo [Lottie](assets/tacuba-lottie.json) y el [fotograma estático](assets/tacuba-poster.webp) se incluyen en el ZIP.

Instala `lottie-web@5.13.0` en el proyecto que integre el módulo. La variante ligera se carga cuando la tarjeta entra en pantalla. El loop se pausa fuera de pantalla y se puede pausar manualmente. Con la preferencia de movimiento reducido se muestra el fotograma del croquis.

## Calendario del bento

El [calendario](assets/calendario.webp) se generó con la herramienta integrada de imágenes a partir de la referencia visual. Se optimizó a WebP de 864 × 864 px. La fecha y el horario también aparecen como texto en la tarjeta.

<details>
<summary>Prompt de generación</summary>

Use case: product-mockup. Create original photorealistic 3D campaign art for the date card of Día Nu en el MIDE. The supplied image is a style and composition reference only: overhead close-up calendar, physically curled pinned note, rounded rolled edge, studio shadows. Reimagine this as sophisticated Blender/Cycles-quality product CGI in the Nu purple palette, with original composition and event information. Use a quiet ivory calendar sheet with an elegant lavender date-cell grid in perspective. Place a generously sized dark violet #644292 paper note on it, tilted a few degrees, pinned through the top by a small premium gloss-purple thumbtack. Give one lower corner a tactile three-dimensional paper curl with believable thickness and a soft directional contact shadow. The important center of the pinned note has only these three lines in bold modern cream typography, crisply legible even when displayed at 300px: "DOMINGO", then a very large "13", then "DICIEMBRE 2026". Those are the only characters anywhere in the entire image. The surrounding calendar cells show delicate ruled lines but remain unnumbered. The typography follows the slight angle of the paper but stays easy to read. Intentionally balanced square close crop with safe margins around the entire central note. Nu purple #644292, muted lavender #CCB8DA, warm cream #FFFAEE and #F3E3C0. Soft high-quality studio lighting, visible real paper grain and subtle specular reflections on the tack. No previous blue or orange palette, no July dates, logos, slogans, accessory objects, fake lettering, or upright desk calendar. Opaque, warm ivory calendar-paper background fills the frame.

</details>
