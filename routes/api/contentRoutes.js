const express = require("express");
const router = express.Router({ mergeParams: true });
const contentController = require("../../controllers/api/contentController");

// Get all content for a chapter
router.get("/", contentController.getContentByChapter);

// Add content
router.post("/", contentController.addContent);

// Get single content
router.get("/:id", contentController.getContentById);

// Update content
router.put("/:id", contentController.updateContent);

// Delete content
router.delete("/:id", contentController.deleteContent);

module.exports = router;
