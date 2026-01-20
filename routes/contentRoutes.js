const express = require("express");
const router = express.Router({ mergeParams: true });
const contentController = require("../controllers/contentController");

// GET all content for a chapter
router.get("/", contentController.getContentByChapter);

// Add content
router.get("/add", contentController.showAddForm);
router.post("/add", contentController.addContent);

// Edit content
router.get("/edit/:id", contentController.showEditForm);
router.post("/edit/:id", contentController.updateContent);

// Delete content
router.get("/delete/:id", contentController.deleteContent);

module.exports = router;
