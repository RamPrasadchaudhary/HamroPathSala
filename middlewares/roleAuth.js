exports.requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.session.admin) {
      req.flash("error_msg", "Please login first!");
      return res.redirect("/admin/login");
    }

    if (!roles.includes(req.session.admin.role)) {
      req.flash("error_msg", "Access denied: insufficient permissions");
      return res.redirect("/admin/dashboard");
    }

    next();
  };
};
