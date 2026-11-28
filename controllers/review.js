const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.postReview = async (req, res) => {
    let { id } = req.params;
    let review = new Review(req.body.reviews);
    let listing = await Listing.findById(id);
    review.author = res.locals.currUser._id;
    listing.reviews.push(review);
    await review.save();
    await listing.save();
    req.flash("success", "Review Saved");
    res.redirect(`/listings/${id}`)
}

module.exports.deleteReviews = async (req, res) => {
    let { id, reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", "Review Deleted ");
    res.redirect(`/listings/${id}`)
}