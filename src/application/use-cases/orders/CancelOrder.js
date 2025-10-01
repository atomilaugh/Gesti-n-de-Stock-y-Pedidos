class CancelOrder {
  constructor(orderRepo, productRepo) {
    this.orderRepo = orderRepo;
    this.productRepo = productRepo;
  }

  async execute({ orderId }) {
    const order = await this.orderRepo.getById(orderId);
    if (!order) throw { status: 404, message: 'Pedido no encontrado' };
    if (order.estado === 'cancelado') throw { status: 400, message: 'Pedido ya cancelado' };

    for (const d of order.detalles) {
      await this.productRepo.increaseStock(d.productoId, d.cantidad);
    }

    const updated = await this.orderRepo.updateStatus(orderId, 'cancelado');
    return updated;
  }
}

module.exports = CancelOrder;
