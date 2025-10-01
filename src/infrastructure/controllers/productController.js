const ProductRepository = require('../repositories/ProductRepositoryMongo');
const CreateProduct = require('../../application/use-cases/products/CreateProduct');
const GetProducts = require('../../application/use-cases/products/GetProducts');
const productRepo = new ProductRepository();

const createProductUC = new CreateProduct(productRepo);
const getProductsUC = new GetProducts(productRepo);

exports.create = async (req, res, next) => {
  try {
    const created = await createProductUC.execute(req.body);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const products = await getProductsUC.execute();
    res.json(products);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const ProductRepo = productRepo;
    const product = await ProductRepo.getById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const updated = await productRepo.update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const removed = await productRepo.delete(req.params.id);
    if (!removed) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json({ message: 'Producto eliminado' });
  } catch (err) {
    next(err);
  }
};
