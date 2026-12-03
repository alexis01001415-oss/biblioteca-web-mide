# Día Nu en el MIDE

Módulo en React con estilos CSS y secuencia WebP. [Ver página](https://alexis01001415-oss.github.io/biblioteca-web-mide/secciones/dia-nu/).

Importa `DiaNuSection` y usa el contenido de ejemplo de `content.ts`. Sirve `assets/` en `/modulos/dia-nu/` o pasa las rutas públicas del proyecto en la prop `assets`.

```tsx
import { DiaNuSection } from './DiaNuSection'
import { diaNuAssets, diaNuDemo } from './content'

<DiaNuSection id="dia-nu" content={diaNuDemo} assets={diaNuAssets} />
```

El módulo usa Sharp Grotesk Book 15 instalada o configurada por el sitio, con respaldo de sistema. La secuencia usa Canvas 2D. El croquis de Tacuba 17 usa SVG animado y muestra el pin final con movimiento reducido. [Ubicación del MIDE](https://www.mide.org.mx/ven-al-mide).

## Calendario del bento

El [calendario](assets/calendario.webp) se generó con la herramienta integrada de imágenes y se exportó a WebP con transparencia. El texto de la fecha y el horario también aparece en HTML.

<details>
<summary>Prompt de generación</summary>

Use case: product-mockup. Generate one isolated photorealistic tabletop flip calendar to sit on a very pale lavender card for a Mexican museum event. Transparent background and crisp alpha. A premium freestanding calendar on a sturdy archival dark-purple triangular cardboard stand, with a single thick ivory paper face and 5 realistic compact brushed-metal binder rings along the top. Its visible front page is mostly face-on with gentle three-quarter depth to the right, styled as editorial product photography. The date has only these three perfectly legible, accurately typeset lines, centered and in order: "DOMINGO", "13", "DICIEMBRE 2026". The deep Nu purple #644292 number 13 is very large and unmistakable, centered on the ivory face; smaller uppercase weekday and month. No calendar grid, no other numbers or words, no branding, symbols, decorations, other objects or background elements. Palette deep Nu purple #644292, lavender #CCB8DA, cream #F3E3C0, natural metallic rings. Soft studio lighting, subtle paper and cardboard material realism, physically plausible construction. Around the entire product leave 8% to 12% clear transparent margin and keep the object fully in frame with ample surrounding alpha. Broad almost-square composition, front date easily read at a displayed width of 300 pixels. No harsh shadow or backdrop.

</details>
