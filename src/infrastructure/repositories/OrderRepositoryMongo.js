const OrderModel = require('../models/OrderModel');

class OrderRepositoryMongo {
  async create(data) {
    const o = new OrderModel(data);
    return await o.save();
  }

  async getAll() {
    return await OrderModel.find().populate('usuarioId', 'nombre email').lean();
  }

  async getById(id) {
    return await OrderModel.findById(id).populate('usuarioId', 'nombre email').lean();
  }

  async updateStatus(id, status) {
    return await OrderModel.findByIdAndUpdate(id, { estado: status }, { new: true }).lean();
  }
}

module.exports = OrderRepositoryMongo;
