# Portfolio Web — Jorge Tinaut (`Tinaut.github.io`)

> Proyecto desarrollado con asistencia de IA.

Portfolio personal construido únicamente con **HTML, CSS y JavaScript** puro, listo para publicar en **GitHub Pages**, con:

- Selector de idioma **ES / EN** en tiempo real.
- Modo **claro / oscuro** persistente.
- Cuadrícula de proyectos reales de GitHub con filtro por categoría y modal de detalle.
- Formulario de contacto preparado para **Web3Forms** o **Formspree** (con respaldo `mailto:` automático).

## Cómo activar el formulario de contacto (último paso)

1. Entra en [Web3Forms](https://web3forms.com/) (gratis, sin backend) e introduce tu correo (`jorgetinaut@gmail.com`) para recibir tu **Access Key**.
2. Abre `js/config.js` y pega tu clave en `web3formsKey`:
   ```js
   web3formsKey: "TU_ACCESS_KEY_AQUI",
   ```
3. Sube los archivos a un repositorio llamado `Tinaut.github.io` en tu cuenta de GitHub y activa **Settings → Pages → Deploy from branch (`main`)**.
