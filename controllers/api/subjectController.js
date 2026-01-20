const Subject = require("../../models/Subject");
const Class = require("../../models/Class");
const Chapter = require("../../models/Chapter");

// GET /api/classes/:classId/subjects
exports.getSubjectsByClass = async (req, res) => {
  try {
    console.log("GET Subjects called"); // <- log
    console.log("Class ID:", req.params.classId); // <- log

    const classId = req.params.classId;

    const cls = await Class.findById(classId);
    if (!cls) {
      return res.status(404).json({ success: false, message: "Class not found" });
    }

    const subjects = await Subject.find({ classId }).sort({ name: 1 });
    res.json({ success: true, class: cls, subjects });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error loading subjects" });
  }
};



// POST /api/classes/:classId/subjects
exports.addSubject = async (req, res) => {
  try {
    const { name, description } = req.body;
    const { classId } = req.params;

    if (!name || name.trim() === "") {
      return res.status(400).json({ success: false, message: "Subject name is required" });
    }

    const newSubject = await Subject.create({ name, description, classId });
    res.status(201).json({ success: true, message: "Subject added successfully", subject: newSubject });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error adding subject" });
  }
};

// GET /api/classes/:classId/subjects/:id
exports.getSubjectById = async (req, res) => {
  try {
    const { classId, id } = req.params;

    const subject = await Subject.findOne({ _id: id, classId });
    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    res.json({ success: true, subject });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching subject" });
  }
};

// PUT /api/classes/:classId/subjects/:id
exports.updateSubject = async (req, res) => {
  try {
    const { classId, id } = req.params;
    const { name, description } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({ success: false, message: "Subject name is required" });
    }

    const updated = await Subject.findOneAndUpdate(
      { _id: id, classId },
      { name, description },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    res.json({ success: true, message: "Subject updated successfully", subject: updated });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error updating subject" });
  }
};

// DELETE /api/classes/:classId/subjects/:id
exports.deleteSubject = async (req, res) => {
  try {
    const { classId, id } = req.params;

    const chapterCount = await Chapter.countDocuments({ subjectId: id });
    if (chapterCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete — this subject has ${chapterCount} chapter${chapterCount > 1 ? "s" : ""}. Delete them first.`
      });
    }

    const deleted = await Subject.findOneAndDelete({ _id: id, classId });
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Subject not found or already deleted" });
    }

    res.json({ success: true, message: "Subject deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error deleting subject" });
  }
};

// PATCH /api/classes/:classId/subjects/:id/toggle
exports.toggleSubjectStatus = async (req, res) => {
  try {
    const { classId, id } = req.params;

    const subject = await Subject.findOne({ _id: id, classId });
    if (!subject) {
      return res.status(404).json({ success: false, message: "Subject not found" });
    }

    subject.isActive = !subject.isActive;
    await subject.save();

    res.json({
      success: true,
      message: `Subject "${subject.name}" has been ${subject.isActive ? "activated ✅" : "deactivated 🚫"}`,
      subject
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error toggling subject status" });
  }
};
