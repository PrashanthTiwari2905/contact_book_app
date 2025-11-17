const express = require("express");
const router = express.Router();
const Contact = require("../models/contactModel");

// Create contact
router.post("/", async (req, res) => {
  try {
    console.log("📝 Incoming contact data:", req.body);
    const newContact = new Contact(req.body);
    const saved = await newContact.save();
    console.log("✅ Contact saved:", saved);
    res.json(saved);
  } catch (err) {
    console.log("❌ Error saving contact:", err.message);
    res.status(400).json({ message: err.message });
  }
});

// Read all contacts
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find();
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete contact
router.delete("/:id", async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ message: "Contact deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
