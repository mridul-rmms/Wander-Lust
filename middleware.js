const Listing = require("./models/listing");
const Review = require("./models/review");

module.exports.isLoggedIn = (req,res,next)=>{
    if (!req.isAuthenticated()) {
        if (req.method === "GET") {
            req.session.redirectUrl = req.originalUrl;
        } else if (req.params.id) {
            req.session.redirectUrl = `/listings/${req.params.id}`;
        }
        req.flash("error", "Login Required")
        return res.redirect("/login")
    } 
    next();
}

module.exports.saveRedirectUrl = (req,res,next) =>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner = async (req,res,next)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id)
    if(!res.locals.currUser._id.equals(listing.owner)){
        req.flash("error"," You are not the Owner of this listing ");
        return res.redirect(`/listings/${id}`)
    }
    next();
}

module.exports.isReviewAuthor = async (req,res,next)=>{
    let{id,reviewId}=req.params;
    const review = await Review.findById(reviewId);
    if(!res.locals.currUser._id.equals(review.author)){
        req.flash("error"," You are not the Author of this Review ");
        return res.redirect(`/listings/${id}`);
    }
    next();
}