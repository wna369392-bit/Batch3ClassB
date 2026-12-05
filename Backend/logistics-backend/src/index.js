import express from "express";
import dotenv from "dotenv";
import customerRoutes from "./routes/customer-routes.js";
import productRoutes from "./routes/product-routes.js";
import orderRoutes from "./routes/order-routes.js";

dotenv.config();

//client call url http://localhost:5000/
const app = express();

app.use(express.json()); //Middleware tp parse JSON request bodies
const PORT = process.env.PORT || 5000;

//customer routes
app.use("/api/customers", customerRoutes);

// product routes
app.use("/api/products", productRoutes);

// order routes
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("Welcome to the Logistics Backend!.This is the Home Route.");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
