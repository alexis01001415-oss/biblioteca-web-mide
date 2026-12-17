# 2x1 en el MIDE · Fin de año 2026–2027

[Ver la sección](https://alexis01001415-oss.github.io/biblioteca-web-mide/secciones/2x1/) · [Descargar el módulo](https://alexis01001415-oss.github.io/biblioteca-web-mide/descargas/2x1.zip)

Para revisar la sección sin conexión, abre `MIDE-2x1.html` en el navegador. Es una copia independiente que contiene los tres pasos del recorrido. Los boletos ilustran la promoción y sus códigos de barras son decorativos.

## Integrar en el Home

Conserva la carpeta `assets` junto a `promo.css`. El componente usa React, CSS y las API del navegador. Se probó con Next.js 15.5.18 y React 19.1.7.

```tsx
import { Promo2x1 } from './Promo2x1'
import { promocion } from './contenido'

<Promo2x1 id="mide-2x1" contenido={promocion} />
```

Colócalo después del hero, a todo el ancho disponible y fuera de contenedores con scroll propio. Contiene un H2, las instrucciones y la vigencia del 19 de diciembre de 2026 al 3 de enero de 2027. Los microdatos de la oferta se obtienen del HTML. La programación del bloque en producción corresponde al CMS.

El botón [Comprar boletos en línea](https://boletos.mide.org.mx/) aparece al cierre. Para cambiar el texto o destino, edita `boton` y `url` en `contenido.ts`. Si `url` está vacía, se omite el botón de compra. Los controles permiten avanzar y volver con clic, toque o teclado. Con movimiento reducido, sin JavaScript o con muy poca altura disponible, se muestran todas las instrucciones en lectura continua.

El arte adapta la mano de la plantilla vertical del MIDE «Versión 02 _ Instagram post». La sección sirve Sharp Grotesk 20 en WOFF2 en los pesos Medium, SemiBold y Bold. Marca, gráficos y tipografía pertenecen a sus respectivos titulares.
