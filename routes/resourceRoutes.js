const express = require("express");
const router = express.Router();
const upload = require("../middlewares/upload");
const resourceController = require("../controllers/resourceController");

// Admin EJS routes
router.get("/", resourceController.showAll);
router.get("/add", resourceController.showAddForm);
router.post("/add", upload.single("pdfFile"), resourceController.create);
router.get("/edit/:id", resourceController.showEditForm);
router.post("/edit/:id", upload.single("pdfFile"), resourceController.update);
router.get("/delete/:id", resourceController.delete);
// ajax route
router.get( "/subjects-by-class/:classId",
  resourceController.getSubjectsByClass
);
module.exports = router;
