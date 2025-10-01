class CreateProduct {
  constructor(productRepo) {
    this.productRepo = productRepo;
  }

  async execute({ nombre, descripcion, precio, stock, categoria }) {
    if (!nombre || precio == null || stock == null) {
      throw { status: 400, message: 'nombre, precio y stock son requeridos' };
    }
    const created = await this.productRepo.create({ nombre, descripcion, precio, stock, categoria });
    return created;
  }
}

module.exports = CreateProduct;
