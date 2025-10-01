class DeleteProduct {
  constructor(productRepo) {
    this.productRepo = productRepo;
  }

  async execute(id) {
    return await this.productRepo.delete(id);
  }
}

module.exports = DeleteProduct;
