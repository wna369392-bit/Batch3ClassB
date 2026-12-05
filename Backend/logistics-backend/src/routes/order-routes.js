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

export default router;
