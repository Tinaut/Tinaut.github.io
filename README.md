# Portfolio Web — Jorge Tinaut (`Tinaut.github.io`)

> Proyecto desarrollado con asistencia de IA.

Portfolio personal publicado en **https://tinaut.github.io/**, construido únicamente con **HTML, CSS y JavaScript** puro para GitHub Pages.

## Características actuales

- **Idioma dual (`ES / EN`)** en tiempo real con persistencia segura en `localStorage` y paridad validada por CI (63 claves).
- **Modo claro / oscuro** con estado accesible (`aria-pressed`) y soporte de `prefers-reduced-motion`.
- **Cursor interactivo** estilo Waxon en equipos con ratón/trackpad (incluidos portátiles táctiles mediante `any-hover` / `any-pointer`).
- **Barra de progreso de scroll** en la parte superior y navegación activa por sección.
- **6 proyectos seleccionados** con filtro por categoría (`Todos`, `Móvil`, `IA`, `Desktop`, `Web / Backend`), marcos de dispositivo (`mockup-phone`, `mockup-window`, `mockup-terminal`), insignias de origen y modal accesible con *focus trap*:
  1. App de compraventa tipo Wallapop (*Proyecto de fin de curso de DAM*)
  2. Asistente de correo con IA (*Proyecto desarrollado con IA*)
  3. Monitor de Batería de Periféricos (*Proyecto desarrollado con IA*)
  4. Unfollowed Instagram (*Proyecto desarrollado con IA*)
  5. Sistema de Videoclub en PHP 8 (*Proyecto personal de clase*)
  6. PWA de Citas para Centro de Estética (*Proyecto para cliente real*)
- **Formulario de contacto** conectado a **Web3Forms** (validando `data.success` en JSON) con respaldo `mailto:` automático y botón rápido para copiar el correo.
- **CI automático** en `.github/workflows/ci.yml` (`node --check` + comprobación de paridad `ES / EN`).

## Estructura y documentos del proyecto

- [`index.html`](index.html): estructura semántica, Open Graph y favicon vectorial (`assets/favicon.svg`).
- [`css/styles.css`](css/styles.css): estilos, temas claro/oscuro, diseño responsive y mockups CSS.
- [`js/config.js`](js/config.js): configuración del proveedor de formulario (`Web3Forms` / `Formspree` / correo de respaldo).
- [`js/i18n.js`](js/i18n.js): diccionario de traducciones `ES / EN`.
- [`js/projects.js`](js/projects.js): catálogo de proyectos y traducciones.
- [`js/main.js`](js/main.js): lógica de UI, renderizado seguro sin `innerHTML`, modal, formulario y cursor.
- [`docs/AUDITORIA.md`](docs/AUDITORIA.md): informe de auditoría técnica y estado de verificación.
- [`docs/ROADMAP.md`](docs/ROADMAP.md): mejoras de diseño y funcionalidades planificadas a futuro.
- [`LICENSE`](LICENSE): licencia MIT.

## Configuración

Si en algún momento necesitas cambiar la clave del formulario de contacto o el correo de respaldo, edita `js/config.js`:

```js
window.PORTFOLIO_CONFIG = {
  provider: "web3forms",
  web3formsKey: "TU_ACCESS_KEY",
  formspreeEndpoint: "",
  fallbackEmail: "jorgetinaut@gmail.com"
};
```
