// Server initialization for Cartiva
const path = require('path');
const express = require('express');
const cloudinary = require('cloudinary');
const app = require('./backend/app');
const connectDatabase = require('./backend/config/database');
const PORT = process.env.PORT || 4000;

// UncaughtException Error
process.on('uncaughtException', (err) => {
    console.log(`Error: ${err.message}`);
    process.exit(1);
});

const seedDatabase = require('./backend/config/seedData');

// Connect to Database and Seed Data
connectDatabase().then(async () => {
    // Only seed if the database is empty or we force it, to prevent clearing on hot reload
    const Product = require('./backend/models/productModel');
    const count = await Product.countDocuments();
    if (count === 0) {
        console.log("Database is empty. Running seeders...");
        await seedDatabase();
    } else {
        console.log(`Database already has ${count} products. Skipping seeding to prevent wiping out products.`);
    }
}).catch((err) => {
    console.error("Database connection error:", err);
});

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME || 'store',
    api_key: process.env.CLOUDINARY_API_KEY || '7467848571151',
    api_secret: process.env.CLOUDINARY_API_SECRET || 'secret_key',
});

// Mock Cloudinary for offline / local-only runs
const isCloudinaryMock = !process.env.CLOUDINARY_API_KEY ||
                         process.env.CLOUDINARY_API_KEY === '7467848571151' ||
                         process.env.CLOUDINARY_API_KEY.includes('key');

if (isCloudinaryMock) {
    console.log("=== [Mocking Cloudinary globally] ===");
    cloudinary.v2.uploader.upload = async (file, options) => {
        console.log(`[Mock Cloudinary Upload] folder: ${options?.folder || 'default'}`);
        return {
            public_id: "mock_pub_" + Math.random().toString(36).substring(2, 9),
            secure_url: file.startsWith("data:") ? file : "https://res.cloudinary.com/demo/image/upload/v1570979139/sample.jpg"
        };
    };
    cloudinary.v2.uploader.destroy = async (public_id) => {
        console.log(`[Mock Cloudinary Destroy] public_id: ${public_id}`);
        return { result: "ok" };
    };
}

// deployment
__dirname = path.resolve();
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '/frontend/build')))

    app.get('*', (req, res) => {
        res.sendFile(path.resolve(__dirname, 'frontend', 'build', 'index.html'))
    });
} else {
    app.get('/', (req, res) => {
        res.send('Server is Running! 🚀');
    });
}

const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
});

// Unhandled Promise Rejection
process.on('unhandledRejection', (err) => {
    console.log(`Error: ${err.message}`);
    server.close(() => {
        process.exit(1);
    });
});
