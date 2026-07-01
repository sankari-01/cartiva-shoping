const mongoose = require('mongoose');

const couponSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, "Please enter coupon title (e.g. Additional 10% OFF on Agaro)"],
        trim: true
    },
    description: {
        type: String,
        required: [true, "Please enter coupon description/terms"],
    },
    code: {
        type: String,
        required: [true, "Please enter coupon code"],
        unique: true,
        trim: true,
        uppercase: true
    },
    discount: {
        type: Number,
        required: [true, "Please enter discount percentage or amount"]
    },
    validTill: {
        type: Date,
        required: [true, "Please specify coupon validity date"]
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Coupon', couponSchema);
