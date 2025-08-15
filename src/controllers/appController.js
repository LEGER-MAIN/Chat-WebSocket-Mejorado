/**
 * @fileoverview Controlador principal de la aplicación
 * @author Chat WebSocket App
 * @version 1.0.0
 */

/**
 * Clase principal del controlador de la aplicación
 */
class AppController {
  constructor() {
    this.startTime = new Date();
  }

  /**
   * Obtiene información del estado de la aplicación
   * @returns {Object} Información del estado
   */
  getAppStatus() {
    return {
      status: 'running',
      startTime: this.startTime,
      uptime: process.uptime(),
      memory: process.memoryUsage(),
      nodeVersion: process.version,
      platform: process.platform
    };
  }

  /**
   * Maneja errores de la aplicación
   * @param {Error} error - Error a manejar
   * @param {Object} req - Objeto de solicitud (opcional)
   * @param {Object} res - Objeto de respuesta (opcional)
   */
  handleError(error, req = null, res = null) {
    console.error('Error en la aplicación:', error);
    
    if (res) {
      res.status(500).json({
        error: 'Error interno del servidor',
        message: error.message,
        timestamp: new Date().toISOString()
      });
    }
  }

  /**
   * Valida la configuración de la aplicación
   * @returns {boolean} True si la configuración es válida
   */
  validateConfig() {
    const requiredEnvVars = ['NODE_ENV'];
    const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
    
    if (missingVars.length > 0) {
      console.warn(`Variables de entorno faltantes: ${missingVars.join(', ')}`);
      return false;
    }
    
    return true;
  }
}

module.exports = AppController;
