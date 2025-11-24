## Automatización de noticias IA + Deporte

Aplicación web (Next.js 14/App Router + Tailwind CSS) que automatiza la búsqueda de noticias sobre inteligencia artificial aplicada al deporte y permite descargar un archivo Excel con el título y un resumen corto de cada noticia encontrada.

### Flujo

1. Al abrir la página principal se consulta el feed RSS de Google News con una búsqueda específica para IA en el deporte.
2. Se muestran los titulares y resúmenes en tarjetas interactivas.
3. El botón **Descargar Excel** genera un archivo `noticias-ia-deportes.xlsx` con las columnas:
   - Número correlativo
   - Título
   - Resumen
   - Enlace a la noticia
   - Fecha de publicación

### Desarrollo local

```bash
npm install
npm run dev
```

Visita `http://localhost:3000` para ver la interfaz y probar la descarga del Excel.

### Construcción y despliegue

```bash
npm run lint
npm run build
```

El proyecto está listo para desplegarse en Vercel (`vercel deploy --prod`). El dominio productivo configurado es `https://agentic-fbe06376.vercel.app`.
