const express = require("express");
const router = express.Router();
const classController = require("../../controllers/api/classController");

// Get all classes
router.get("/", classController.getAllClasses);

// Get single class
router.get("/:id", classController.getClassById);

module.exports = router;
