const express = require("express");
const router = express.Router();
const resourceController = require("../../controllers/api/resourceController");

// Public API routes
router.get("/", resourceController.getResources);
router.get("/filter", resourceController.getResourcesFiltered);
router.get("/:id", resourceController.getResourceById);

// dependent dropdowns
router.get("/classes/:classId/subjects", resourceController.getSubjectsByClass);
router.get("/subjects/:subjectId/chapters", resourceController.getChaptersBySubject);

module.exports = router;
