const express = require("express");
const path = require("path");
const {
  homeContent,
  aboutContent,
  courseContent,
  blogContent,
  contactContent
} = require("./views/src/layout/content");

require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 7777;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("src/pages/home", {
    title: "Home",
    homeContent: homeContent
  });
});

app.get("/about", (req, res) => {
  res.render("src/pages/about", {
    title: "About",
    aboutContent: aboutContent
  });
});

app.get("/course", (req, res) => {
  res.render("src/pages/course", {
    title: "Course",
    courseContent: courseContent
  });
});

app.get("/blog", (req, res) => {
  res.render("src/pages/blog", {
    title: "Blog",
    blogContent: blogContent
  });
});

app.get("/contact", (req, res) => {
  res.render("src/pages/contact", {
    title: "Contact",
    contactContent: contactContent
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
