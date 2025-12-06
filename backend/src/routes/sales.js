const express = require('express');
const router = express.Router();
const saleController = require('../controllers/saleController');
const auth = require('../middleware/auth');

// Read
router.get('/', auth, saleController.getSales);
router.get('/:id', auth, saleController.getSale);

// Create
router.post('/', auth, saleController.createSale);

// Delete
router.delete('/:id', auth, saleController.deleteSale);

module.exports = router;
