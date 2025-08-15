/**
 * @fileoverview Rutas de API para la aplicación de chat
 * @author Chat WebSocket App
 * @version 1.0.0
 */

const express = require('express');
const router = express.Router();

/**
 * @route GET /api/health
 * @desc Verificar el estado de salud de la API
 * @access Public
 */
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'API funcionando correctamente',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

/**
 * @route GET /api/info
 * @desc Obtener información de la aplicación
 * @access Public
 */
router.get('/info', (req, res) => {
  res.status(200).json({
    name: 'Chat WebSocket App',
    version: '1.0.0',
    description: 'Aplicación de chat en tiempo real usando WebSockets',
    technologies: ['Node.js', 'Express', 'Socket.IO'],
    author: 'Chat WebSocket App Team'
  });
});

/**
 * @route GET /api/stats
 * @desc Obtener estadísticas del servidor (requiere acceso al controlador de socket)
 * @access Public
 */
router.get('/stats', (req, res) => {
  // Esta ruta se puede usar para obtener estadísticas del servidor
  // Se puede conectar con el controlador de socket para obtener datos en tiempo real
  res.status(200).json({
    message: 'Endpoint de estadísticas disponible',
    note: 'Conectar con SocketController para datos en tiempo real'
  });
});

module.exports = router;
