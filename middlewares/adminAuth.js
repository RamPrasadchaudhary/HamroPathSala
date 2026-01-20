// middlewares/adminAuth.js
exports.ensureAdminAuthenticated = (req, res, next) => {
  if (req.session && req.session.admin) {
    return next();
  }
  req.flash("error_msg", "Please login to access admin panel");
  return res.redirect("/admin/login");
};
