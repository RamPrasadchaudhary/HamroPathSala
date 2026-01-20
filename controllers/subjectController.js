const Subject = require("../models/Subject");
const Class = require("../models/Class");
const Chapter = require("../models/Chapter");
// GET /admin/classes/:classId/subjects
// =====================
exports.getSubjectsByClass = async (req, res) => {
  try {
    const classId = req.params.classId;

    const cls = await Class.findById(classId);
    if (!cls) {
      req.flash("error_msg", "Class not found");
      return res.redirect("/admin/classes");
    }

    const subjects = await Subject.find({ classId }).sort({ name: 1 });

    res.render("admin/subjects/index", { cls, subjects });
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error loading subjects");
    res.redirect("/admin/classes");
  }
};

// =====================
// Show Add Subject Form
// GET /admin/classes/:classId/subjects/add
// =====================
exports.showAddForm = async (req, res) => {
  try {
    const classId = req.params.classId;
    const cls = await Class.findById(classId);
    if (!cls) {
      req.flash("error_msg", "Class not found");
      return res.redirect("/admin/classes");
    }

    res.render("admin/subjects/add", { cls });
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error showing add subject form");
    res.redirect(`/admin/classes/${req.params.classId}/subjects`);
  }
};

// =====================
// Add Subject (POST)
// POST /admin/classes/:classId/subjects/add
// =====================
exports.addSubject = async (req, res) => {
  try {
    const { name, description } = req.body;
    const classId = req.params.classId;

    if (!name || name.trim() === "") {
      req.flash("error_msg", "Subject name is required");
      return res.redirect(`/admin/classes/${classId}/subjects/add`);
    }

    await Subject.create({ name, description, classId });
    req.flash("success_msg", "Subject added successfully");
    res.redirect(`/admin/classes/${classId}/subjects`);
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error adding subject");
    res.redirect(`/admin/classes/${req.params.classId}/subjects`);
  }
};

// =====================
// Show Edit Subject Form
// GET /admin/classes/:classId/subjects/edit/:id
// =====================
exports.showEditForm = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);
    if (!subject) {
      req.flash("error_msg", "Subject not found");
      return res.redirect(`/admin/classes/${req.params.classId}/subjects`);
    }

    const classId = req.params.classId;
    res.render("admin/subjects/edit", { subject, classId });
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error showing edit subject form");
    res.redirect(`/admin/classes/${req.params.classId}/subjects`);
  }
};

// =====================
// Update Subject (POST)
// POST /admin/classes/:classId/subjects/edit/:id
// =====================
exports.updateSubject = async (req, res) => {
  try {
    const { name, description } = req.body;
    const classId = req.params.classId;

    if (!name || name.trim() === "") {
      req.flash("error_msg", "Subject name is required");
      return res.redirect(`/admin/classes/${classId}/subjects/edit/${req.params.id}`);
    }

    await Subject.findByIdAndUpdate(req.params.id, { name, description });
    req.flash("success_msg", "Subject updated successfully");
    res.redirect(`/admin/classes/${classId}/subjects`);
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error updating subject");
    res.redirect(`/admin/classes/${req.params.classId}/subjects`);
  }
};

// =====================
// Delete Subject
// GET /admin/classes/:classId/subjects/delete/:id
// =====================


exports.deleteSubject = async (req, res) => {
  try {
    const { classId, id } = req.params;

    // 🔍 Check if any chapters exist for this subject
    const chapterCount = await Chapter.countDocuments({ subjectId: id });

    if (chapterCount > 0) {
      req.flash(
        "error_msg",
        `❌ Cannot delete — this subject has ${chapterCount} chapter${chapterCount > 1 ? "s" : ""}. Please delete them first.`
      );
      return res.redirect(`/admin/classes/${classId}/subjects`);
    }

    // 🗑️ Safe delete if no chapters exist
    const subject = await Subject.findOneAndDelete({ _id: id, classId });

    if (!subject) {
      req.flash("error_msg", "Subject not found or already deleted");
    } else {
      req.flash("success_msg", "✅ Subject deleted successfully");
    }

    res.redirect(`/admin/classes/${classId}/subjects`);
  } catch (error) {
    console.error("Error deleting subject:", error);
    req.flash("error_msg", "Error deleting subject");
    res.redirect(`/admin/classes/${req.params.classId}/subjects`);
  }
};



// =====================
// Toggle Subject Active/Inactive
// GET /admin/classes/:classId/subjects/toggle/:id
// =====================
exports.toggleSubjectStatus = async (req, res) => {
  try {
    const classId = req.params.classId;
    const subjectId = req.params.id;

    // Find the subject
    const subject = await Subject.findById(subjectId);
    if (!subject) {
      req.flash("error_msg", "Subject not found");
      return res.redirect(`/admin/classes/${classId}/subjects`);
    }

    // Toggle the isActive status
    subject.isActive = !subject.isActive;
    await subject.save();

    // Flash message based on status
    const statusText = subject.isActive ? "activated ✅" : "deactivated 🚫";
    req.flash("success_msg", `Subject "${subject.name}" has been ${statusText}.`);
    res.redirect(`/admin/classes/${classId}/subjects`);
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error toggling subject status");
    res.redirect(`/admin/classes/${req.params.classId}/subjects`);
  }
};
