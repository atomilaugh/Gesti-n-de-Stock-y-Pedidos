class UpdateProduct {
  constructor(productRepo) {
    this.productRepo = productRepo;
  }

  async execute(id, data) {
    return await this.productRepo.update(id, data);
  }
}

module.exports = UpdateProduct;
