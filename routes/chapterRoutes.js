const express = require("express");
const router = express.Router({ mergeParams: true });
const chapterController = require("../controllers/chapterController");
const contentRoutes = require("./contentRoutes");

// Chapter CRUD routes
router.get("/", chapterController.getChaptersBySubject);
router.get("/add", chapterController.showAddForm);
router.post("/add", chapterController.addChapter);
router.get("/edit/:id", chapterController.showEditForm);
router.post("/edit/:id", chapterController.updateChapter);
router.get("/delete/:id", chapterController.deleteChapter);

// Mount content routes
router.use("/:chapterId/content", contentRoutes);

// ✅ Toggle route
router.post("/toggle/:id", chapterController.toggleChapterStatus);
module.exports = router;
