const express = require("express");
const router = express.Router({ mergeParams: true });
const Review = require("../models/review.js")
const Listing = require("../models/listing.js")
const ExpressError = require("../expresserror.js")
const wrapasync = require("../wrapasync.js");
const { listingSchema, reviewSchema } = require("../schema.js");



const validatereview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// review 
// post call

router.post("/", validatereview, wrapasync(async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newreview = new Review(req.body.review)
    listing.review.push(newreview);
    await newreview.save();
    await listing.save();
    console.log("new review saved !")
    req.flash("success", 'review created!')
    res.redirect(`/listing/${listing._id}`);



}));

// review delete route

router.delete("/:reviewId", wrapasync(async (req, res) => {
    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { review: reviewId } });
    await Review.findByIdAndDelete(reviewId);
    req.flash("success", 'review deleted!')
    res.redirect(`/listing/${id}`);
}));


module.exports = router;