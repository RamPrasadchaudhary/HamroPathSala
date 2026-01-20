const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminAuthController");
const { ensureAdminAuthenticated } = require("../middlewares/adminAuth");

// Login
router.get("/login", adminController.showLogin);
router.post("/login", adminController.login);

// Register (restricted)
router.get("/register", ensureAdminAuthenticated, adminController.showRegister);
router.post("/register", ensureAdminAuthenticated, adminController.register);

// Dashboard (protected)
router.get("/dashboard", ensureAdminAuthenticated, (req, res) => {
  res.render("admin/dashboard", {
    title: "Admin Dashboard",
    admin: req.session.admin,
    success_msg: req.flash("success_msg"),
  });
});

// Logout
router.get("/logout", adminController.logout);

module.exports = router;
