# Ocean Adventure — sitio web

Sitio web de Ocean Adventure, desarrollado con React, TypeScript y Vite. El proyecto genera archivos estáticos HTML, CSS y JavaScript para alojarlos en GitHub Pages.

## Ejecutar en tu computadora

Necesitas tener Node.js 22 instalado.

```bash
npm ci
npm run dev
```

Abre en el navegador la dirección local que indique Vite (normalmente `http://localhost:5173`). No abras `src/App.tsx` directamente: es código fuente que Vite compila.

## Generar la versión HTML para publicar

```bash
npm ci
npm run build
```

Vite genera la web lista para alojamiento estático dentro de la carpeta `dist/`. El archivo de entrada que sirve el navegador es `dist/index.html`; los estilos, scripts e imágenes se guardan o referencian desde esa misma carpeta.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube el contenido de esta carpeta (incluidos `package.json`, `package-lock.json`, `index.html`, `src/`, `public/` y `.github/`).
2. En GitHub, abre **Settings → Pages** y selecciona **GitHub Actions** como fuente de publicación.
3. Sube los cambios a la rama `main`. El flujo `.github/workflows/deploy.yml` instalará dependencias, ejecutará `npm run build` y publicará `dist/` automáticamente.
4. Cuando termine correctamente la ejecución de **Actions → Deploy website to GitHub Pages**, GitHub mostrará la dirección pública del sitio.

No selecciones `src/` como carpeta de publicación. GitHub Pages debe recibir la carpeta compilada `dist/`, no los archivos TypeScript originales.

## Personalizar contenido

- Los paquetes, precios, descripciones e imágenes de las tarjetas están en `src/data/packages.json`.
- Las imágenes locales de la web están en `public/`.
- Los textos y componentes de la página están en `src/App.tsx`.
- Los estilos están en `src/index.css`.

## Nota sobre “Made in Bolt”

No se encontró texto ni componente “Made in Bolt” en el código de la página. Se retiró la carpeta `.bolt/`, que solo contenía metadatos e instrucciones del entorno de edición y no es necesaria para compilar ni publicar el sitio. Si la etiqueta aparece únicamente dentro de la vista previa de Bolt, puede ser una marca añadida por la propia plataforma y no por los archivos exportados.
