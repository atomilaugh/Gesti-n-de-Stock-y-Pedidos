class Order {
  constructor({ id, usuarioId, total, estado = 'activo', detalles = [], createdAt }) {
    this.id = id;
    this.usuarioId = usuarioId;
    this.total = total;
    this.estado = estado;
    this.detalles = detalles;
    this.createdAt = createdAt || new Date();
  }
}

module.exports = Order;
