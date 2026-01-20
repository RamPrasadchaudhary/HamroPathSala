const Content = require("../models/Content");
const Chapter = require("../models/Chapter");
const Subject = require("../models/Subject");
const Class = require("../models/Class");

// =====================
// Show all content for a chapter
// GET /admin/classes/:classId/subjects/:subjectId/chapters/:chapterId/content
// =====================
exports.getContentByChapter = async (req, res) => {
  try {
    const { classId, subjectId, chapterId } = req.params;

    const cls = await Class.findById(classId);
    if (!cls) return res.status(404).send("Class not found");

    const subject = await Subject.findById(subjectId);
    if (!subject) return res.status(404).send("Subject not found");

    const chapter = await Chapter.findById(chapterId);
    if (!chapter) return res.status(404).send("Chapter not found");

    const contents = await Content.find({ chapterId }).sort({ createdAt: -1 });

    res.render("admin/content/index", {
      classId,
      cls,
      subject,
      chapter,
      contents
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error loading content");
  }
};

// =====================
// Show Add Content Form
// GET /admin/classes/:classId/subjects/:subjectId/chapters/:chapterId/content/add
// =====================
exports.showAddForm = async (req, res) => {
  try {
    const { classId, subjectId, chapterId } = req.params;

    const cls = await Class.findById(classId);
    const subject = await Subject.findById(subjectId);
    const chapter = await Chapter.findById(chapterId);

    if (!cls || !subject || !chapter)
      return res.status(404).send("Class, Subject, or Chapter not found");

    res.render("admin/content/add", { classId, cls, subject, chapter });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error showing add content form");
  }
};

// =====================
// Add Content (POST)
// POST /admin/classes/:classId/subjects/:subjectId/chapters/:chapterId/content/add
// =====================
exports.addContent = async (req, res) => {
  try {
    const { classId, subjectId, chapterId } = req.params;
    const { title, heading, summary, modelFile, notesFile } = req.body;

    if (!title || title.trim() === "") {
      return res.status(400).send("Title is required");
    }

    await Content.create({
      classId,
      subjectId,
      chapterId,
      title,
      heading,
      summary,
      modelFile,
      notesFile
    });

    res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters/${chapterId}/content`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding content");
  }
};

// =====================
// Show Edit Form
// GET /admin/classes/:classId/subjects/:subjectId/chapters/:chapterId/content/edit/:id
// =====================
exports.showEditForm = async (req, res) => {
  try {
    const { classId, subjectId, chapterId, id } = req.params;

    const cls = await Class.findById(classId);
    const subject = await Subject.findById(subjectId);
    const chapter = await Chapter.findById(chapterId);
    const content = await Content.findById(id);

    if (!cls || !subject || !chapter || !content)
      return res.status(404).send("Data not found");

    res.render("admin/content/edit", { classId, cls, subject, chapter, content });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error showing edit content form");
  }
};

// =====================
// Update Content
// POST /admin/classes/:classId/subjects/:subjectId/chapters/:chapterId/content/edit/:id
// =====================
exports.updateContent = async (req, res) => {
  try {
    const { classId, subjectId, chapterId, id } = req.params;
    const { title, heading, summary, modelFile, notesFile } = req.body;

    await Content.findByIdAndUpdate(id, { title, heading, summary, modelFile, notesFile });

    res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters/${chapterId}/content`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating content");
  }
};

// =====================
// Delete Content
// GET /admin/classes/:classId/subjects/:subjectId/chapters/:chapterId/content/delete/:id
// =====================
exports.deleteContent = async (req, res) => {
  try {
    const { classId, subjectId, chapterId, id } = req.params;
    await Content.findByIdAndDelete(id);
    res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters/${chapterId}/content`);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error deleting content");
  }
};
