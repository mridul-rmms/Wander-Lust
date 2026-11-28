const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError.js")
const session = require("express-session");
const flash = require("connect-flash");
const User = require("./models/user.js");
const passport = require("passport");
const localStratergy = require("passport-local");

const listingsRouter = require("./routes/listings.js")
const reviewsRouter = require("./routes/reviews.js")
const userRouter = require("./routes/users.js")

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

//database connnection
main().then(() => {
    console.log("Database connected")
}).catch((err) => {
    console.log(err)
})
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/wanderlust');
}

//using session
const sessionOptions = {
    secret: "secretString",
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
}
app.use(session(sessionOptions))

//passport.js 
app.use(passport.session())
app.use(passport.initialize())
passport.use(new localStratergy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// using flash => just after sessions
app.use(flash())
app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user; 
    next();
})


//using routes
app.use("/listings", listingsRouter)
app.use("/listings/:id/review", reviewsRouter)
app.use("/" ,userRouter)


//error handling 
app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found"));  // if a route not present in our above route comes
})
app.use((err, req, res, next) => {  //error handling for invalid price , which used try catch in create route
    let { statusCode = 500, message = "Something went wrong" } = err;
    res.status(statusCode).render("error.ejs", { message })
})
app.listen(8080, () => {
    console.log("Server is listening to port 8080")
})