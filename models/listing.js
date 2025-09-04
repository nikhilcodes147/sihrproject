const mongoose = require("mongoose")
const schema = mongoose.Schema;
const review = require("./review.js")
const listingSchema = new schema({
    title: {
        type: String,
        required: true
    },
    description: String,
    image: {
        type: String,
        default: "https://www.shutterstock.com/image-photo/new-construction-luxury-home-exterior-260nw-2459904345.jpg",
        set: (v) => v == "" ? "https://www.shutterstock.com/image-photo/new-construction-luxury-home-exterior-260nw-2459904345.jpg" : v,
    },
    price: Number,
    location: String,
    country: String,
    review: [{
        type: schema.Types.ObjectId,
        ref: "review"
    }]
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await review.deleteMany({ _id: { $in: listing.review } });
        console.log("Associated reviews deleted");
    }
});


const listing = mongoose.model("listing", listingSchema);
module.exports = listing;