const express = require('express')
const app = express()
const path = require('path');
require('dotenv').config();
const port = process.env.PORT || 1000;
const cookieParser = require("cookie-parser");
app.use(cookieParser());
app.set('view engine', 'ejs');
app.use(express.static('uploads'));
app.use(express.static(path.join(__dirname, 'src', 'public')));
app.set('views', path.join(__dirname, 'src', 'view'));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
const methodOverride = require('method-override');
app.use(methodOverride('_method'));

const mongoose = require('mongoose');
mongoose.connect(process.env.DATABASE_CONNECTION, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB:', err);
  });


const API_PREFIX = "/api/v1";
// /api/v1/auth
const authRoutes = require('./src/router/auth.routes');
app.use(`${API_PREFIX}/auth`, authRoutes);
// /api/v1/admin
const adminRoutes = require('./src/router/admin.routes');
app.use(`${API_PREFIX}/admin`, adminRoutes);
// /api/v1/public
const publicUser = require('./src/router/visitor.routes');
app.use(`${API_PREFIX}/public`, publicUser);
app.listen(port, () => {
  console.log(`app listening on port http://localhost:${port}/api/v1/public/homepage`)
})
app.use((req, res) => {
  res.status(404).render('auth/404', { title: '404 - الصفحة غير موجودة' });
});