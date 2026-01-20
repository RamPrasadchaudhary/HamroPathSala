const Chapter = require("../../models/Chapter");
const Subject = require("../../models/Subject");
const Class = require("../../models/Class");
const Content = require("../../models/Content");

// GET /api/classes/:classId/subjects/:subjectId/chapters
exports.getChaptersBySubject = async (req, res) => {
  try {
    const { classId, subjectId } = req.params;

    const cls = await Class.findById(classId);
    const subject = await Subject.findById(subjectId);

    if (!cls || !subject) {
      return res.status(404).json({ success: false, message: "Class or Subject not found" });
    }

    const chapters = await Chapter.find({ classId, subjectId }).sort({ title: 1 });

    res.json({ success: true, class: cls, subject, chapters });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error loading chapters" });
  }
};

// POST /api/classes/:classId/subjects/:subjectId/chapters
exports.addChapter = async (req, res) => {
  try {
    const { classId, subjectId } = req.params;
    const { title, summary } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ success: false, message: "Chapter title is required" });
    }

    const chapter = await Chapter.create({ title, summary, classId, subjectId });

    res.status(201).json({ success: true, message: "Chapter added successfully", chapter });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error adding chapter" });
  }
};

// GET /api/classes/:classId/subjects/:subjectId/chapters/:id
exports.getChapterById = async (req, res) => {
  try {
    const { classId, subjectId, id } = req.params;

    const chapter = await Chapter.findOne({ _id: id, classId, subjectId });
    if (!chapter) {
      return res.status(404).json({ success: false, message: "Chapter not found" });
    }

    res.json({ success: true, chapter });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching chapter" });
  }
};

// PUT /api/classes/:classId/subjects/:subjectId/chapters/:id
exports.updateChapter = async (req, res) => {
  try {
    const { classId, subjectId, id } = req.params;
    const { title, summary } = req.body;

    const updated = await Chapter.findOneAndUpdate(
      { _id: id, classId, subjectId },
      { title, summary },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Chapter not found" });
    }

    res.json({ success: true, message: "Chapter updated successfully", chapter: updated });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error updating chapter" });
  }
};

// DELETE /api/classes/:classId/subjects/:subjectId/chapters/:id
exports.deleteChapter = async (req, res) => {
  try {
    const { classId, subjectId, id } = req.params;

    const contentCount = await Content.countDocuments({ chapterId: id });
    if (contentCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete — this chapter has ${contentCount} content item${contentCount > 1 ? "s" : ""}. Delete them first.`
      });
    }

    const deleted = await Chapter.findOneAndDelete({ _id: id, classId, subjectId });
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Chapter not found or already deleted" });
    }

    res.json({ success: true, message: "Chapter deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error deleting chapter" });
  }
};

// PATCH /api/classes/:classId/subjects/:subjectId/chapters/:id/toggle
exports.toggleChapterStatus = async (req, res) => {
  try {
    const { classId, subjectId, id } = req.params;

    const chapter = await Chapter.findOne({ _id: id, classId, subjectId });
    if (!chapter) {
      return res.status(404).json({ success: false, message: "Chapter not found" });
    }

    chapter.isActive = !chapter.isActive;
    await chapter.save();

    res.json({
      success: true,
      message: `Chapter "${chapter.title}" is now ${chapter.isActive ? "Active" : "Inactive"}`,
      chapter
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error toggling chapter status" });
  }
};
