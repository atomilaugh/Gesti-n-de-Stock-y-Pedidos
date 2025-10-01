require('dotenv').config();
const app = require('./app');
const connectDB = require('./infrastructure/db');
const PORT = process.env.PORT || 4000;

connectDB(process.env.MONGO_URI);

app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});

//PUT http://localhost:4000/api/orders/68dd580dde0ebfc3ef6873b0/cancel
// http://localhost:4000/api/orders
// POST http://localhost:4000/api/auth/register
// POST http://localhost:4000/api/auth/login
//  http://localhost:4000/api/products