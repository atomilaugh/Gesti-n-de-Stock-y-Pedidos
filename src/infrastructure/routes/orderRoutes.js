const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const auth = require('../../interfaces/middlewares/authMiddleware');

router.post('/', auth, orderController.create);
router.get('/', auth, orderController.getAll);
router.get('/:id', auth, orderController.getById);
router.put('/:id/cancel', auth, orderController.cancel);

module.exports = router;
