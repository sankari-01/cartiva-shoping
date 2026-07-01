const mongoose = require('mongoose');
const User = require('../models/userModel');
const Product = require('../models/productModel');
const Banner = require('../models/bannerModel');

const products = [
    {
        name: "realme 9 Pro 5G (Sunrise Blue, 128 GB)",
        description: "Capture the magic of dawn with the Realme 9 Pro 5G Sunrise Blue. Powered by Snapdragon 695 5G processor, it offers 64MP triple camera, 120Hz ultra smooth display and 33W Dart Charge.",
        highlights: [
            "6 GB RAM | 128 GB ROM | Expandable Upto 256 GB",
            "16.76 cm (6.6 inch) Full HD+ Display",
            "64MP + 8MP + 2MP | 16MP Front Camera",
            "5000 mAh Li-ion Polymer Battery",
            "Qualcomm Snapdragon 695 Processor"
        ],
        specifications: [
            { title: "In The Box", description: "Handset, Adapter, USB Cable, Important Info Booklet with Warranty Card, Quick Guide, SIM Card Tool, Screen Protect Film, TPU Case" },
            { title: "Model Number", description: "RMX3471" },
            { title: "Model Name", description: "9 Pro 5G" },
            { title: "Color", description: "Sunrise Blue" },
            { title: "Browse Type", description: "Smartphones" }
        ],
        price: 17999,
        cuttedPrice: 21999,
        images: [
            { public_id: "p1_img1", url: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80" }
        ],
        brand: {
            name: "Realme",
            logo: { public_id: "realme_logo", url: "https://upload.wikimedia.org/wikipedia/commons/1/1a/Realme-logo.svg" }
        },
        category: "Mobiles",
        stock: 50,
        warranty: 1,
        ratings: 4.5,
        numOfReviews: 1
    },
    {
        name: "ASUS TUF Gaming F15 Core i5 10th Gen",
        description: "Geared for serious gaming and rocking a slick new style, TUF Gaming F15 is a feature-packed Windows 10 Home gaming laptop with the power to carry you to victory.",
        highlights: [
            "Intel Core i5 Processor (10th Gen)",
            "8 GB DDR4 RAM | 512 GB SSD",
            "NVIDIA GeForce GTX 1650 Graphics",
            "144Hz Refresh Rate Display",
            "Windows 10 Home (64-bit)"
        ],
        specifications: [
            { title: "Processor Name", description: "Core i5" },
            { title: "RAM", description: "8 GB" },
            { title: "SSD Capacity", description: "512 GB" },
            { title: "Screen Size", description: "39.62 cm (15.6 inch)" }
        ],
        price: 49990,
        cuttedPrice: 70990,
        images: [
            { public_id: "p2_img1", url: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=600&auto=format&fit=crop&q=80" }
        ],
        brand: {
            name: "ASUS",
            logo: { public_id: "asus_logo", url: "https://upload.wikimedia.org/wikipedia/commons/2/2e/ASUS_Logo.svg" }
        },
        category: "Electronics",
        stock: 12,
        warranty: 1,
        ratings: 4.6,
        numOfReviews: 0
    },
    {
        name: "SAMSUNG Galaxy S22 Ultra 5G (Phantom Black, 256 GB)",
        description: "The first Galaxy S with embedded S Pen. Write comfortably, sketch, edit and do more with the power of Snapdragon 8 Gen 1, Nightography camera, and 120Hz Dynamic AMOLED 2X display.",
        highlights: [
            "12 GB RAM | 256 GB ROM",
            "17.27 cm (6.8 inch) Quad HD+ Display",
            "108MP + 12MP + 10MP + 10MP | 40MP Front Camera",
            "5000 mAh Lithium-ion Battery",
            "Octa Core Processor"
        ],
        specifications: [
            { title: "In The Box", description: "Handset, Data Cable, Ejection Pin, QSG" },
            { title: "Model Name", description: "Galaxy S22 Ultra 5G" },
            { title: "Color", description: "Phantom Black" }
        ],
        price: 109999,
        cuttedPrice: 131999,
        images: [
            { public_id: "p3_img1", url: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80" }
        ],
        brand: {
            name: "SAMSUNG",
            logo: { public_id: "samsung_logo", url: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg" }
        },
        category: "Mobiles",
        stock: 15,
        warranty: 1,
        ratings: 4.8,
        numOfReviews: 0
    },
    {
        name: "HP Pavilion Ryzen 5 Hexa Core Gaming Laptop",
        description: "Built for gaming and everyday multitasking, HP Pavilion is powered by Ryzen 5 Hexa Core, NVIDIA GTX 1650, and sports micro-edge bezel display.",
        highlights: [
            "AMD Ryzen 5 Hexa Core Processor",
            "8 GB DDR4 RAM | 512 GB SSD",
            "NVIDIA GeForce GTX 1650",
            "Windows 11 Home",
            "39.62 cm (15.6 inch) Full HD Display"
        ],
        specifications: [
            { title: "Processor Name", description: "Ryzen 5 Hexa Core" },
            { title: "RAM", description: "8 GB" },
            { title: "SSD Capacity", description: "512 GB" }
        ],
        price: 52990,
        cuttedPrice: 65990,
        images: [
            { public_id: "p4_img1", url: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=600&auto=format&fit=crop&q=80" }
        ],
        brand: {
            name: "HP",
            logo: { public_id: "hp_logo", url: "https://upload.wikimedia.org/wikipedia/commons/a/ad/HP_logo_2012.svg" }
        },
        category: "Electronics",
        stock: 8,
        warranty: 1,
        ratings: 4.4,
        numOfReviews: 0
    }
];

const seedDatabase = async () => {
    try {
        console.log("Resetting database for fresh seeding...");
        await Product.deleteMany({});
        await User.deleteMany({});
        await Banner.deleteMany({});
        
        console.log("Seeding Database...");
        
        // Create a default admin user
        const admin = await User.create({
            name: "Cartiva Admin",
            email: "admin@ecommerce.com",
            gender: "male",
            password: "admin123",
            role: "admin",
            avatar: {
                public_id: "admin_avatar",
                url: "https://res.cloudinary.com/demo/image/upload/v1570979139/sample.jpg"
            }
        });
        console.log("Default Admin User created: admin@ecommerce.com / admin123");

        // Create a default customer user
        await User.create({
            name: "John Doe",
            email: "john@gmail.com",
            gender: "male",
            password: "password123",
            role: "user",
            avatar: {
                public_id: "user_avatar",
                url: "https://res.cloudinary.com/demo/image/upload/v1570979139/sample.jpg"
            }
        });
        console.log("Default Customer User created: john@gmail.com / password123");

        // Create the user's custom account for quick testing
        await User.create({
            name: "Sankar",
            email: "sankarisaravanan0109@gmail.com",
            gender: "male",
            password: "password123",
            role: "user",
            avatar: {
                public_id: "sankar_avatar",
                url: "https://res.cloudinary.com/demo/image/upload/v1570979139/sample.jpg"
            }
        });
        console.log("Custom User created: sankarisaravanan0109@gmail.com / password123");

        // Insert products
        const productsWithUser = products.map(p => ({
            ...p,
            user: admin._id
        }));

        await Product.insertMany(productsWithUser);
        console.log("Stable Unsplash products seeded successfully!");

        // Seed 5 default category banners matching user uploaded ones
        await Banner.create([
            {
                image: {
                    public_id: "default_fashion",
                    url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80"
                }
            },
            {
                image: {
                    public_id: "default_electronics",
                    url: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1600&auto=format&fit=crop&q=80"
                }
            },
            {
                image: {
                    public_id: "default_groceries",
                    url: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&auto=format&fit=crop&q=80"
                }
            },
            {
                image: {
                    public_id: "default_kids",
                    url: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=1600&auto=format&fit=crop&q=80"
                }
            },
            {
                image: {
                    public_id: "default_mens",
                    url: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=1600&auto=format&fit=crop&q=80"
                }
            }
        ]);
        console.log("5 default custom banners seeded successfully!");
    } catch (error) {
        console.error("Error seeding database:", error);
    }
};

module.exports = seedDatabase;
