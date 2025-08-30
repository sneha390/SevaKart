import express from "express";
import Delivery from "../models/Delivery.js";
// import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// APIs
// Create a new delivery request
router.post("/", async (req, res) => {
  const { orderId, customerDetails, deliveryType } = req.body;

  // Validate request body
  if (!orderId || !customerDetails || !deliveryType) {
    return res.status(400).json({ message: "Missing required fields" });
  }
  if (
    !customerDetails.name ||
    !customerDetails.address ||
    !customerDetails.phone
  ) {
    return res.status(400).json({ message: "Customer details incomplete" });
  }
  if (!["Donation", "FoodOrder"].includes(deliveryType)) {
    return res.status(400).json({ message: "Invalid delivery type" });
  }

  try {
    // Check if orderId is unique
    const existingDelivery = await Delivery.findOne({ orderId });
    if (existingDelivery) {
      return res.status(400).json({ message: "Order ID already exists" });
    }

    const delivery = new Delivery({
      orderId,
      customerDetails,
      deliveryType,
      status: "Pending",
    });

    await delivery.save();
    res.status(201).json({ message: "Delivery created", delivery });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error creating delivery", error: error.message });
  }
});

// Get all pending delivery requests
router.get("/", async (req, res) => {
  const deliveries = await Delivery.find({ status: "Pending" });
  res.json(deliveries);
});

// Accept a delivery request
router.put("/:id/accept", async (req, res) => {
  const delivery = await Delivery.findById(req.params.id);
  if (!delivery || delivery.status !== "Pending") {
    return res.status(400).json({ message: "Invalid request" });
  }
  delivery.status = "Accepted";
  delivery.deliveryPersonId = "Tejas"; // req.user.id;
  await delivery.save();
  res.json({ message: "Delivery accepted", delivery });
});

// Find delivery by id
router.get("/:id", async (req, res) => {
  const delivery = await Delivery.findById(req.params.id);
  if (!delivery ) {
    return res.status(404).json({ message: "Delivery not found" });
  }
  
  res.json({ delivery });
});

// Complete a delivery request
router.put("/:id/complete", async (req, res) => {
  const delivery = await Delivery.findById(req.params.id);
  if (
    !delivery ||
    delivery.status !== "Accepted" ||
    delivery.deliveryPersonId !== "Tejas" //        req.user.id
  ) {
    return res.status(400).json({ message: "Invalid request" });
  }
  delivery.status = "Completed";
  delivery.completedAt = new Date();
  await delivery.save();
  res.json({ message: "Delivery completed", delivery });
});

// Reject a delivery request
router.put("/:id/reject", async (req, res) => {
  const delivery = await Delivery.findById(req.params.id);
  if (!delivery || delivery.status !== "Pending") {
    return res.status(400).json({ message: "Invalid request" });
  }
  delivery.status = "Rejected";
  await delivery.save();
  res.json({ message: "Delivery rejected", delivery });
});

export default router;