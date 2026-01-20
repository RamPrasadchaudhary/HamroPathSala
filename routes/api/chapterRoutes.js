const express = require("express");
const router = express.Router({ mergeParams: true }); // <-- very important
const chapterController = require("../../controllers/api/chapterController");

// Get all chapters for a subject
router.get("/", chapterController.getChaptersBySubject);

// Add a new chapter
router.post("/", chapterController.addChapter);

// Get a single chapter
router.get("/:id", chapterController.getChapterById);

// Update a chapter
router.put("/:id", chapterController.updateChapter);

// Delete a chapter
router.delete("/:id", chapterController.deleteChapter);

// Toggle active/inactive status
router.patch("/:id/toggle", chapterController.toggleChapterStatus);

module.exports = router;
