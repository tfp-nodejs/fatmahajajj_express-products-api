const express = require("express");
const router = express.Router();

const validatedId = require("../middlewares/validateId");
const {
  getAllProducts,
  getProductById,
} = require("../controllers/productController");

router.get("/", getAllProducts);
router.get("/:id", validatedId, getProductById);

module.exports = router;
