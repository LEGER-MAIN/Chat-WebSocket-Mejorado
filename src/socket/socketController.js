/**
 * @fileoverview Controlador principal de Socket.IO para el chat
 * @author Chat WebSocket App
 * @version 1.0.0
 */

/**
 * Clase para manejar las conexiones y eventos de Socket.IO
 */
class SocketController {
  constructor() {
    /** @type {Set<string>} Conjunto de IDs de sockets conectados */
    this.connectedSockets = new Set();
    
    /** @type {number} Contador total de clientes conectados */
    this.totalClients = 0;
  }

  /**
   * Inicializa el controlador de Socket.IO
   * @param {Object} io - Instancia de Socket.IO
   */
  initialize(io) {
    this.io = io;
    
    // Configurar el evento de conexión
    io.on('connection', (socket) => this.handleConnection(socket));
    
    console.log('Socket.IO controller initialized');
  }

  /**
   * Maneja la conexión de un nuevo cliente
   * @param {Object} socket - Socket del cliente conectado
   */
  handleConnection(socket) {
    console.log(`Cliente conectado: ${socket.id}`);
    
    // Agregar socket a la lista de conectados
    this.connectedSockets.add(socket.id);
    this.totalClients = this.connectedSockets.size;
    
    // Emitir el total de clientes a todos
    this.broadcastClientCount();
    
    // Configurar eventos del socket
    this.setupSocketEvents(socket);
  }

  /**
   * Configura los eventos para un socket específico
   * @param {Object} socket - Socket del cliente
   */
  setupSocketEvents(socket) {
    // Evento de desconexión
    socket.on('disconnect', () => this.handleDisconnection(socket));
    
    // Evento de mensaje de chat
    socket.on('message', (data) => this.handleMessage(socket, data));
    
    // Evento de feedback (usuario escribiendo)
    socket.on('feedback', (data) => this.handleFeedback(socket, data));
  }

  /**
   * Maneja la desconexión de un cliente
   * @param {Object} socket - Socket del cliente desconectado
   */
  handleDisconnection(socket) {
    console.log(`Cliente desconectado: ${socket.id}`);
    
    // Remover socket de la lista de conectados
    this.connectedSockets.delete(socket.id);
    this.totalClients = this.connectedSockets.size;
    
    // Emitir el nuevo total de clientes
    this.broadcastClientCount();
  }

  /**
   * Maneja el envío de mensajes de chat
   * @param {Object} socket - Socket del remitente
   * @param {Object} data - Datos del mensaje
   */
  handleMessage(socket, data) {
    console.log(`Mensaje recibido de ${socket.id}:`, data);
    
    // Validar datos del mensaje
    if (!this.validateMessageData(data)) {
      console.warn('Datos de mensaje inválidos:', data);
      return;
    }
    
    // Agregar timestamp si no existe
    if (!data.dateTime) {
      data.dateTime = new Date();
    }
    
    // Transmitir mensaje a todos los demás clientes
    socket.broadcast.emit('chat-message', data);
  }

  /**
   * Maneja el feedback de escritura
   * @param {Object} socket - Socket del cliente
   * @param {Object} data - Datos del feedback
   */
  handleFeedback(socket, data) {
    // Transmitir feedback a todos los demás clientes
    socket.broadcast.emit('feedback', data);
  }

  /**
   * Valida los datos del mensaje
   * @param {Object} data - Datos a validar
   * @returns {boolean} True si los datos son válidos
   */
  validateMessageData(data) {
    return data && 
           typeof data.message === 'string' && 
           data.message.trim().length > 0 &&
           typeof data.name === 'string' && 
           data.name.trim().length > 0;
  }

  /**
   * Emite el conteo total de clientes a todos los conectados
   */
  broadcastClientCount() {
    this.io.emit('clients-total', this.totalClients);
    console.log(`Total de clientes conectados: ${this.totalClients}`);
  }

  /**
   * Obtiene estadísticas de conexión
   * @returns {Object} Estadísticas actuales
   */
  getStats() {
    return {
      totalClients: this.totalClients,
      connectedSockets: Array.from(this.connectedSockets)
    };
  }
}

module.exports = SocketController;
