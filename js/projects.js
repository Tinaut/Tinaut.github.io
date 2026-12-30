window.PROJECTS = [
  {
    id: "dam-marketplace",
    category: "mobile",
    gradient: "linear-gradient(135deg, #1d4ed8 0%, #312e81 100%)",
    icon: `<svg class="project-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01M8 6h8M8 10h8"/></svg>`,
    repo: "https://github.com/Tinaut/Proyecto-Final-de-curso-Dam",
    tags: ["Kotlin", "Android", "Firebase", "Google Maps", "FCM"],
    es: {
      originBadge: "Proyecto de fin de curso de DAM",
      categoryLabel: "Móvil · Android",
      title: "App de compraventa tipo Wallapop",
      shortDesc: "Aplicación Android funcional con registro, publicación de anuncios con fotos y ubicación, chat en tiempo real y notificaciones push.",
      fullDesc: "Proyecto final del ciclo DAM desarrollado en Kotlin. Permite publicar productos con múltiples imágenes, filtrar por categoría y ubicación en mapa, guardar favoritos, chatear en tiempo real y recibir notificaciones push.",
      highlights: [
        "Autenticación con email/Google y gestión de perfil mediante Firebase Auth.",
        "Base de datos en tiempo real, almacenamiento de imágenes y notificaciones FCM.",
        "Selección de ubicación e integración con Google Maps SDK."
      ]
    },
    en: {
      originBadge: "DAM Final Degree Project",
      categoryLabel: "Mobile · Android",
      title: "Second-hand Marketplace App",
      shortDesc: "Functional Android app with authentication, listings with photos & map location, real-time chat, and push notifications.",
      fullDesc: "Final DAM degree project built in Kotlin. Users can publish listings with multiple photos, filter by category and map location, save favorites, chat in real time, and receive push notifications.",
      highlights: [
        "Email & Google Sign-In with profile management powered by Firebase Auth.",
        "Real-time database, image storage, and push notifications via FCM.",
        "Interactive location picker and Google Maps SDK integration."
      ]
    }
  },
  {
    id: "gmail-ai-assistant",
    category: "ai",
    gradient: "linear-gradient(135deg, #0f766e 0%, #115e59 100%)",
    icon: `<svg class="project-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>`,
    repo: "https://github.com/Tinaut/Proyecto-digitalizacion-IA-asistente-de-correo",
    tags: ["Python", "Gemini API", "Gmail API", "Flask", "Docker"],
    es: {
      originBadge: "Proyecto desarrollado con IA",
      categoryLabel: "IA · Automatización",
      title: "Asistente de correo con IA",
      shortDesc: "Automatización en Python que lee Gmail, clasifica correos con Gemini, filtra spam y redacta borradores de respuesta, con web de pruebas en Docker.",
      fullDesc: "Asistente inteligente para agilizar la gestión diaria del correo electrónico. Se conecta a la API de Gmail, analiza los mensajes con distintos modelos de Gemini, asigna etiquetas automáticamente y genera respuestas listas para revisar.",
      highlights: [
        "Integración oficial con Gmail API (OAuth2) y Google Gemini API.",
        "Detección automática de spam y clasificación por etiquetas.",
        "Entorno web de pruebas con Flask empaquetado en Docker."
      ]
    },
    en: {
      originBadge: "Built with AI",
      categoryLabel: "AI · Automation",
      title: "AI Email Assistant",
      shortDesc: "Python automation that reads Gmail, classifies emails using Gemini, filters spam, and drafts replies, including a Dockerized Flask test UI.",
      fullDesc: "Smart assistant designed to speed up daily inbox management. Connects to Gmail API, analyzes messages using Gemini models, applies labels automatically, and prepares draft replies for review.",
      highlights: [
        "Official Gmail API (OAuth2) and Google Gemini API integration.",
        "Automatic spam filtering and label-based classification.",
        "Flask testing dashboard containerized with Docker."
      ]
    }
  },
  {
    id: "battery-monitor",
    category: "desktop",
    gradient: "linear-gradient(135deg, #334155 0%, #0f172a 100%)",
    icon: `<svg class="project-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4M14 10v4"/></svg>`,
    repo: "https://github.com/Tinaut/Aplicacion-Bateria-Perifericos",
    tags: ["Python", "PySide6", "Windows 11", "Bluetooth", "UI Automation"],
    es: {
      originBadge: "Proyecto desarrollado con IA",
      categoryLabel: "Desktop · Windows",
      title: "Monitor de Batería de Periféricos",
      shortDesc: "App de escritorio para Windows 11 que muestra la batería de auriculares, mandos Xbox y dispositivos Bluetooth en la barra de tareas y bandeja.",
      fullDesc: "Utilidad nativa para Windows 11 desarrollada en Python con PySide6. Coloca un indicador personalizable junto al botón Inicio, iconos en la bandeja del sistema y avisos de batería baja.",
      highlights: [
        "Lectura de auriculares con dongle (HeadsetControl), mandos Xbox (Bluetooth/XInput) y Bluetooth.",
        "Temas claro/oscuro sincronizados con Windows, colores de acento e inicio automático.",
        "Empaquetable como ejecutable independiente (.exe) con PyInstaller."
      ]
    },
    en: {
      originBadge: "Built with AI",
      categoryLabel: "Desktop · Windows",
      title: "Peripheral Battery Monitor",
      shortDesc: "Windows 11 desktop utility showing battery levels for headsets, Xbox controllers, and Bluetooth devices in the taskbar and system tray.",
      fullDesc: "Native Windows 11 utility built in Python with PySide6. Places a customizable indicator next to the Start button, tray icons per device, and low-battery notifications.",
      highlights: [
        "Reads dongle headsets (HeadsetControl), Xbox controllers (Bluetooth/XInput), and Bluetooth devices.",
        "Light/dark themes synced with Windows, custom accent colors, and autostart.",
        "Packable as a standalone Windows executable (.exe) via PyInstaller."
      ]
    }
  },
  {
    id: "unfollowed-ig",
    category: "mobile",
    gradient: "linear-gradient(135deg, #be185d 0%, #7c2d12 100%)",
    icon: `<svg class="project-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" y1="8" x2="22" y2="13"/><line x1="22" y1="8" x2="17" y2="13"/></svg>`,
    repo: "https://github.com/Tinaut/Unfollowed-instagram",
    tags: ["TypeScript", "Expo", "React Native", "JSZip"],
    es: {
      originBadge: "Proyecto desarrollado con IA",
      categoryLabel: "Móvil · Multiplataforma",
      title: "Unfollowed Instagram",
      shortDesc: "App multiplataforma en TypeScript para analizar de forma local y segura qué cuentas no te siguen de vuelta usando el ZIP oficial de Instagram.",
      fullDesc: "Proyecto educativo creado con asistencia de IA para procesar localmente archivos ZIP de exportación de datos de Instagram sin pedir credenciales ni enviar datos a servidores externos.",
      highlights: [
        "Procesamiento 100% local del archivo ZIP oficial mediante JSZip.",
        "Comparación rápida de seguidores y seguidos en TypeScript.",
        "Interfaz adaptable para Android, iOS y Web."
      ]
    },
    en: {
      originBadge: "Built with AI",
      categoryLabel: "Mobile · Cross-platform",
      title: "Unfollowed Instagram",
      shortDesc: "Cross-platform TypeScript app that locally and safely checks who doesn't follow you back using Instagram's official ZIP export.",
      fullDesc: "Educational project built with AI assistance to parse Instagram's official data export ZIP locally—no login credentials required and zero external servers.",
      highlights: [
        "100% local ZIP archive parsing using JSZip.",
        "Fast follower vs. following comparison written in TypeScript.",
        "Cross-platform UI targeting Android, iOS, and Web."
      ]
    }
  },
  {
    id: "videoclub-php",
    category: "web",
    gradient: "linear-gradient(135deg, #4338ca 0%, #1e1b4b 100%)",
    icon: `<svg class="project-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m10 9 5 3-5 3V9z"/></svg>`,
    repo: "https://github.com/Tinaut/Proyecto_Videoclub_PHP",
    tags: ["PHP 8", "OOP", "PSR-4", "Composer"],
    es: {
      originBadge: "Proyecto personal de clase",
      categoryLabel: "Web / Backend · PHP",
      title: "Sistema de Videoclub en PHP 8",
      shortDesc: "Arquitectura backend orientada a objetos en PHP 8 con herencia, interfaces, namespaces, autoload PSR-4 y excepciones personalizadas.",
      fullDesc: "Proyecto de Desarrollo Web en Entorno Servidor (DAW) enfocado en buenas prácticas de programación orientada a objetos en PHP moderno.",
      highlights: [
        "Clases abstractas, interfaces (Resumible), herencia y encadenamiento fluido.",
        "Namespaces y carga automática PSR-4 con Composer.",
        "Jerarquía de excepciones personalizadas para control de alquileres y cupos."
      ]
    },
    en: {
      originBadge: "Personal Class Project",
      categoryLabel: "Web / Backend · PHP",
      title: "PHP 8 Video Store System",
      shortDesc: "Object-oriented PHP 8 backend architecture featuring inheritance, interfaces, namespaces, PSR-4 autoloading, and custom exceptions.",
      fullDesc: "Server-side Web Development (DAW) project focused on clean object-oriented design patterns in modern PHP.",
      highlights: [
        "Abstract classes, interfaces (Resumible), inheritance, and fluent method chaining.",
        "Namespaces and PSR-4 autoloading with Composer.",
        "Custom exception hierarchy for rental and quota validation."
      ]
    }
  },
  {
    id: "portfolio-web",
    category: "web",
    gradient: "linear-gradient(135deg, #18181b 0%, #3f3f46 100%)",
    icon: `<svg class="project-thumb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/></svg>`,
    repo: "https://github.com/Tinaut/Tinaut.github.io",
    tags: ["HTML5", "CSS3", "JavaScript", "i18n", "GitHub Pages"],
    es: {
      originBadge: "Proyecto desarrollado con IA",
      categoryLabel: "Web · Frontend",
      title: "Portfolio Web Personal",
      shortDesc: "Web estática en HTML, CSS y JavaScript puro optimizada para GitHub Pages, con cambio de idioma ES/EN, modo oscuro y formulario sin servidor.",
      fullDesc: "Portfolio personal diseñado sin frameworks ni dependencias pesadas para lograr carga instantánea en GitHub Pages.",
      highlights: [
        "Sistema propio de internacionalización (ES/EN) y tema claro/oscuro persistente.",
        "Cursor interactivo personalizado y animaciones ligeras con IntersectionObserver.",
        "Formulario de contacto compatible con Web3Forms/Formspree y respaldo mailto."
      ]
    },
    en: {
      originBadge: "Built with AI",
      categoryLabel: "Web · Frontend",
      title: "Personal Web Portfolio",
      shortDesc: "Static website built with pure HTML, CSS, and JavaScript for GitHub Pages, featuring ES/EN toggle, dark mode, and serverless contact form.",
      fullDesc: "Personal portfolio engineered without heavy frameworks for instant loading on GitHub Pages.",
      highlights: [
        "Custom ES/EN internationalization and persistent light/dark theme.",
        "Custom interactive cursor and lightweight IntersectionObserver animations.",
        "Serverless contact form wired for Web3Forms/Formspree with mailto fallback."
      ]
    }
  }
];
