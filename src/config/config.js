/**
 * @fileoverview Configuración centralizada de la aplicación
 * @author Chat WebSocket App
 * @version 1.0.0
 */

/**
 * Configuración del servidor
 */
const serverConfig = {
  port: process.env.PORT || 4000,
  host: process.env.HOST || 'localhost'
};

/**
 * Configuración de Socket.IO
 */
const socketConfig = {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  },
  pingTimeout: 60000,
  pingInterval: 25000
};

/**
 * Configuración de la aplicación
 */
const appConfig = {
  name: 'Chat WebSocket App',
  version: '1.0.0',
  description: 'Aplicación de chat en tiempo real usando WebSockets'
};

module.exports = {
  server: serverConfig,
  socket: socketConfig,
  app: appConfig
};
