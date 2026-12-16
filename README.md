# JyR Autos | Demo comercial

Prototipo web responsive de catálogo automotriz. La demostración no es el sitio oficial y no almacena ni transmite los datos ingresados en sus formularios. Las imágenes, estados y características no verificadas están identificadas como ilustrativas o pendientes.

## Estructura

- `dist/index.html`: portada, catálogo, servicios, simulador, contacto.
- `dist/styles.css`: identidad visual y diseño responsive.
- `dist/app.js`: filtros, ficha, interacciones y simulación local.
- `dist/assets/`: imágenes de demostración y fuentes con sus licencias.
- `dist/_headers`: cabeceras de seguridad y exclusión de indexación para la demo.

## Vista local

```bash
python -m http.server 8080 --directory dist
```

Visitar http://localhost:8080.

## Despliegue en Cloudflare Pages

1. Conectar este repositorio privado en Workers & Pages > Pages > Importar repositorio.
2. Seleccionar la rama de producción `main`.
3. Framework preset: None; comando de compilación vacío; directorio de salida: `dist`.
4. Mantener la web de demostración sin indexación. El repositorio permanece privado; el enlace de Pages puede ser accesible por terceros, salvo configurar acceso restringido.

## Antes de la puesta en producción

- Confirmar autorización de la marca, fotografías, precios y características reales.
- Configurar el WhatsApp, teléfono, horarios y enlaces oficiales.
- Implementar backend, base de datos y panel de administración con autenticación; conectar formularios y protecciones de datos.
- Validar condiciones del simulador con el proveedor de financiamiento.
- Revisar privacidad, accesibilidad, rendimiento, migración y redirecciones.
- Eliminar las reglas noindex únicamente al publicar el sitio oficial autorizado.

El escudo de la marca proviene de una referencia aportada; reemplazarlo por el archivo original de alta resolución. Hero conceptual; no representa una unidad disponible.
