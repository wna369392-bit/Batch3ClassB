import express from "express";
const router = express.Router();

const customers = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
];

//Get all customers api route
router.get("/", (req, res) => {
  res.json(customers);
});

//get customer by id api route
router.get("/:id", (req, res) => {
  const customerId = parseInt(req.params.id);
  const customer = customers.find((c) => c.id === customerId);
  if (!customer) {
    res.status(404).json({ message: "Customer not found" });
  }
  res.json(customer);
});

// create a new customer api route
router.post("/", (req, res) => {
  const { name, email } = req.body;
  const newCustomer = {
    id: customers.length + 1,
    name,
    email,
  };
  customers.push(newCustomer);
  res.status(201).json({
    message: "Customer created successfully",
    data: newCustomer,
  });
});

//update a existing customer api route
router.put("/:id", (req, res) => {
  const customerId = parseInt(req.params.id);
  const customerIndex = customers.findIndex((c) => c.id === customerId);

  if (customerIndex === -1) {
    return res.status(404).json({ message: "Customer not found" });
  }

  const { name, email } = req.body;
  customers[customerIndex] = {
    ...customers[customerIndex],
    ...(name !== undefined && { name }),
    ...(email !== undefined && { email }),
  };

  res.json({
    message: "Customer updated successfully",
    data: customers[customerIndex],
  });
});

// delete a customer api route
router.delete("/:id", (req, res) => {
  const customerId = parseInt(req.params.id);
  const customerIndex = customers.findIndex((c) => c.id === customerId);
  if (customerIndex === -1) {
    res.status(404).json({ message: "Customer not found" });
  }
  const deleteCustomer = customers[customerIndex];
  customers.splice(customerIndex, 1);
  res.json({ message: "Customer deleted successfully", data: deleteCustomer });
});

export default router;
