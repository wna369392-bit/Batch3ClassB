import { Router } from "express";
import prisma from "../config/db.js";
const router = Router();

//Get all customers api route
router.get("/", async (req, res) => {
  try {
    const allCustomers = await prisma.customer.findMany({
      orderBy: {
        id: "asc",
      },
    });
    res.json(allCustomers);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error ", error: error.message });
  }
});

//get customer by id api route
router.get("/:id", async (req, res) => {
  const customerId = parseInt(req.params.id);
  try {
    const customer = await prisma.customer.findUnique({
      where: {
        id: customerId,
      },
    });
    if (!customer) {
      res.status(404).json({ message: "Customer not found" });
    }
    res.json(customer);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

//create a new customer api route
router.post("/", async (req, res) => {
  try {
    const { name, email } = req.body;
    const existingCustomer = await prisma.customer.findUnique({
      where: {
        email: email,
      },
    });
    if (existingCustomer) {
      res
        .status(400)
        .json({ message: "Customer with this email already exists" });
      return;
    }
    //create a new customer
    const newCustomer = await prisma.customer.create({
      data: {
        name: name,
        email: email,
      },
    });
    res.status(201).json({
      message: "Customer created successfully",
      data: newCustomer,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

//Update a existing customer api route
router.put("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { name, email } = req.body;

    const customerToUpdate = await prisma.customer.findUnique({
      where: {
        id: id,
      },
    });
    if (!customerToUpdate) {
      return res.status(404).json({ message: "Customer not found to update" });
    }
    //check if the email is being updated and if it already exists
    if (email && email !== customerToUpdate.email) {
      const emailConflict = await prisma.customer.findUnique({
        where: {
          email: email,
        },
      });
      if (emailConflict) {
        return res
          .status(400)
          .json({ message: "Email is already taken by another customer" });
      }
    }
    //Safe to update
    const updatedCustomer = await prisma.customer.update({
      where: {
        id: id,
      },
      data: { name, email },
    });
    res.json({
      message: "Customer updated successfully",
      data: updatedCustomer,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
});

//Delete a customer (with manual id check)

router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    //step 1: Check if the customer exists before attempting to delete
    const customerToDelete = await prisma.customer.findUnique({
      where: { id: id },
    });
    if (!customerToDelete) {
      return res.status(404).json({ message: "Customer not found to delete" });
    }

    //step2: Safe to delete
    const deletedCustomer = await prisma.customer.delete({
      where: { id: id },
    });

    res.json({
      message: "Customer deleted  successfully",
      data: deletedCustomer,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
});
export default router;
