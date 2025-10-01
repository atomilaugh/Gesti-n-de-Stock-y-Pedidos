class CreateOrder {
  constructor(orderRepo, productRepo) {
    this.orderRepo = orderRepo;
    this.productRepo = productRepo;
  }

  // payload: { usuarioId, detalles: [{ productoId, cantidad }] }
  async execute({ usuarioId, detalles }) {
    if (!usuarioId || !Array.isArray(detalles) || detalles.length === 0) {
      throw { status: 400, message: 'usuarioId y detalles son requeridos' };
    }

    let total = 0;
    const detallesParaGuardar = [];

    for (const d of detalles) {
      const { productoId, cantidad } = d;
      if (!productoId || !cantidad || cantidad <= 0) {
        throw { status: 400, message: 'cada detalle debe tener productoId y cantidad > 0' };
      }

      const product = await this.productRepo.getById(productoId);
      if (!product) throw { status: 404, message: `Producto ${productoId} no encontrado` };

      if (product.stock < cantidad) {
        throw { status: 400, message: `Stock insuficiente para ${product.nombre}` };
      }

      const updated = await this.productRepo.decreaseStock(productoId, cantidad);
      if (!updated) {
        throw { status: 400, message: `No se pudo reservar stock para ${product.nombre}` };
      }

      const subtotal = cantidad * product.precio;
      total += subtotal;
      detallesParaGuardar.push({
        productoId,
        cantidad,
        precioUnitario: product.precio,
        subtotal
      });
    }

    const order = await this.orderRepo.create({
      usuarioId,
      total,
      estado: 'activo',
      detalles: detallesParaGuardar
    });

    return order;
  }
}

module.exports = CreateOrder;
