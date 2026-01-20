const Chapter = require("../models/Chapter");
const Subject = require("../models/Subject");
const Class = require("../models/Class");

const Content = require("../models/Content");
// List all chapters for a subject
exports.getChaptersBySubject = async (req, res) => {
  try {
    const { classId, subjectId } = req.params;

    // Fetch class and subject
    const cls = await Class.findById(classId);
    const subject = await Subject.findById(subjectId);

    if (!cls || !subject) {
      req.flash("error_msg", "Class or Subject not found");
      return res.redirect("/admin/classes");
    }

    // Fetch chapters
    const chapters = await Chapter.find({ classId, subjectId }).sort({ title: 1 });

    // Pass everything to EJS
    res.render("admin/chapters/index", {
      cls,          // class object
      subject,      // subject object
      chapters,     // list of chapters
      classId,      // string id
      subjectId,    // string id
    });
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error loading chapters");
    res.redirect("/admin/classes");
  }
};

// Show Add Chapter Form
exports.showAddForm = async (req, res) => {
  try {
    const { classId, subjectId } = req.params;
    const cls = await Class.findById(classId);
    const subject = await Subject.findById(subjectId);

    if (!cls || !subject) {
      req.flash("error_msg", "Class or Subject not found");
      return res.redirect("/admin/classes");
    }

    res.render("admin/chapters/add", { cls, subject, classId, subjectId });
  } catch (error) {
    console.error(error);
    res.redirect("/admin/classes");
  }
};

// Add Chapter (POST)
exports.addChapter = async (req, res) => {
  try {
    const { classId, subjectId } = req.params;
    const { title, summary } = req.body;

    if (!title || title.trim() === "") {
      req.flash("error_msg", "Chapter title is required");
      return res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters/add`);
    }

    await Chapter.create({ title, summary, classId, subjectId });
    req.flash("success_msg", "Chapter added successfully");
    res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters`);
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error adding chapter");
    res.redirect(`/admin/classes/${req.params.classId}/subjects/${req.params.subjectId}/chapters`);
  }
};

// Show Edit Chapter Form
exports.showEditForm = async (req, res) => {
  try {
    const { classId, subjectId } = req.params;
    const chapter = await Chapter.findById(req.params.id);

    if (!chapter) {
      req.flash("error_msg", "Chapter not found");
      return res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters`);
    }

    res.render("admin/chapters/edit", { classId, subjectId, chapter });
  } catch (error) {
    console.error(error);
    res.redirect(`/admin/classes/${req.params.classId}/subjects/${req.params.subjectId}/chapters`);
  }
};

// Update Chapter (POST)
exports.updateChapter = async (req, res) => {
  try {
    const { classId, subjectId } = req.params;
    const { title, summary } = req.body;

    await Chapter.findByIdAndUpdate(req.params.id, { title, summary, classId, subjectId });

    req.flash("success_msg", "Chapter updated successfully");
    res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters`);
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error updating chapter");
    res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters`);
  }
};

 // adjust if your model name differs

// Delete Chapter safely
exports.deleteChapter = async (req, res) => {
  try {
    const { classId, subjectId, id } = req.params;

    // 🔍 Check if chapter has any content
    const contentCount = await Content.countDocuments({ chapterId: id });

    if (contentCount > 0) {
      req.flash(
        "error_msg",
        `❌ Cannot delete — this chapter has ${contentCount} content item${contentCount > 1 ? "s" : ""}. Please delete them first.`
      );
      return res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters`);
    }

    // 🗑️ Safe delete if no content found
    const deletedChapter = await Chapter.findByIdAndDelete(id);

    if (!deletedChapter) {
      req.flash("error_msg", "Chapter not found or already deleted");
    } else {
      req.flash("success_msg", "✅ Chapter deleted successfully");
    }

    res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters`);
  } catch (error) {
    console.error("Error deleting chapter:", error);
    req.flash("error_msg", "Error deleting chapter");
    res.redirect(`/admin/classes/${req.params.classId}/subjects/${req.params.subjectId}/chapters`);
  }
};




// controllers/chapterController.js
// controllers/chapterController.js
exports.toggleChapterStatus = async (req, res) => {
  try {
    const { classId, subjectId, id } = req.params;

    const chapter = await Chapter.findById(id);
    if (!chapter) {
      req.flash("error_msg", "Chapter not found");
      return res.redirect(`/admin/classes/${classId}/subjects/${subjectId}/chapters`);
    }

    // Toggle the active status
    chapter.isActive = !chapter.isActive;
    await chapter.save();

    req.flash(
      "success_msg",
      `✅ Chapter "${chapter.title}" is now ${chapter.isActive ? "Active" : "Inactive"}.`
    );

    // ✅ Redirect back safely
    const redirectUrl =
      req.get("Referer") || `/admin/classes/${classId}/subjects/${subjectId}/chapters`;

    res.redirect(redirectUrl);
  } catch (error) {
    console.error(error);
    req.flash("error_msg", "Error toggling chapter status");
    res.redirect(`/admin/classes/${req.params.classId}/subjects/${req.params.subjectId}/chapters`);
  }
};
