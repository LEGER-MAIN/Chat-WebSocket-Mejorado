/**
 * @fileoverview Servidor principal de la aplicación de chat
 * @author Chat WebSocket App
 * @version 1.0.0
 */

const express = require('express');
const path = require('path');
const http = require('http');
const socketIo = require('socket.io');

// Importar configuraciones y controladores
const config = require('./config/config');
const SocketController = require('./socket/socketController');
const AppController = require('./controllers/appController');
const apiRoutes = require('./routes/api');

/**
 * Clase principal del servidor
 */
class ChatServer {
  constructor() {
    this.app = express();
    this.server = null;
    this.io = null;
    this.socketController = new SocketController();
    this.appController = new AppController();
    
    this.initialize();
  }

  /**
   * Inicializa el servidor
   */
  initialize() {
    try {
      // Configurar middleware
      this.setupMiddleware();
      
      // Configurar rutas
      this.setupRoutes();
      
      // Crear servidor HTTP
      this.createServer();
      
      // Configurar Socket.IO
      this.setupSocketIO();
      
      // Inicializar controladores
      this.initializeControllers();
      
      // Configurar manejo de errores
      this.setupErrorHandling();
      
      console.log('Servidor inicializado correctamente');
    } catch (error) {
      console.error('Error al inicializar el servidor:', error);
      process.exit(1);
    }
  }

  /**
   * Configura el middleware de Express
   */
  setupMiddleware() {
    // Middleware para archivos estáticos
    this.app.use(express.static(path.join(__dirname, 'public')));
    
    // Middleware para parsear JSON
    this.app.use(express.json());
    
    // Middleware para parsear datos de formulario
    this.app.use(express.urlencoded({ extended: true }));
    
    // Middleware de logging
    this.app.use((req, res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
      next();
    });
  }

  /**
   * Configura las rutas de la aplicación
   */
  setupRoutes() {
    // Rutas de API
    this.app.use('/api', apiRoutes);
    
    // Ruta principal
    this.app.get('/', (req, res) => {
      res.sendFile(path.join(__dirname, 'public', 'index.html'));
    });
    
    // Ruta de estado de la aplicación
    this.app.get('/status', (req, res) => {
      res.json(this.appController.getAppStatus());
    });
  }

  /**
   * Crea el servidor HTTP
   */
  createServer() {
    this.server = http.createServer(this.app);
  }

  /**
   * Configura Socket.IO
   */
  setupSocketIO() {
    this.io = socketIo(this.server, config.socket);
  }

  /**
   * Inicializa los controladores
   */
  initializeControllers() {
    // Inicializar controlador de Socket.IO
    this.socketController.initialize(this.io);
    
    // Validar configuración
    if (!this.appController.validateConfig()) {
      console.warn('Advertencia: Configuración incompleta');
    }
  }

  /**
   * Configura el manejo de errores
   */
  setupErrorHandling() {
    // Middleware para manejar errores 404
    this.app.use((req, res) => {
      res.status(404).json({
        error: 'Ruta no encontrada',
        message: `La ruta ${req.url} no existe`,
        timestamp: new Date().toISOString()
      });
    });

    // Middleware para manejar errores generales
    this.app.use((error, req, res, next) => {
      this.appController.handleError(error, req, res);
    });

    // Manejo de errores no capturados
    process.on('uncaughtException', (error) => {
      console.error('Excepción no capturada:', error);
      this.appController.handleError(error);
    });

    process.on('unhandledRejection', (reason, promise) => {
      console.error('Promesa rechazada no manejada:', reason);
      this.appController.handleError(new Error(reason));
    });
  }

  /**
   * Inicia el servidor
   */
  start() {
    try {
      this.server.listen(config.server.port, config.server.host, () => {
        console.log('='.repeat(50));
        console.log(`🚀 Servidor iniciado en http://${config.server.host}:${config.server.port}`);
        console.log(`📱 Aplicación: ${config.app.name} v${config.app.version}`);
        console.log(`🔧 Entorno: ${process.env.NODE_ENV || 'development'}`);
        console.log(`⏰ Iniciado: ${new Date().toLocaleString()}`);
        console.log('='.repeat(50));
      });
    } catch (error) {
      console.error('Error al iniciar el servidor:', error);
      process.exit(1);
    }
  }

  /**
   * Detiene el servidor
   */
  stop() {
    if (this.server) {
      this.server.close(() => {
        console.log('Servidor detenido correctamente');
        process.exit(0);
      });
    }
  }
}

// Crear y iniciar el servidor
const server = new ChatServer();

// Manejar señales de terminación
process.on('SIGINT', () => {
  console.log('\n🛑 Recibida señal SIGINT, cerrando servidor...');
  server.stop();
});

process.on('SIGTERM', () => {
  console.log('\n🛑 Recibida señal SIGTERM, cerrando servidor...');
  server.stop();
});

// Iniciar el servidor
server.start();

module.exports = ChatServer;
