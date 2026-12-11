const validatedId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ message: "invalid ProductId" });
  }
  req.productId = id;
  next();
};

module.exports = validatedId;
