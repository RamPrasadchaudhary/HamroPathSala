const Class = require("../../models/Class");

// GET all classes
exports.getAllClasses = async (req, res) => {
  try {
    const classes = await Class.find();

    res.status(200).json({
      success: true,
      count: classes.length,
      data: classes
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching classes"
    });
  }
};

// GET single class by ID
exports.getClassById = async (req, res) => {
  try {
    const classItem = await Class.findById(req.params.id);

    if (!classItem) {
      return res.status(404).json({
        success: false,
        message: "Class not found"
      });
    }

    res.status(200).json({
      success: true,
      data: classItem
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching class"
    });
  }
};
