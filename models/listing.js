const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
    roomNumber: {
        type: Number,
        required: true,
    },
    floor: {
        type: Number,
    },
    capacity: {
        type: Number,
        required: true,
    },
    occupied: {
        type: Number,
        required: true,
    },
    rent: {
        type: Number,
        required: true,
    },
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;