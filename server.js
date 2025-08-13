const express = require('express');
const app = express();
const path = require('path');
require('dotenv').config();
const port = process.env.PORT || 1000;
const cookieParser = require("cookie-parser");
const methodOverride = require('method-override');
const mongoose = require('mongoose');

// Middleware
app.use(cookieParser());
app.use(express.static('uploads'));
app.use(express.static(path.join(__dirname, 'src', 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'view'));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(methodOverride('_method'));

// Connect to MongoDB
const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.DATABASE_CONNECTION, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected:", connect.connection.host, connect.connection.name);
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1); // يوقف السيرفر لو الاتصال فشل
  }
};

// Start server بعد الاتصال بـ MongoDB
connectDB().then(() => {
  const API_PREFIX = "/api/v1";

  // Routes
  const authRoutes = require('./src/router/auth.routes');
  const adminRoutes = require('./src/router/admin.routes');
  const publicUser = require('./src/router/visitor.routes');

  app.use(`${API_PREFIX}/auth`, authRoutes);
  app.use(`${API_PREFIX}/admin`, adminRoutes);
  app.use(`${API_PREFIX}/public`, publicUser);

  // 404
  app.use((req, res) => {
    res.status(404).render('auth/404', { title: '404 - الصفحة غير موجودة' });
  });

  app.listen(port, () => {
    console.log(`App listening on port http://localhost:${port}/api/v1/public/homepage`);
  });
});
