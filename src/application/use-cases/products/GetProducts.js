class GetProducts {
  constructor(productRepo) {
    this.productRepo = productRepo;
  }

  async execute() {
    return await this.productRepo.getAll();
  }
}

module.exports = GetProducts;
