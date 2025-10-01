class GetProductById {
  constructor(productRepo) {
    this.productRepo = productRepo;
  }

  async execute(id) {
    return await this.productRepo.getById(id);
  }
}

module.exports = GetProductById;
