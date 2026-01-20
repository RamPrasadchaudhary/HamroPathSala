const express = require("express");
const dotenv = require("dotenv");
const path = require("path");
const session = require("express-session");
const flash = require("connect-flash");
const connectDB = require("./config/db");
const { ensureAdminAuthenticated } = require("./middlewares/adminAuth");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Session & Flash
app.use(
  session({
    secret: process.env.SESSION_SECRET, // ✅ secure and hidden
    resave: false,
    saveUninitialized: false,
  })
);
app.use(flash());
app.use((req, res, next) => {
  res.locals.success_msg = req.flash("success_msg");
  res.locals.error_msg = req.flash("error_msg");
  res.locals.admin = req.session.admin;
  next();
});

// 🔐 Auth routes (login/logout)
const adminAuthRoutes = require("./routes/adminRoutes");
app.use("/admin", adminAuthRoutes);

// 🔒 Apply middleware for all /admin/* routes except /login
app.use(
  "/admin/classes",
  ensureAdminAuthenticated,
  require("./routes/classRoutes")
);
app.use(
  "/admin/resources",
  ensureAdminAuthenticated,
  require("./routes/resourceRoutes")
);

// Default route
app.get("/", (req, res) => res.redirect("/admin/login"));

// API FRONTEND ROUTES
// for classes finding
app.use("/api/classes", require("./routes/api/classRoutes"));

app.use(
  "/api/classes/:classId/subjects",
  require("./routes/api/subjectRoutes")
);

app.use(
  "/api/classes/:classId/subjects/:subjectId/chapters",
  require("./routes/api/chapterRoutes")
);


app.use(
  "/api/classes/:classId/subjects/:subjectId/chapters/:chapterId/content",
  require("./routes/api/contentRoutes")
);

const resourceRoutes = require("./routes/api/resourceRoutes");

app.use("/api/resources", resourceRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server running on http://localhost:${PORT}`)
);
