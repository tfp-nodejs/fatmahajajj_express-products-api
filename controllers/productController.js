const product = require("../products");

// GET ALL PRODUCTS (+ optional category filter)
const getAllProducts = (req, res) => {
  const { category } = req.query;

  if (category) {
    const filtered = product.filter(
      (pro) => pro.category.toLowerCase() === category.toLowerCase(),
    );
    return res.json(filtered);
  }

  res.json(product);
};

// GET PRODUCT BY ID
const getProductById = (req, res) => {
  const found = product.find((pro) => pro.id === req.productId);
  if (!found) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(found);
};

module.exports = {
  getAllProducts,
  getProductById,
};
