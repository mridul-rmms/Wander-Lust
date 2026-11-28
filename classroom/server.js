const express = require("express");
const app = express();
const session = require("express-session");
const flash = require("connect-flash");
const cookieParser = require("cookie-parser");
const path = require("path");
const { name } = require("ejs");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const sessionOptions = {
    secret: "SuperSecret", saveUninitialized: true, resave: false
}

app.use(session(sessionOptions))
app.use(cookieParser());
app.use(flash());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
})

app.get("/register", (req, res) => {
    let { name = "anonymus" } = req.query;
    req.session.name = name;
    if (req.session.name === "anonymus") {
        req.flash("error", "user not registered")
    } else {
        req.flash("success", "user registered")
    }
    res.redirect("/hello")
});
app.get("/hello", (req, res) => {
    res.render("show.ejs", { name: req.session.name })
});
app.get("/test", (req, res) => {
    res.send("Test successful");
});
app.listen(4000, () => {
    console.log("Latest server started");
});