const express = require("express");

const router = express.Router();
const { listingSchema, reviewSchema } = require("../schema.js");
const wrapasync = require("../wrapasync.js");
const ExpressError = require("../expresserror.js")

const Listing = require("../models/listing.js")

const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

router.get("/", wrapasync(async (req, res) => {

    let alllisting = await Listing.find({});
    res.render("index.ejs", { alllisting });
}));

router.get("/new", (req, res) => {
    res.render("new.ejs");
})


router.get("/:id", wrapasync(async (req, res) => {
    let { id } = req.params;
    const listting = await Listing.findById(id).populate("review");
    if (!listting) {
        req.flash("error", 'The Listing You Are Trying To Access Does Not Exist!');
        return res.redirect("/listing");
    }
    res.render("show.ejs", { listting });
}));


router.post("/", wrapasync(async (req, res) => {
    // let {title , description, image, price, location, country}=req.body;
    //   if(!req.body.listing){
    //     throw new ExpressError(404,"send valid data")
    //   }
    let result = listingSchema.validate(req.body);
    console.log(result);
    const newlisting = new Listing(req.body.listing);

    // if(!newlisting.body.title){
    //     throw new ExpressError(404,"the title is missing")
    // }
    // if(!newlisting.body.description){
    //     throw new ExpressError(404,"enter the descreption")
    // }
    // if(!newlisting.body.location){
    //     throw new ExpressError(404,"the location field is missing")
    // }
    await newlisting.save();
    req.flash("success", 'new listing added!')
    res.redirect("/listing");


}))

router.get("/:id/edit", wrapasync(async (req, res) => {
    let id = req.params.id;
    let listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", 'The Listing You Are Trying To Access Does Not Exist!');
        return res.redirect("/listing");
    }
    res.render("edit.ejs", { listing });
}))


router.put("/:id", validateListing, wrapasync(async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    req.flash("success", 'listing updated!')
    res.redirect("/listing");
}))

router.delete('/:id', wrapasync(async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", 'listing deleted')
    res.redirect("/listing");

}))

module.exports = router;