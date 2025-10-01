class GetOrderById {
  constructor(orderRepo) {
    this.orderRepo = orderRepo;
  }

  async execute(id) {
    return await this.orderRepo.getById(id);
  }
}

module.exports = GetOrderById;
