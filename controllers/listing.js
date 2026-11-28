const Listing = require("../models/listing");

module.exports.index = async (req, res) => {
    const initData = await Listing.find({});
    res.render("listings/index.ejs", { initData });
}

module.exports.newListingForm =  (req, res) => {// we have written it above show route beacuse if we  write this 
    res.render("listings/new.ejs")    // get request after that then express considers this get request as
    //  in form of id with id=new
}

module.exports.postNewListing = async (req, res) => {
    // // we used try catch to verify validation error or simply wrapAsync
    let listing = req.body.listing;
    // if (!listing) { // if by hoppscotch we get a new request with empty listing
    //     throw new ExpressError(400, "Send valid data for listing")
    // }
    // if (typeof listing.image === "string") {        // important issue solved of not getting desired image
    //     listing.image = { url: listing.image };
    // }
    // let result = listingSchema.validate(req.body)    // above is validation using if else and this is joi validation
    // if (result.error) {
    //     throw new ExpressError(400, result.error)
    // }
    const newlisting = new Listing(listing);
    newlisting.owner = req.user._id;
    await newlisting.save();
    req.flash("success", "Listing Saved");
    res.redirect("/listings");
}

module.exports.showListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate({ path: "reviews", populate: { path: "author" } })
        .populate("owner");
    if (!listing) {
        req.flash("error", "Listing does not exist")
        return res.redirect("/listings")
    }
    res.render("listings/show.ejs", { listing });
}

module.exports.editForm = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing does not exist")
        return res.redirect("/listings")
    }
    // if(req.user._id != listing.owner){
    //     req.flash("error","you are not the owner of this listing")
    //     return res.redirect("/listings")
    // }
    res.render("listings/edit.ejs", { listing })
}

module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    let listing = req.body.listing;
    if (!listing) { // if by hoppscotch we get a update request with empty listing
        throw new ExpressError(400, "Send valid data for listing")
    }
    if (typeof listing.image === "string") {
        listing.image = { url: listing.image };
    }
    await Listing.findByIdAndUpdate(id, { ...listing });
    req.flash("success", "Listing Updated")
    res.redirect(`/listings/${id}`);
}

module.exports.destroyListing =async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Listing Deleted")
    res.redirect("/listings");
}