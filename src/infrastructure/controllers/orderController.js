const OrderRepository = require('../repositories/OrderRepositoryMongo');
const ProductRepository = require('../repositories/ProductRepositoryMongo');
const CreateOrderUC = require('../../application/use-cases/orders/CreateOrder');
const CancelOrderUC = require('../../application/use-cases/orders/CancelOrder');

const orderRepo = new OrderRepository();
const productRepo = new ProductRepository();

const createOrderUC = new CreateOrderUC(orderRepo, productRepo);
const cancelOrderUC = new CancelOrderUC(orderRepo, productRepo);

exports.create = async (req, res, next) => {
  try {
    const usuarioId = req.user.id;
    const order = await createOrderUC.execute({ usuarioId, detalles: req.body.detalles });
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const orders = await orderRepo.getAll();
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const order = await orderRepo.getById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Pedido no encontrado' });
    res.json(order);
  } catch (err) {
    next(err);
  }
};

exports.cancel = async (req, res, next) => {
  try {
    const updated = await cancelOrderUC.execute({ orderId: req.params.id });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};
