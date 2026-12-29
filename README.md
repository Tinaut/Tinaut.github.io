# Portfolio Web — Jorge Tinaut (`Tinaut.github.io`)

> Proyecto desarrollado con asistencia de IA.

Portfolio personal publicado en **https://tinaut.github.io/**, construido únicamente con **HTML, CSS y JavaScript** puro para GitHub Pages:

- Selector de idioma **ES / EN** en tiempo real.
- Modo **claro / oscuro** persistente.
- Cuadrícula de proyectos reales de GitHub con filtro por categoría y modal de detalle.
- Formulario de contacto conectado a **Web3Forms** (con respaldo `mailto:` automático).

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
