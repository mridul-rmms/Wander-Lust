const Joi = require("joi")

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        location: Joi.string().required(),
        country: Joi.string().required(),
        price: Joi.number().min(1).required(),
        image: Joi.allow("", null)
    }).required(),
})


module.exports.reviewSchema = Joi.object({
    reviews: Joi.object({
        rating: Joi.number().min(1).max(5).required(),
        comment: Joi.string().max(10000).required()
    })
})