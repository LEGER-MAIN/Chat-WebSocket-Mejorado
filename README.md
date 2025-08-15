# Chat WebSocket App 

Una aplicación de chat en tiempo real moderna y profesional construida con Node.js, Express y Socket.IO.

## Características

- **Chat en tiempo real** usando WebSockets
- **Interfaz moderna y responsive** con diseño Material Design
- **Indicador de escritura** (feedback en tiempo real)
- **Contador de usuarios conectados**
- **Persistencia del nombre de usuario** en localStorage
- **API REST** para monitoreo y estadísticas
- **Manejo robusto de errores** y logging
- **Arquitectura modular** siguiendo mejores prácticas

## Arquitectura del Proyecto

```
Chat-WebSocket/
├── src/                          # Código fuente principal
│   ├── config/                   # Configuraciones
│   │   └── config.js            # Configuración centralizada
│   ├── controllers/              # Controladores de la aplicación
│   │   └── appController.js     # Controlador principal
│   ├── routes/                   # Rutas de la API
│   │   └── api.js               # Endpoints de la API
│   ├── socket/                   # Lógica de WebSockets
│   │   └── socketController.js  # Controlador de Socket.IO
│   ├── public/                   # Archivos públicos del frontend
│   │   ├── js/                  # JavaScript del cliente
│   │   │   └── chat.js         # Cliente principal del chat
│   │   ├── css/                 # Estilos CSS
│   │   │   └── style.css       # Estilos principales
│   │   ├── assets/              # Recursos estáticos
│   │   │   └── message-tone.mp3 # Sonido de notificación
│   │   └── index.html           # Página principal
│   └── server.js                # Servidor principal
├── package.json                  # Dependencias y scripts
├── README.md                     # Este archivo
└── MANUAL_INSTALACION.md         # Manual de instalación
```

## Tecnologías Utilizadas

### Backend
- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **Socket.IO** - Biblioteca de WebSockets

### Frontend
- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con animaciones
- **JavaScript ES6+** - Lógica del cliente
- **Font Awesome** - Iconos
- **Google Fonts** - Tipografías

## Requisitos Previos

- **Node.js** versión 14.0.0 o superior
- **npm** versión 6.0.0 o superior
- Navegador web moderno con soporte para ES6+
