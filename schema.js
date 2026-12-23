const Joi = require('joi');
const { checkCleanContent } = require("./utils/contentFilter.js");

const inappropriateMsg = {
    "string.inappropriate": "Inappropriate language or restricted names are not allowed.",
};

const listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required().custom(checkCleanContent).messages(inappropriateMsg),
        description: Joi.string().required().custom(checkCleanContent).messages(inappropriateMsg),
        location: Joi.string().required().custom(checkCleanContent).messages(inappropriateMsg),
        country: Joi.string().required().custom(checkCleanContent).messages(inappropriateMsg),
        price: Joi.number().required().min(0),
        category: Joi.string().valid(
            "Trending",
            "Iconic Cities",
            "Mountains",
            "Castles",
            "Amazing Pools",
            "Camping",
            "Farms",
            "Arctic",
            "Domes",
            "Boats"
        ),
        image: Joi.object({
            url: Joi.string().allow("", null),
            filename: Joi.string().allow("", null)
        }).allow("", null)
    }).required(),
});

const reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required().custom(checkCleanContent).messages(inappropriateMsg),
    }).required(),
});

module.exports = { listingSchema, reviewSchema };