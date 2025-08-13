const mongoose = require('mongoose');
const connectDB = async () => {
    try {
        const connect = await mongoose.connect(process.env.DATABASE_CONNECTION, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("Connected to MongoDB:", connect.connection.host, connect.connection.name);
    } catch (error) {
        console.error("MongoDB connection error:", error);
        process.exit(1); // يوقف السيرفر لو الاتصال فشل
    }
};
module.exports = connectDB;