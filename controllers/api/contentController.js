const Content = require("../../models/Content");
const Chapter = require("../../models/Chapter");
const Subject = require("../../models/Subject");
const Class = require("../../models/Class");

// GET /api/classes/:classId/subjects/:subjectId/chapters/:chapterId/content
exports.getContentByChapter = async (req, res) => {
  try {
    const { classId, subjectId, chapterId } = req.params;

    const cls = await Class.findById(classId);
    if (!cls) return res.status(404).json({ success: false, message: "Class not found" });

    const subject = await Subject.findById(subjectId);
    if (!subject) return res.status(404).json({ success: false, message: "Subject not found" });

    const chapter = await Chapter.findById(chapterId);
    if (!chapter) return res.status(404).json({ success: false, message: "Chapter not found" });

    const contents = await Content.find({ chapterId }).sort({ createdAt: -1 });

    res.json({ success: true, class: cls, subject, chapter, contents });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error loading content" });
  }
};

// POST /api/classes/:classId/subjects/:subjectId/chapters/:chapterId/content
exports.addContent = async (req, res) => {
  try {
    const { classId, subjectId, chapterId } = req.params;
    const { title, heading, summary, modelFile, notesFile } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).json({ success: false, message: "Title is required" });
    }

    const content = await Content.create({
      classId,
      subjectId,
      chapterId,
      title,
      heading,
      summary,
      modelFile,
      notesFile
    });

    res.status(201).json({ success: true, message: "Content added successfully", content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error adding content" });
  }
};

// GET /api/classes/:classId/subjects/:subjectId/chapters/:chapterId/content/:id
exports.getContentById = async (req, res) => {
  try {
    const { classId, subjectId, chapterId, id } = req.params;
    const content = await Content.findOne({ _id: id, chapterId, subjectId, classId });
    if (!content) return res.status(404).json({ success: false, message: "Content not found" });

    res.json({ success: true, content });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error fetching content" });
  }
};

// PUT /api/classes/:classId/subjects/:subjectId/chapters/:chapterId/content/:id
exports.updateContent = async (req, res) => {
  try {
    const { classId, subjectId, chapterId, id } = req.params;
    const { title, heading, summary, modelFile, notesFile } = req.body;

    const updated = await Content.findOneAndUpdate(
      { _id: id, chapterId, subjectId, classId },
      { title, heading, summary, modelFile, notesFile },
      { new: true }
    );

    if (!updated) return res.status(404).json({ success: false, message: "Content not found" });

    res.json({ success: true, message: "Content updated successfully", content: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error updating content" });
  }
};

// DELETE /api/classes/:classId/subjects/:subjectId/chapters/:chapterId/content/:id
exports.deleteContent = async (req, res) => {
  try {
    const { classId, subjectId, chapterId, id } = req.params;

    const deleted = await Content.findOneAndDelete({ _id: id, chapterId, subjectId, classId });
    if (!deleted) return res.status(404).json({ success: false, message: "Content not found" });

    res.json({ success: true, message: "Content deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Error deleting content" });
  }
};
