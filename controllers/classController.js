const Class = require("../models/Class");
const Subject = require("../models/Subject");
// Show all classes
exports.getAllClasses = async (req, res) => {
  try {
    const classes = await Class.find();
    res.render("admin/classes/index", { classes });
  } catch (error) {
    req.flash("error_msg", "Error loading classes");
    res.redirect("/");
  }
};

// Show add form
exports.showAddForm = (req, res) => {
  res.render("admin/classes/add");
};

// Add new class
exports.addClass = async (req, res) => {
  try {
    await Class.create({ name: req.body.name, description: req.body.description });
    req.flash("success_msg", "✅ Class added successfully!");
    res.redirect("/admin/classes");
  } catch (error) {
    req.flash("error_msg", "❌ Error adding class: " + error.message);
    res.redirect("/admin/classes/add");
  }
};

// Show edit form
exports.showEditForm = async (req, res) => {
  try {
    const classItem = await Class.findById(req.params.id);
    if (!classItem) {
      req.flash("error_msg", "Class not found");
      return res.redirect("/admin/classes");
    }
    res.render("admin/classes/edit", { classItem });
  } catch (error) {
    req.flash("error_msg", "Error loading edit form");
    res.redirect("/admin/classes");
  }
};

// Update class
exports.updateClass = async (req, res) => {
  try {
    await Class.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      description: req.body.description,
    });
    req.flash("success_msg", "✅ Class updated successfully!");
    res.redirect("/admin/classes");
  } catch (error) {
    req.flash("error_msg", "❌ Error updating class");
    res.redirect("/admin/classes");
  }
};

exports.deleteClass = async (req, res) => {
  try {
    const classId = req.params.id;

    if (!classId) {
      req.flash("error_msg", "Invalid class ID.");
      return res.redirect("/admin/classes");
    }

    const subjectCount = await Subject.countDocuments({ classId });
    console.log("Class ID:", classId, " | Subjects linked:", subjectCount);

    if (subjectCount > 0) {
      req.flash(
        "error_msg",
        "⚠️ Cannot delete this class because it has subjects linked."
      );
      return res.redirect("/admin/classes");
    }

    const deletedClass = await Class.findByIdAndDelete(classId);
    if (!deletedClass) {
      req.flash("error_msg", "❌ Class not found.");
      return res.redirect("/admin/classes");
    }

    req.flash("success_msg", "🗑️ Class deleted successfully!");
    res.redirect("/admin/classes");
  } catch (error) {
    console.error("Error deleting class:", error);
    req.flash("error_msg", "❌ Error deleting class.");
    res.redirect("/admin/classes");
  }
};

// controllers/classController.js


exports.toggleClassStatus = async (req, res) => {
  try {
    const cls = await Class.findById(req.params.id);
    if (!cls) {
      req.flash("error_msg", "Class not found");
      return res.redirect("/admin/classes");
    }

    cls.isActive = !cls.isActive;
    await cls.save();

    req.flash("success_msg", `Class "${cls.name}" is now ${cls.isActive ? "Active" : "Inactive"}`);
    res.redirect("/admin/classes");
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error updating class status");
    res.redirect("/admin/classes");
  }
};
