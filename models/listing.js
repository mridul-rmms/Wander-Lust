const mongoose = require("mongoose")
const Schema = mongoose.Schema;
const Review = require("./review");
const User = require("./user");

const listingSchema = Schema({
    title: {
        type: String,
    },
    description: String,
    image: {
        filename: String,
        url: {
            type: String,
            default: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b",
            set: (v) => v === "" ? "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b" : v,
        }
    },
    price: Number,
    location: String,
    country: String,
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        }]
    ,
    owner: {
        type: Schema.Types.ObjectId,
        ref:"User",
    }
})

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing)
        await Review.deleteMany({ _id: { $in: listing.reviews } })
})

const Listing = mongoose.model("Listing", listingSchema)

module.exports = Listing;