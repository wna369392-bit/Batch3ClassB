import express from "express";
const router = express.Router();

const products = [
  { id: 1, name: "Wireless Mouse", price: 35000, stock_quantity: 50 },
  { id: 2, name: "Mechanical Keyboard", price: 30000, stock_quantity: 30 },
];

router.get("/", (req, res) => {
  res.json(products);
});

router.get("/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
});

router.post("/", (req, res) => {
  const { name, price, stock_quantity } = req.body;
  const newProduct = {
    id: products.length + 1,
    name,
    price,
    stock_quantity,
  };
  products.push(newProduct);
  res.status(201).json({
    message: "Product created successfully",
    data: newProduct,
  });
});

//update a existing product api route
router.put("/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const productIndex = products.findIndex((p) => p.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, price, stock_quantity } = req.body;
  products[productIndex] = {
    ...products[productIndex],
    ...(name !== undefined && { name }),
    ...(price !== undefined && { price }),
    ...(stock_quantity !== undefined && { stock_quantity }),
  };

  res.json({
    message: "Product updated successfully",
    data: products[productIndex],
  });
});

// delete a product api route
router.delete("/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const productIndex = products.findIndex((p) => p.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const deletedProduct = products.splice(productIndex, 1)[0];

  res.json({
    message: "Product deleted successfully",
    data: deletedProduct,
  });
});
export default router;
