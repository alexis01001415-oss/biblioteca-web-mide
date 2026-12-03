# Día Nu en el MIDE

Módulo en React con estilos CSS y secuencia WebP. [Ver página](https://alexis01001415-oss.github.io/biblioteca-web-mide/secciones/dia-nu/).

Importa `DiaNuSection` y usa el contenido de ejemplo de `content.ts`. Sirve `assets/` en `/modulos/dia-nu/` o pasa las rutas públicas del proyecto en la prop `assets`.

```tsx
import { DiaNuSection } from './DiaNuSection'
import { diaNuAssets, diaNuDemo } from './content'

<DiaNuSection id="dia-nu" content={diaNuDemo} assets={diaNuAssets} />
```

El módulo usa Sharp Grotesk Book 15 instalada o configurada por el sitio, con respaldo de sistema. La reproducción usa Canvas 2D y el resto de las transiciones es CSS.
