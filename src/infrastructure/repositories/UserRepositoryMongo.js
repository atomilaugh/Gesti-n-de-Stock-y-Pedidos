const UserModel = require('../models/UserModel');

class UserRepositoryMongo {
  async create(userData) {
    const user = new UserModel(userData);
    return await user.save();
  }

  async findByEmail(email) {
    return await UserModel.findOne({ email }).lean();
  }

  async findById(id) {
    return await UserModel.findById(id).lean();
  }
}

module.exports = UserRepositoryMongo;
