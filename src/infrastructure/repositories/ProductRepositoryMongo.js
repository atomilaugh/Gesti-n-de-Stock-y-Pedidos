const ProductModel = require('../models/ProductModel');

class ProductRepositoryMongo {
  async create(data) {
    const p = new ProductModel(data);
    return await p.save();
  }

  async getAll() {
    return await ProductModel.find().lean();
  }

  async getById(id) {
    return await ProductModel.findById(id).lean();
  }

  async update(id, data) {
    return await ProductModel.findByIdAndUpdate(id, data, { new: true }).lean();
  }

  async delete(id) {
    return await ProductModel.findByIdAndDelete(id).lean();
  }

  async decreaseStock(id, amount) {
    return await ProductModel.findOneAndUpdate(
      { _id: id, stock: { $gte: amount } },
      { $inc: { stock: -amount } },
      { new: true }
    );
  }

  async increaseStock(id, amount) {
    return await ProductModel.findByIdAndUpdate(id, { $inc: { stock: amount } }, { new: true });
  }
}

module.exports = ProductRepositoryMongo;
