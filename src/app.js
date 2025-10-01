const express = require('express');
const cors = require('cors');
const authRoutes = require('./infrastructure/routes/authRoutes');
const productRoutes = require('./infrastructure/routes/productRoutes');
const orderRoutes = require('./infrastructure/routes/orderRoutes');
const errorHandler = require('./interfaces/middlewares/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.use(errorHandler);

module.exports = app;
