const { getData, saveData } = require('../utils/db');
const { v4: uuidv4 } = require('uuid');

exports.getProducts = (req, res) => {
  const products = getData('products');
  res.status(200).json(products);
};

exports.getProductById = (req, res) => {
  const products = getData('products');
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.status(200).json(product);
};

exports.createProduct = (req, res) => {
  const products = getData('products');
  const newProduct = {
    id: uuidv4(),
    ...req.body,
    image: req.file ? `/uploads/${req.file.filename}` : req.body.image
  };
  products.push(newProduct);
  saveData('products', products);
  res.status(201).json(newProduct);
};

exports.updateProduct = (req, res) => {
  const products = getData('products');
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Product not found' });

  products[index] = {
    ...products[index],
    ...req.body,
    image: req.file ? `/uploads/${req.file.filename}` : (req.body.image || products[index].image)
  };
  saveData('products', products);
  res.status(200).json(products[index]);
};

exports.deleteProduct = (req, res) => {
  const products = getData('products');
  const filtered = products.filter(p => p.id !== req.params.id);
  saveData('products', filtered);
  res.status(200).json({ message: 'Product deleted' });
};
