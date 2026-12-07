const express = require("express");
const port = 5000;
const product = require("./products");
const app = express();

// logger
const logger = (req, res, next) => {
  console.log(req.method, req.url);
  next();
};
app.use(logger);

// validate id
const validatedId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "invalid ProductId" });
  }
  req.productId = id;
  next();
};

// GET ALL PRODUCTS (+ optional category filter)
app.get("/product", (req, res) => {
  const { category } = req.query;

  if (category) {
    const filtered = product.filter(
      (pro) => pro.category.toLowerCase() === category.toLowerCase(),
    );
    return res.json(filtered);
  }

  res.json(product);
});

// GET PRODUCT BY ID
app.get("/product/:id", validatedId, (req, res) => {
  const found = product.find((pro) => pro.id === req.productId);
  if (!found) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(found);
});

// RUN SERVER
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
