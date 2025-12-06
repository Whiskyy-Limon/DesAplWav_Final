const Sale = require('../models/Sale');

exports.getSalesSummary = async (req, res, next) => {
  try {
    // Total sales count and amount
    const sales = await Sale.find()
      .populate('clientId', 'name')
      .populate('products.productId', 'name');

    const totalVentas = sales.length;
    const montoTotal = sales.reduce((sum, sale) => sum + sale.total, 0);

    // Most sold product
    const productCount = {};
    sales.forEach(sale => {
      sale.products.forEach(item => {
        const name = item.productId.name;
        productCount[name] = (productCount[name] || 0) + item.quantity;
      });
    });
    const productoMásVendido = Object.keys(productCount).length > 0
      ? Object.entries(productCount).sort((a, b) => b[1] - a[1])[0]
      : null;

    // Client with most purchases
    const clientCount = {};
    sales.forEach(sale => {
      const name = sale.clientId.name;
      clientCount[name] = (clientCount[name] || 0) + 1;
    });
    const clienteConMásCompras = Object.keys(clientCount).length > 0
      ? Object.entries(clientCount).sort((a, b) => b[1] - a[1])[0]
      : null;

    res.json({
      totalVentas,
      montoTotal: montoTotal.toFixed(2),
      productoMásVendido: productoMásVendido ? { nombre: productoMásVendido[0], cantidad: productoMásVendido[1] } : null,
      clienteConMásCompras: clienteConMásCompras ? { nombre: clienteConMásCompras[0], compras: clienteConMásCompras[1] } : null
    });
  } catch (err) { next(err); }
};
