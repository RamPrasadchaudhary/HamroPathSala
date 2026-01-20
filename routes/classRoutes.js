const express = require("express");
const router = express.Router();
const classController = require("../controllers/classController");
const subjectRoutes = require("./subjectRoutes");

// Class routes
router.get("/", classController.getAllClasses);
router.get("/add", classController.showAddForm);
router.post("/add", classController.addClass);
router.get("/edit/:id", classController.showEditForm);
router.post("/edit/:id", classController.updateClass);
router.get("/delete/:id", classController.deleteClass);

// ✅ Mount subjects routes
router.use("/:classId/subjects", subjectRoutes);

// routes/classRoutes.js  toggle class status
router.post("/toggle-status/:id", classController.toggleClassStatus);


module.exports = router;
