const express = require("express");
const logger = require("./middlewares/logger");
const productRoutes = require("./routes/productRoutes");

const app = express();
const port = 5000;

// Middlewares
app.use(logger);

// Routes
app.use("/product", productRoutes);

// RUN SERVER
app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
