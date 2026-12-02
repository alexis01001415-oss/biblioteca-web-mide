# Biblioteca web MIDE

Catálogo de componentes, secciones y páginas para el Museo Interactivo de Economía. La primera pieza es **Día Nu en el MIDE**.

## Vista local

Desde esta carpeta, con Node.js 22 o posterior y pnpm 11, ejecuta estos comandos.

```sh
pnpm install --frozen-lockfile
pnpm run dev
```

- Índice de la biblioteca en [localhost:4174](http://127.0.0.1:4174/).
- Sección Día Nu en [localhost:4174/secciones/dia-nu](http://127.0.0.1:4174/secciones/dia-nu/).

`pnpm run build` compila la exportación estática en `out/`. Puedes servirla con `python3 -m http.server 4174 --bind 127.0.0.1 --directory out` cuando el servidor de desarrollo esté detenido.

## GitHub Pages

La biblioteca se publica mediante GitHub Actions desde `main`, bajo el prefijo del repositorio. La vista inicial abre el índice, y el módulo vive en `/secciones/dia-nu/` dentro del sitio. Puedes reproducir la compilación de Pages con `NEXT_PUBLIC_BASE_PATH=/biblioteca-web-mide pnpm run build`.

## Añadir piezas a la biblioteca

1. Coloca el código reutilizable y los estilos de la pieza en una carpeta dentro de `src/library/`, agrupada por tipo. La sección Día Nu vive en `src/library/secciones/dia-nu/`.
2. Crea una ruta de ejemplo en `src/app/` y agrega la ficha a `src/library/catalog.ts`. Las fichas de una página o de un componente pueden usar su propia ruta.
3. Guarda los recursos de la pieza bajo un prefijo en `public/`. Día Nu usa `public/dia-nu/`. Incluye solo recursos autorizados para el proyecto.
4. Revisa la vista previa en escritorio y móvil antes de incorporar cambios en `main`.

## Día Nu en el MIDE

La caja permanece en la misma escena durante todo el recorrido. El desplazamiento avanza y revierte los fotogramas transparentes de Blender, la luz de fondo y las transiciones del texto. La fecha y el horario aparecen en el texto de apertura. El **13 de diciembre** ocupa el encuadre al revelarse el boleto. El bento final mantiene el fondo morado e incluye un render, horario, entrada y el mapa.

El contenido y el bento usan el 90% del ancho del contenedor. Morado Nu `#644292`, crema `#F3E3C0` y lila `#CCB8DA` definen los acentos. El crema sobre el morado alcanza 6.05:1; los textos lilas pequeños se apoyan en fondos morados oscuros. Sharp Grotesk SemiBold 15, Book 20 y Medium 20 se cargan desde la instalación local. El módulo puede heredar las variables tipográficas del MIDE y tiene respaldo de sistema. El repositorio distribuye los estilos, el código y los recursos requeridos para la escena.

El [manifiesto](public/dia-nu/sequences/manifest.json) describe la exportación Blender v6. La secuencia dispone de 72 WebP de escritorio (1.96 MB acumulados) y 36 WebP de móvil (632 KB acumulados). Se solicita el grupo adecuado cerca de la escena, con hasta cuatro descargas simultáneas. El fotograma final y el contenido HTML también permiten consultar el evento cuando la preferencia del sistema es de movimiento reducido, la ventana es demasiado baja para fijar toda la escena, JavaScript está desactivado o los fotogramas fallan.

## Integración con Sistemas

- La biblioteca usa Next.js 15.5.18 y React 19.1.7, como el piloto local. [integracion-payload](integracion-payload) contiene un esquema de bloque y un adaptador de ejemplo para el patrón de Payload 3.83.0. Sistemas coteja las versiones vigentes.
- Copiar el directorio de la pieza al destino de componentes del sitio existente y mantener el prefijo de recursos `public/dia-nu/`. El adaptador de ejemplo supone `src/components/dia-nu` en el CMS. Si hay un encabezado fijo, comprobar el foco y ajustar `--dia-nu-sticky-top`. Usar un ID único por instancia.
- Registrar `DiaNuBlock` en `pageBlocks` de la colección de páginas, regenerar los tipos y conectar el caso `diaNu` en el renderizador. Validar con datos editoriales y permisos reales en preproducción.
- Los campos de Payload cubren título y segunda línea, introducción, entrada, patrocinio, fecha, horario, ubicación y enlace. Si cambia un dato que aparece en el boleto, actualizar también la escena de Blender y los WebP.
- La fecha de la activación y la entrada gratis provienen de la pieza de campaña. Nu describe su patrocinio como una forma de acercar la educación financiera a niñas, niños y jóvenes. Su comunicado de octubre documenta la primera activación. El MIDE anunció horario extendido de 09:00 a 18:00 h del 3 de noviembre al 15 de diciembre de 2026. [Comunicado de Nu](https://nu.com/es/sala-de-prensa/compania/el-mide-gratis-por-un-dia-y-monstruos-de-la-cartera-en-la-snef-asi-se-vive-la-educacion-financiera-con-nu) · [MIDE](https://www.mide.org.mx/).

## Tecnología

Next.js, React y React DOM usan licencia MIT. El módulo usa Canvas 2D y CSS para la animación. Sharp Grotesk y los recursos del MIDE y Nu conservan sus condiciones de uso. Las familias se resuelven mediante `local()` o mediante las variables tipográficas del sitio anfitrión.

## Verificación local

Compilación estática y comprobación de tipos completadas. En Chrome se revisaron cuatro anchos entre 320 y 1440 px, el ancho interior del 90% y el cambio de secuencia a 768 px. Se verificaron la carga local de Sharp Grotesk, la animación en ambos sentidos, los enlaces con teclado y la vista estática con movimiento reducido o sin JavaScript. axe no detectó infracciones A/AA automatizables en la vista revisada de Día Nu.
