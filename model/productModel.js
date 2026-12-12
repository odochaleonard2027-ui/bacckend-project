const mongoose = require("mongoose");

const productSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        catergories: {
            type: String,
            required: true,
        },
        prices: {
            type: String,
            required: true,
        },
        image: {
            type: String,
        },
    },
    { timestamps: true },
);
module.exports = mongoose.model ("Product", productSchema)