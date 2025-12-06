const Sale = require('../models/Sale');
const Client = require('../models/Client');
const Product = require('../models/Product');

exports.createSale = async (req, res, next) => {
  try {
    const { clientId, products } = req.body;
    if (!clientId || !products || products.length === 0) {
      return res.status(400).json({ message: 'clientId and products required' });
    }

    // Validate client exists
    const client = await Client.findById(clientId);
    if (!client) return res.status(404).json({ message: 'Client not found' });

    // Validate products and calculate total
    let total = 0;
    const validatedProducts = [];
    for (const item of products) {
      const product = await Product.findById(item.productId);
      if (!product) return res.status(404).json({ message: `Product ${item.productId} not found` });
      const subtotal = item.quantity * item.price;
      total += subtotal;
      validatedProducts.push({ productId: item.productId, quantity: item.quantity, price: item.price });
    }

    const sale = await Sale.create({ clientId, products: validatedProducts, total });
    res.status(201).json(sale);
  } catch (err) { next(err); }
};

exports.getSales = async (req, res, next) => {
  try {
    const sales = await Sale.find()
      .populate('clientId', 'name email')
      .populate('products.productId', 'name')
      .sort({ date: -1 });
    res.json(sales);
  } catch (err) { next(err); }
};

exports.getSale = async (req, res, next) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate('clientId')
      .populate('products.productId');
    if (!sale) return res.status(404).json({ message: 'Sale not found' });
    res.json(sale);
  } catch (err) { next(err); }
};

exports.deleteSale = async (req, res, next) => {
  try {
    await Sale.findByIdAndDelete(req.params.id);
    res.json({ message: 'Sale deleted' });
  } catch (err) { next(err); }
};
