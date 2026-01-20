const Resource = require("../../models/Resource");
const Subject = require("../../models/Subject");
const Chapter = require("../../models/Chapter");

exports.getResources = async (req, res) => {
  try {
    const resources = await Resource.find()
      .populate("classId subjectId chapterId")
      .sort({ uploadedAt: -1 });

    res.json(resources);   // 👈 IMPORTANT
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getResourceById = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id)
      .populate("classId subjectId chapterId");

    if (!resource) return res.status(404).json({ message: "Not found" });

    res.json(resource);    // 👈 IMPORTANT
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getResourcesFiltered = async (req, res) => {
  try {
    const { classId, subjectId, chapterId } = req.query;

    const filter = {};
    if (classId) filter.classId = classId;
    if (subjectId) filter.subjectId = subjectId;
    if (chapterId) filter.chapterId = chapterId;

    const resources = await Resource.find(filter)
      .populate("classId subjectId chapterId")
      .sort({ uploadedAt: -1 });

    res.json(resources);   // 👈 IMPORTANT
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.getSubjectsByClass = async (req, res) => {
  const subjects = await Subject.find({ classId: req.params.classId }).sort({ name: 1 });
  res.json(subjects);
};

exports.getChaptersBySubject = async (req, res) => {
  const chapters = await Chapter.find({ subjectId: req.params.subjectId }).sort({ name: 1 });
  res.json(chapters);
};
