const express = require("express");
const router = express.Router({ mergeParams: true });
const subjectController = require("../../controllers/api/subjectController");

// Get all subjects for a class
router.get("/", subjectController.getSubjectsByClass);

// Add a new subject
router.post("/", subjectController.addSubject);

// Get a single subject by ID
router.get("/:id", subjectController.getSubjectById);

// Update a subject
router.put("/:id", subjectController.updateSubject);

// Delete a subject
router.delete("/:id", subjectController.deleteSubject);

// Toggle active/inactive status
router.patch("/:id/toggle", subjectController.toggleSubjectStatus);

module.exports = router;
