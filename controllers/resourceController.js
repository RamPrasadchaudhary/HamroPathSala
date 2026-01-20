const Resource = require("../models/Resource");
const Class = require("../models/Class");
const Subject = require("../models/Subject");
const Chapter = require("../models/Chapter");
const fs = require("fs");
const path = require("path");

// 🏠 Show all resources (admin view)
exports.showAll = async (req, res) => {
  const resources = await Resource.find()
    .populate("classId subjectId chapterId")
    .sort({ uploadedAt: -1 });
  res.render("admin/resources/index", { resources });
};

// ➕ Show add form
exports.showAddForm = async (req, res) => {
  try {
    const classes = await Class.find();
    const subjects = await Subject.find();
    const chapters = await Chapter.find();

    res.render("admin/resources/add", { classes, subjects, chapters });
  } catch (err) {
    console.error("Error loading form:", err);
    res.status(500).send("Error loading add form");
  }
};


// 🧾 Handle add resource
exports.create = async (req, res) => {
  try {
    const { classId, subjectId, chapterId, title, type } = req.body;
    const pdfFile = req.file ? req.file.filename : null;
    await Resource.create({ classId, subjectId, chapterId, title, type, pdfFile });
    res.redirect("/admin/resources");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding resource");
  }
};

// ✏️ Show edit form
exports.showEditForm = async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  const classes = await Class.find();
  const subjects = await Subject.find();
  const chapters = await Chapter.find();
  res.render("admin/resources/edit", { resource, classes, subjects, chapters });
};

// 💾 Handle update
exports.update = async (req, res) => {
  try {
    const { title, type, classId, subjectId, chapterId } = req.body;
    const resource = await Resource.findById(req.params.id);
    if (!resource) return res.status(404).send("Resource not found");

    if (req.file) {
      const oldPath = path.join(__dirname, "../uploads", resource.pdfFile);
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
      resource.pdfFile = req.file.filename;
    }

    resource.title = title;
    resource.type = type;
    resource.classId = classId;
    resource.subjectId = subjectId;
    resource.chapterId = chapterId;

    await resource.save();
    res.redirect("/admin/resources");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating resource");
  }
};

// 🗑️ Delete resource
exports.delete = async (req, res) => {
  const resource = await Resource.findById(req.params.id);
  if (!resource) return res.status(404).send("Not found");
  const filePath = path.join(__dirname, "../uploads", resource.pdfFile);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  await Resource.findByIdAndDelete(req.params.id);
  res.redirect("/admin/resources");
};
// 📚 Get subjects by class (for dependent dropdown)
exports.getSubjectsByClass = async (req, res) => {
  try {
    const subjects = await Subject.find({ classId: req.params.classId }).sort({
      name: 1,
    });

    res.json(subjects);
  } catch (err) {
    console.error("Error fetching subjects:", err);
    res.status(500).json({ message: "Error fetching subjects" });
  }
};
