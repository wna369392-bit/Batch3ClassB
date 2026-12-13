import { Router } from "express";
import prisma from "../config/db.js";
const router = Router();

// Get all orders api route
router.get("/", async (req, res) => {
  try {
    const allOrders = await prisma.order.findMany({
      orderBy: {
        id: "asc",
      },
    });
    res.json(allOrders);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// Get order by id api route
router.get("/:id", async (req, res) => {
  const orderId = parseInt(req.params.id);
  try {
    const order = await prisma.order.findUnique({
      where: {
        id: orderId,
      },
    });
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json(order);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// Create a new order api route
router.post("/", async (req, res) => {
  try {
    const { product_id, quantity_ordered, order_date } = req.body;
    const newOrder = await prisma.order.create({
      data: {
        product_id: Number(product_id),
        quantity_ordered: Number(quantity_ordered),
        ...(order_date !== undefined && { order_date }),
      },
    });
    res.status(201).json({
      message: "Order created successfully",
      data: newOrder,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// Update an existing order api route
router.put("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { product_id, quantity_ordered, order_date } = req.body;

    const orderToUpdate = await prisma.order.findUnique({
      where: {
        id: id,
      },
    });
    if (!orderToUpdate) {
      return res.status(404).json({ message: "Order not found to update" });
    }

    const updatedOrder = await prisma.order.update({
      where: {
        id: id,
      },
      data: {
        product_id:
          product_id !== undefined
            ? Number(product_id)
            : orderToUpdate.product_id,
        quantity_ordered:
          quantity_ordered !== undefined
            ? Number(quantity_ordered)
            : orderToUpdate.quantity_ordered,
        order_date: order_date ?? orderToUpdate.order_date,
      },
    });
    res.json({
      message: "Order updated successfully",
      data: updatedOrder,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

// Delete an order (with manual id check)
router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const orderToDelete = await prisma.order.findUnique({
      where: { id: id },
    });
    if (!orderToDelete) {
      return res.status(404).json({ message: "Order not found to delete" });
    }

    const deletedOrder = await prisma.order.delete({
      where: { id: id },
    });

    res.json({
      message: "Order deleted successfully",
      data: deletedOrder,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
});

export default router;
