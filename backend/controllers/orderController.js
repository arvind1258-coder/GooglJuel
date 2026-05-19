const { getData, saveData } = require('../utils/db');
const { v4: uuidv4 } = require('uuid');

exports.createOrder = (req, res) => {
  const orders = getData('orders');
  const newOrder = {
    id: `ORD-${Date.now()}`,
    userId: req.user.id,
    items: req.body.items,
    totalAmount: req.body.totalAmount,
    deliveryAddress: req.body.deliveryAddress,
    deliverySlot: req.body.deliverySlot,
    paymentStatus: 'pending',
    orderStatus: 'confirmed',
    createdAt: new Date().toISOString()
  };
  orders.push(newOrder);
  saveData('orders', orders);
  res.status(201).json(newOrder);
};

exports.getUserOrders = (req, res) => {
  const orders = getData('orders');
  const userOrders = orders.filter(o => o.userId === req.user.id);
  res.status(200).json(userOrders);
};

exports.getAllOrders = (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const orders = getData('orders');
  res.status(200).json(orders);
};

exports.updateOrderStatus = (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
  const orders = getData('orders');
  const index = orders.findIndex(o => o.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Order not found' });

  orders[index].orderStatus = req.body.status;
  saveData('orders', orders);
  res.status(200).json(orders[index]);
};
