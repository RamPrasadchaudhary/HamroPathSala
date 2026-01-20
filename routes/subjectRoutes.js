const express = require("express");
const router = express.Router({ mergeParams: true }); // ✅ mergeParams is required
const subjectController = require("../controllers/subjectController");
const chapterRoutes = require("./chapterRoutes");

router.get("/", subjectController.getSubjectsByClass);
router.get("/add", subjectController.showAddForm);
router.post("/add", subjectController.addSubject);
router.get("/edit/:id", subjectController.showEditForm);
router.post("/edit/:id", subjectController.updateSubject);
router.get("/delete/:id", subjectController.deleteSubject);

// ✅ New Toggle Active/Inactive Route
router.get("/toggle/:id", subjectController.toggleSubjectStatus);

// After all subject routes
router.use("/:subjectId/chapters", chapterRoutes);
module.exports = router;
