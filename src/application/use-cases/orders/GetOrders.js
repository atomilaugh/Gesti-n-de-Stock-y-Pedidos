class GetOrders {
  constructor(orderRepo) {
    this.orderRepo = orderRepo;
  }

  async execute() {
    return await this.orderRepo.getAll();
  }
}

module.exports = GetOrders;
