const mongoose = require('mongoose');

const connectDatabase = async () => {
    const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/flipkart";
    try {
        console.log(`Connecting to MongoDB at ${MONGO_URI}...`);
        await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
        console.log("Mongoose Connected successfully to local database.");
    } catch (err) {
        console.log("Local MongoDB connection failed:", err.message);
        console.log("Starting in-memory MongoDB database...");
        try {
            const { MongoMemoryServer } = require('mongodb-memory-server');
            const mongoServer = await MongoMemoryServer.create();
            const memoryUri = mongoServer.getUri();
            console.log(`In-memory MongoDB started at: ${memoryUri}`);
            await mongoose.connect(memoryUri, { useNewUrlParser: true, useUnifiedTopology: true });
            console.log("Mongoose Connected successfully to in-memory database.");
            
            // Override MONGO_URI for seeders/etc.
            process.env.MONGO_URI = memoryUri;
        } catch (memErr) {
            console.error("Failed to start in-memory MongoDB:", memErr.message);
            throw memErr;
        }
    }
}

module.exports = connectDatabase;