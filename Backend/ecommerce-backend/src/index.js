import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Welcome to the Ecommerce Backend!.This is the Home Route.");
});

app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${5000}`);
});
