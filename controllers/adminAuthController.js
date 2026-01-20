const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");

// 🟩 Show Login Page
exports.showLogin = (req, res) => {
  const logoutMsg = req.query.logout ? [req.query.logout] : [];
  res.render("admin/login", {
    title: "Admin Login",
    error_msg: req.flash("error_msg"),
    success_msg: req.flash("success_msg").concat(logoutMsg),
  });
};

// 🟩 Handle Login Logic
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });

    if (!admin) {
      req.flash("error_msg", "Invalid email or password");
      return res.redirect("/admin/login");
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      req.flash("error_msg", "Invalid email or password");
      return res.redirect("/admin/login");
    }

    // ✅ Save admin session (include role)
    req.session.admin = {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role, // ✅ store role for access control
    };

    req.flash("success_msg", "Welcome back!");
    res.redirect("/admin/classes");
  } catch (err) {
    console.error("Login error:", err);
    req.flash("error_msg", "Something went wrong. Please try again.");
    res.redirect("/admin/login");
  }
};

// 🟩 Show Register Page
exports.showRegister = (req, res) => {
  if (!req.session.admin || req.session.admin.role !== "superadmin") {
    req.flash("error_msg", "Unauthorized access!");
    return res.redirect("/admin/classes");
  }

  res.render("admin/register", {
    title: "Add New Admin",
    error_msg: req.flash("error_msg"),
    success_msg: req.flash("success_msg"),
  });
};

// 🟩 Handle Admin Registration
exports.register = async (req, res) => {
  const { name, email, password, confirmPassword, role } = req.body;

  try {
    // Allow only superadmin to register new admins
    if (!req.session.admin || req.session.admin.role !== "superadmin") {
      req.flash("error_msg", "Unauthorized access!");
      return res.redirect("/admin/dashboard");
    }

    if (!name || !email || !password || !confirmPassword) {
      req.flash("error_msg", "All fields are required!");
      return res.redirect("/admin/register");
    }

    if (password !== confirmPassword) {
      req.flash("error_msg", "Passwords do not match!");
      return res.redirect("/admin/register");
    }

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      req.flash("error_msg", "Email already exists!");
      return res.redirect("/admin/register");
    }

    const newAdmin = new Admin({ name, email, password, role });
    await newAdmin.save();

    req.flash("success_msg", "Admin created successfully!");
    res.redirect("/admin/dashboard");
  } catch (err) {
    console.error("Register error:", err);
    req.flash("error_msg", "Something went wrong!");
    res.redirect("/admin/register");
  }
};

// 🟩 Logout
exports.logout = (req, res) => {
  const flashMessage = "Logged out successfully!";

  req.session.destroy((err) => {
    if (err) {
      console.error("Logout error:", err);
      return res.redirect("/admin/dashboard");
    }

    res.clearCookie("connect.sid");
    res.redirect(`/admin/login?logout=${encodeURIComponent(flashMessage)}`);
  });
};
