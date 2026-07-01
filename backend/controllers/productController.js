const Product = require('../models/productModel');
const asyncErrorHandler = require('../middlewares/asyncErrorHandler');
const SearchFeatures = require('../utils/searchFeatures');
const ErrorHandler = require('../utils/errorHandler');
const cloudinary = require('cloudinary');

// Get All Products
exports.getAllProducts = asyncErrorHandler(async (req, res, next) => {

    const resultPerPage = 12;
    const productsCount = await Product.countDocuments();
    // console.log(req.query);

    const searchFeature = new SearchFeatures(Product.find(), req.query)
        .search()
        .filter();

    let products = await searchFeature.query;
    let filteredProductsCount = products.length;

    searchFeature.pagination(resultPerPage);

    products = await searchFeature.query.clone();

    res.status(200).json({
        success: true,
        products,
        productsCount,
        resultPerPage,
        filteredProductsCount,
    });
});

// Get All Products ---Product Sliders
exports.getProducts = asyncErrorHandler(async (req, res, next) => {
    const products = await Product.find();

    res.status(200).json({
        success: true,
        products,
    });
});

// Get Product Details
exports.getProductDetails = asyncErrorHandler(async (req, res, next) => {

    const product = await Product.findById(req.params.id).populate("user", "name email");

    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    res.status(200).json({
        success: true,
        product,
    });
});

// Get All Products ---ADMIN
exports.getAdminProducts = asyncErrorHandler(async (req, res, next) => {
    const products = await Product.find().populate("user", "name email");

    res.status(200).json({
        success: true,
        products,
    });
});

// Create Product ---ADMIN
exports.createProduct = asyncErrorHandler(async (req, res, next) => {

    let images = [];
    if (typeof req.body.images === "string") {
        images.push(req.body.images);
    } else {
        images = req.body.images;
    }

    const imagesLink = [];

    for (let i = 0; i < images.length; i++) {
        const result = await cloudinary.v2.uploader.upload(images[i], {
            folder: "products",
        });

        imagesLink.push({
            public_id: result.public_id,
            url: result.secure_url,
        });
    }

    const result = await cloudinary.v2.uploader.upload(req.body.logo, {
        folder: "brands",
    });
    const brandLogo = {
        public_id: result.public_id,
        url: result.secure_url,
    };

    req.body.brand = {
        name: req.body.brandname,
        logo: brandLogo
    }
    req.body.images = imagesLink;
    req.body.user = req.user.id;

    if (req.body.specifications) {
        let specs = [];
        req.body.specifications.forEach((s) => {
            try {
                specs.push(typeof s === "string" ? JSON.parse(s) : s);
            } catch (err) {
                specs.push(s);
            }
        });
        req.body.specifications = specs;
    }

    const product = await Product.create(req.body);

    res.status(201).json({
        success: true,
        product
    });
});

// Update Product ---ADMIN
exports.updateProduct = asyncErrorHandler(async (req, res, next) => {

    let product = await Product.findById(req.params.id);

    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    if (req.body.images !== undefined) {
        let images = [];
        if (typeof req.body.images === "string") {
            images.push(req.body.images);
        } else {
            images = req.body.images;
        }
        for (let i = 0; i < product.images.length; i++) {
            await cloudinary.v2.uploader.destroy(product.images[i].public_id);
        }

        const imagesLink = [];

        for (let i = 0; i < images.length; i++) {
            const result = await cloudinary.v2.uploader.upload(images[i], {
                folder: "products",
            });

            imagesLink.push({
                public_id: result.public_id,
                url: result.secure_url,
            });
        }
        req.body.images = imagesLink;
    }

    if (req.body.logo && req.body.logo.length > 0) {
        try {
            await cloudinary.v2.uploader.destroy(product.brand.logo.public_id);
        } catch (err) {
            console.log("Cloudinary logo destroy skipped or failed: ", err.message);
        }
        const result = await cloudinary.v2.uploader.upload(req.body.logo, {
            folder: "brands",
        });
        const brandLogo = {
            public_id: result.public_id,
            url: result.secure_url,
        };

        req.body.brand = {
            name: req.body.brandname || product.brand.name,
            logo: brandLogo
        }
    } else {
        req.body.brand = {
            name: req.body.brandname || product.brand.name,
            logo: product.brand.logo
        }
    }

    if (req.body.specifications) {
        let specs = [];
        req.body.specifications.forEach((s) => {
            try {
                specs.push(typeof s === "string" ? JSON.parse(s) : s);
            } catch (err) {
                specs.push(s);
            }
        });
        req.body.specifications = specs;
    }
    req.body.user = req.user.id;

    product = await Product.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
        runValidators: true,
        useFindAndModify: false,
    });

    res.status(201).json({
        success: true,
        product
    });
});

// Delete Product ---ADMIN
exports.deleteProduct = asyncErrorHandler(async (req, res, next) => {

    const product = await Product.findById(req.params.id);

    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    for (let i = 0; i < product.images.length; i++) {
        await cloudinary.v2.uploader.destroy(product.images[i].public_id);
    }

    await product.remove();

    res.status(201).json({
        success: true
    });
});

