const Coupon = require('../models/couponModel');
const asyncErrorHandler = require('../middlewares/asyncErrorHandler');
const ErrorHandler = require('../utils/errorHandler');

// Create Coupon -- ADMIN
exports.createCoupon = asyncErrorHandler(async (req, res, next) => {
    const { title, description, code, discount, validTill } = req.body;

    const coupon = await Coupon.create({
        title,
        description,
        code: code.toUpperCase(),
        discount,
        validTill
    });

    res.status(201).json({
        success: true,
        coupon
    });
});

// Delete Coupon -- ADMIN
exports.deleteCoupon = asyncErrorHandler(async (req, res, next) => {
    const coupon = await Coupon.findById(req.params.id);

    if (!coupon) {
        return next(new ErrorHandler("Coupon not found", 404));
    }

    await coupon.remove();

    res.status(200).json({
        success: true,
        message: "Coupon deleted successfully"
    });
});

// Get All Coupons -- Public (Users view)
exports.getAllCoupons = asyncErrorHandler(async (req, res, next) => {
    // Only show coupons that are not expired yet
    const coupons = await Coupon.find({ validTill: { $gte: new Date() } });

    res.status(200).json({
        success: true,
        coupons
    });
});

// Get Admin Coupons -- ADMIN (Includes expired coupons)
exports.getAdminCoupons = asyncErrorHandler(async (req, res, next) => {
    const coupons = await Coupon.find();

    res.status(200).json({
        success: true,
        coupons
    });
});
