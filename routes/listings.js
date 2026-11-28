const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js")
const { listingSchema } = require("../schema.js")
const ExpressError = require("../utils/ExpressError.js")
const { isLoggedIn, isOwner } = require("../middleware.js");
const { index, newListingForm, postNewListing, showListing, editForm, updateListing, destroyListing } = require("../controllers/listing.js");

const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg)
    } else {
        next();
    }
}


// index route
router.get("/",index);

// create route
router.get("/new", isLoggedIn,newListingForm);

router.post("/", validateListing, wrapAsync(postNewListing));

// show route
router.get("/:id", wrapAsync(showListing));

// edit route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(editForm));

//update route
router.put("/:id", isLoggedIn, isOwner, validateListing, wrapAsync(updateListing));


// destroy route
router.delete("/:id/destroy", isLoggedIn, isOwner, wrapAsync(destroyListing));


module.exports = router;