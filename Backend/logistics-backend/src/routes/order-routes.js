import express from "express";
const router = express.Router();

const orders = [
  { id: 1, product_id: 1, quantity_ordered: 2, order_date: "2026-12-05" },
  { id: 2, product_id: 2, quantity_ordered: 1, order_date: "2026-12-05" },
];

router.get("/", (req, res) => {
  res.json(orders);
});

router.get("/:id", (req, res) => {
  const orderId = parseInt(req.params.id);
  const order = orders.find((o) => o.id === orderId);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }
  res.json(order);
});

router.post("/", (req, res) => {
  const { product_id, quantity_ordered, order_date } = req.body;
  const newOrder = {
    id: orders.length + 1,
    product_id,
    quantity_ordered,

    order_date: order_date || new Date().toISOString().split("T")[0],
  };
  orders.push(newOrder);
  res.status(201).json({
    message: "Order created successfully",
    data: newOrder,
  });
});

//update a existing order api route
router.put("/:id", (req, res) => {
  const orderId = parseInt(req.params.id);
  const orderIndex = orders.findIndex((o) => o.id === orderId);

  if (orderIndex === -1) {
    return res.status(404).json({ message: "Order not found" });
  }

  const { product_id, quantity_ordered, order_date } = req.body;
  orders[orderIndex] = {
    ...orders[orderIndex],
    ...(product_id !== undefined && { product_id }),
    ...(quantity_ordered !== undefined && { quantity_ordered }),
    ...(order_date !== undefined && { order_date }),
  };

  res.json({
    message: "Order updated successfully",
    data: orders[orderIndex],
  });
});

// delete a order api route
router.delete("/:id", (req, res) => {
  const orderId = parseInt(req.params.id);
  const orderIndex = orders.findIndex((o) => o.id === orderId);

  if (orderIndex === -1) {
    return res.status(404).json({ message: "Order not found" });
  }

  const deletedOrder = orders.splice(orderIndex, 1)[0];

  res.json({
    message: "Order deleted successfully",
    data: deletedOrder,
  });
});

export default router;
