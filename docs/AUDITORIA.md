# Informe de Auditoría Técnica (`Tinaut.github.io`)

Resumen del estado técnico del proyecto tras las revisiones realizadas con `project-failure-auditor` y las pruebas de navegador (escritorio y móvil `390×844`).

## Estado general

- **Despliegue:** activo en `https://tinaut.github.io/` mediante GitHub Pages (`main`).
- **CI automático (`.github/workflows/ci.yml`):** activo en cada `push` y `pull_request` sobre `main`.
  - Validación de sintaxis con `node --check` en `js/config.js`, `js/i18n.js`, `js/projects.js` y `js/main.js`.
  - Comprobación de paridad exacta de claves `ES / EN` en `js/i18n.js` (`63` claves en ambos idiomas).
- **Hallazgos críticos o altos pendientes:** `0`.

## Correcciones clave aplicadas durante las auditorías

1. **Formulario de contacto (Web3Forms):** lectura y validación de `data.success` en la respuesta JSON de `fetch` y envío explícito de `botcheck: false`.
2. **Seguridad y renderizado DOM:** sustitución de `innerHTML` por `document.createElement`, `textContent`, `DOMParser` (`image/svg+xml`) y `renderBoldText`.
3. **Accesibilidad (`a11y`):**
   - *Focus trap* (`Tab` / `Shift+Tab`) y restauración del foco al cerrar el modal.
   - `role="button"` y `aria-haspopup="dialog"` en las tarjetas de proyecto.
   - Traducción dinámica de `aria-label`, `title` y `<title>` al cambiar `ES / EN`, además de `aria-pressed` en el botón de tema.
   - Soporte de `@media (prefers-reduced-motion: reduce)`.
4. **Resiliencia y rendimiento:**
   - Envoltorio `try/catch` para `localStorage` (`getStorage` / `setStorage`).
   - Caché de secciones y `{ passive: true }` en el listener de `scroll`, más `clearTimeout` en el botón de copiar email.
   - Eliminación de `backdrop-filter: blur` en el modal y las tarjetas para evitar caídas de FPS con el cursor animado.
   - Uso de `(any-hover: hover) and (any-pointer: fine)` y `@media (any-hover: none) and (any-pointer: coarse)` para mantener el cursor visible en portátiles con pantalla táctil y ratón.
5. **Coherencia visual y de contenido:**
   - Favicon vectorial independiente (`assets/favicon.svg`) sin dependencia de fuentes externas.
   - Sincronización entre el HTML estático inicial y `js/i18n.js`, y ajuste de `z-index: 2` en `.project-thumb-overlay`.
