import { Router } from "express";
import prisma from "../config/db.js";
const router = Router();

// Get all products api route
router.get("/", async (req, res) => {
  try {
    const allProducts = await prisma.product.findMany({
      orderBy: {
        id: "asc",
      },
    });
    res.json(allProducts);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// Get product by id api route
router.get("/:id", async (req, res) => {
  const productId = parseInt(req.params.id);
  try {
    const product = await prisma.product.findUnique({
      where: {
        id: productId,
      },
    });
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// Create a new product api route
router.post("/", async (req, res) => {
  try {
    const { name, price, stock_quantity } = req.body;
    const newProduct = await prisma.product.create({
      data: {
        name: name,
        price: Number(price),
        stock_quantity: Number(stock_quantity),
      },
    });
    res.status(201).json({
      message: "Product created successfully",
      data: newProduct,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// Update an existing product api route
router.put("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, price, stock_quantity } = req.body;

    const productToUpdate = await prisma.product.findUnique({
      where: {
        id: id,
      },
    });
    if (!productToUpdate) {
      return res.status(404).json({ message: "Product not found to update" });
    }

    const updatedProduct = await prisma.product.update({
      where: {
        id: id,
      },
      data: {
        name: name ?? productToUpdate.name,
        price: price !== undefined ? Number(price) : productToUpdate.price,
        stock_quantity:
          stock_quantity !== undefined
            ? Number(stock_quantity)
            : productToUpdate.stock_quantity,
      },
    });
    res.json({
      message: "Product updated successfully",
      data: updatedProduct,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// Delete a product (with manual id check)
router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const productToDelete = await prisma.product.findUnique({
      where: { id: id },
    });
    if (!productToDelete) {
      return res.status(404).json({ message: "Product not found to delete" });
    }

    const deletedProduct = await prisma.product.delete({
      where: { id: id },
    });

    res.json({
      message: "Product deleted successfully",
      data: deletedProduct,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
});

export default router;