// Create OR Update Reviews
exports.createProductReview = asyncErrorHandler(async (req, res, next) => {

    const { rating, comment, productId } = req.body;

    const review = {
        user: req.user._id,
        name: req.user.name,
        rating: Number(rating),
        comment,
    }

    const product = await Product.findById(productId);

    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    const isReviewed = product.reviews.find(review => review.user.toString() === req.user._id.toString());

    if (isReviewed) {

        product.reviews.forEach((rev) => { 
            if (rev.user.toString() === req.user._id.toString())
                (rev.rating = rating, rev.comment = comment);
        });
    } else {
        product.reviews.push(review);
        product.numOfReviews = product.reviews.length;
    }

    let avg = 0;

    product.reviews.forEach((rev) => {
        avg += rev.rating;
    });

    product.ratings = avg / product.reviews.length;

    await product.save({ validateBeforeSave: false });

    res.status(200).json({
        success: true
    });
});

// Get All Reviews of Product
exports.getProductReviews = asyncErrorHandler(async (req, res, next) => {

    const product = await Product.findById(req.query.id);

    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    res.status(200).json({
        success: true,
        reviews: product.reviews
    });
});

// Delete Reveiws
exports.deleteReview = asyncErrorHandler(async (req, res, next) => {

    const product = await Product.findById(req.query.productId);

    if (!product) {
        return next(new ErrorHandler("Product Not Found", 404));
    }

    const reviews = product.reviews.filter((rev) => rev._id.toString() !== req.query.id.toString());

    let avg = 0;

    reviews.forEach((rev) => {
        avg += rev.rating;
    });

    let ratings = 0;

    if (reviews.length === 0) {
        ratings = 0;
    } else {
        ratings = avg / reviews.length;
    }

    const numOfReviews = reviews.length;

    await Product.findByIdAndUpdate(req.query.productId, {
        reviews,
        ratings: Number(ratings),
        numOfReviews,
    }, {
        new: true,
        runValidators: true,
        useFindAndModify: false,
    });

    res.status(200).json({
        success: true,
    });
});

// Get products listed by the logged in user
exports.getMyProducts = asyncErrorHandler(async (req, res, next) => {
    const products = await Product.find({ user: req.user._id });

    res.status(200).json({
        success: true,
        products
    });
});

// Create product by normal user
exports.createProductUser = asyncErrorHandler(async (req, res, next) => {
    // If no logo is specified, use a default brand logo or structure
    let brandLogo = {
        public_id: "default_logo",
        url: "https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/flipkart-plus_8d85f4.png"
    };

    if (req.body.logo) {
        try {
            const result = await cloudinary.v2.uploader.upload(req.body.logo, {
                folder: "brands",
            });
            brandLogo = {
                public_id: result.public_id,
                url: result.secure_url,
            };
        } catch (err) {
            console.log("Brand logo upload skipped or failed, using default");
            brandLogo = {
                public_id: "default_logo_fallback",
                url: "https://static-assets-web.flixcart.com/www/linchpin/fk-cp-zion/img/flipkart-plus_8d85f4.png"
            };
        }
    }

    let images = [];
    if (typeof req.body.images === "string") {
        images.push(req.body.images);
    } else if (req.body.images) {
        images = req.body.images;
    }

    const imagesLink = [];
    for (let i = 0; i < images.length; i++) {
        try {
            // Check if it's already a valid url
            if (images[i].startsWith("http") && !images[i].startsWith("data:image")) {
                imagesLink.push({
                    public_id: "uploaded_img_" + Date.now() + "_" + i,
                    url: images[i]
                });
            } else {
                // Try uploading to Cloudinary
                try {
                    const result = await cloudinary.v2.uploader.upload(images[i], {
                        folder: "products",
                    });
                    imagesLink.push({
                        public_id: result.public_id,
                        url: result.secure_url,
                    });
                } catch (cloudinaryError) {
                    console.log("Cloudinary real upload failed, using local placeholder:", cloudinaryError.message);
                    // Fall back to a mock image to prevent submission error
                    imagesLink.push({
                        public_id: "mock_product_" + Date.now() + "_" + i,
                        url: images[i].startsWith("data:image") ? images[i] : "https://via.placeholder.com/150"
                    });
                }
            }
        } catch (err) {
            console.log("Image parsing failed: ", err.message);
        }
    }

    // Default image if none uploaded
    if (imagesLink.length === 0) {
        imagesLink.push({
            public_id: "default_product",
            url: "https://via.placeholder.com/150"
        });
    }

    req.body.brand = {
        name: req.body.brandname || req.body.brand || "Other",
        logo: brandLogo
    };
    req.body.images = imagesLink;
    req.body.user = req.user._id;

    if (!req.body.highlights || req.body.highlights.length === 0) {
        req.body.highlights = ["Good Condition"];
    }

    if (!req.body.specifications || req.body.specifications.length === 0) {
        req.body.specifications = [{ title: "Condition", description: "Used" }];
    } else {
        let specs = [];
        req.body.specifications.forEach((s) => {
            try {
                let parsed = typeof s === "string" ? JSON.parse(s) : s;
                // Normalize keys to title and description
                specs.push({
                    title: parsed.title || parsed.key || "Feature",
                    description: parsed.description || parsed.value || "Details"
                });
            } catch (err) {
                specs.push({
                    title: s.title || s.key || "Feature",
                    description: s.description || s.value || "Details"
                });
            }
        });
        req.body.specifications = specs;
    }

    // Ensure cuttedPrice/mrp is set
    if (!req.body.cuttedPrice) {
        req.body.cuttedPrice = req.body.mrp || req.body.price;
    }

    try {
        const product = await Product.create(req.body);
        res.status(201).json({
            success: true,
            product
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});