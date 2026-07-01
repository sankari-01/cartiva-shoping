const catchAsyncErrors = require('../middlewares/asyncErrorHandler');
const Banner = require('../models/bannerModel');
const cloudinary = require('cloudinary');
const ErrorHandler = require('../utils/errorHandler');

// Get All Banners
exports.getBanners = catchAsyncErrors(async (req, res, next) => {
    const banners = await Banner.find();
    res.status(200).json({
        success: true,
        banners,
    });
});

// Create Banner (Admin Only)
exports.createBanner = catchAsyncErrors(async (req, res, next) => {
    if (!req.body.image) {
        return next(new ErrorHandler("Please upload banner image", 400));
    }

    const myCloud = await cloudinary.v2.uploader.upload(req.body.image, {
        folder: "banners",
    });

    const banner = await Banner.create({
        image: {
            public_id: myCloud.public_id,
            url: myCloud.secure_url,
        }
    });

    res.status(201).json({
        success: true,
        banner,
    });
});

// Delete Banner (Admin Only)
exports.deleteBanner = catchAsyncErrors(async (req, res, next) => {
    const banner = await Banner.findById(req.params.id);

    if (!banner) {
        return next(new ErrorHandler("Banner not found", 404));
    }

    // Delete image from cloudinary
    try {
        await cloudinary.v2.uploader.destroy(banner.image.public_id);
    } catch (err) {
        console.log("Cloudinary destroy skipped or failed: ", err.message);
    }

    await banner.deleteOne();

    res.status(200).json({
        success: true,
        message: "Banner Deleted Successfully",
    });
});
