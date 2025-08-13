# 🛫 Algamaly Travel - نظام وكالة السفر

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.1.0-blue.svg)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.16.5-green.svg)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

> نظام متكامل لإدارة وكالة سفر مع تتبع العملاء وإدارة الحجوزات والخدمات السياحية

## 📋 جدول المحتويات

- [نظرة عامة](#نظرة-عامة)
- [المميزات](#المميزات)
- [التقنيات المستخدمة](#التقنيات-المستخدمة)
- [متطلبات النظام](#متطلبات-النظام)
- [التثبيت والتشغيل](#التثبيت-والتشغيل)
- [هيكل المشروع](#هيكل-المشروع)
- [API Endpoints](#api-endpoints)
- [قاعدة البيانات](#قاعدة-البيانات)
- [الترخيص](#الترخيص)

## 🎯 نظرة عامة

**Algamaly Travel** هو نظام ويب متكامل مصمم لإدارة وكالة سفر حديثة. يوفر النظام إدارة شاملة للعملاء، تتبع معلومات الجوازات، إدارة الحجوزات، وتقديم خدمات سياحية متنوعة.

### 🚀 المميزات الرئيسية

- **إدارة العملاء**: تسجيل وتتبع بيانات العملاء مع معلومات الجوازات
- **نظام الحجوزات**: إدارة حجوزات الطيران والسياحة
- **لوحة تحكم إدارية**: إحصائيات شاملة وإدارة المستخدمين
- **تتبع الزوار**: تحليلات مفصلة لزوار الموقع
- **خدمات متعددة**: رحلات إلى وجهات عالمية متنوعة
- **واجهة مستخدم عربية**: تصميم متجاوب مع دعم كامل للغة العربية

## 🛠️ التقنيات المستخدمة

### Backend
- **Node.js** - بيئة تشغيل JavaScript
- **Express.js** - إطار عمل الويب
- **MongoDB** - قاعدة بيانات NoSQL
- **Mongoose** - ODM لـ MongoDB
- **JWT** - مصادقة المستخدمين
- **bcrypt** - تشفير كلمات المرور

### Frontend
- **EJS** - محرك القوالب
- **Bootstrap 5** - إطار عمل CSS
- **SCSS** - معالج CSS متقدم
- **JavaScript** - التفاعل في المتصفح

### أدوات إضافية
- **Multer** - معالجة الملفات
- **Moment.js** - معالجة التواريخ
- **GeoIP** - تحديد موقع المستخدم
- **User-Agent** - تحليل متصفح المستخدم

## 📋 متطلبات النظام

- **Node.js** 18.0 أو أحدث
- **MongoDB** 6.0 أو أحدث
- **npm** أو **yarn**

## 🚀 التثبيت والتشغيل

### 1. استنساخ المشروع
```bash
git clone https://github.com/yourusername/algamaly-travel.git
cd algamaly-travel
```

### 2. تثبيت التبعيات
```bash
npm install
```

### 3. إعداد متغيرات البيئة
أنشئ ملف `.env` في المجلد الجذر:
```env
PORT=1000
MONGODB_URI=mongodb://localhost:27017/algamaly_travel
JWT_SECRET=your_jwt_secret_here
NODE_ENV=development
```

### 4. تشغيل قاعدة البيانات
تأكد من تشغيل MongoDB:
```bash
mongod
```

### 5. تشغيل التطبيق
```bash
# وضع التطوير
npm run dev

# وضع الإنتاج
npm start
```

### 6. الوصول للتطبيق
- **الواجهة العامة**: http://localhost:3000/api/v1/public/homepage
- **لوحة الإدارة**: http://localhost:3000/api/v1/admin/dashboard
- **API**: http://localhost:3000/api/v1

## 📁 هيكل المشروع

```
Algamaly_v3/
├── src/
│   ├── config/          # إعدادات قاعدة البيانات
│   ├── controller/      # منطق الأعمال
│   ├── middleware/      # وسائط التطبيق
│   ├── model/          # نماذج قاعدة البيانات
│   ├── public/         # الملفات الثابتة (CSS, JS, Images)
│   ├── router/         # مسارات التطبيق
│   ├── service/        # خدمات الأعمال
│   ├── util/           # أدوات مساعدة
│   └── view/           # قوالب العرض
├── server.js           # نقطة بداية التطبيق
├── package.json        # تبعيات المشروع
└── README.md          # هذا الملف
```

## 🔌 API Endpoints

### المصادقة (Authentication)
- `POST /api/v1/auth/login` - تسجيل الدخول
- `POST /api/v1/auth/register` - إنشاء حساب جديد
- `POST /api/v1/auth/logout` - تسجيل الخروج

### الإدارة (Admin)
- `GET /api/v1/admin/dashboard/:userName` - لوحة التحكم
- `GET /api/v1/admin/search-table/:userName` - جدول البحث
- `POST /api/v1/admin/add-traveler` - إضافة مسافر جديد
- `GET /api/v1/admin/traveler-details` - تفاصيل المسافرين

### العامة (Public)
- `GET /api/v1/public/homepage` - الصفحة الرئيسية
- `GET /api/v1/public/services` - الخدمات
- `GET /api/v1/public/about` - من نحن
- `GET /api/v1/public/contact` - اتصل بنا

## 🗄️ قاعدة البيانات

### النماذج الرئيسية

#### المستخدم (User)
- معلومات الحساب الأساسية
- دور المستخدم (admin/client)
- معلومات الجهاز والموقع

#### العميل (Client)
- تفاصيل السفر
- معلومات الجواز
- بيانات الاتصال

#### الزائر (Visitor)
- تتبع زيارات الموقع
- معلومات الموقع الجغرافي
- إحصائيات الجلسات

## 🎨 المميزات التقنية

### الأمان
- تشفير كلمات المرور باستخدام bcrypt
- مصادقة JWT للمستخدمين
- حماية من CSRF
- تحقق من الصلاحيات

### الأداء
- معالجة غير متزامنة للطلبات
- تحسين استعلامات قاعدة البيانات
- تخزين مؤقت للبيانات الثابتة

### قابلية التوسع
- هيكل معماري قابل للتوسع
- فصل واضح بين الطبقات
- إدارة مركزية للتبعيات



## 📝 الترخيص

هذا المشروع مرخص تحت رخصة ISC. راجع ملف [LICENSE](LICENSE) للمزيد من التفاصيل.

## 👨‍💻 المطور

**Ahmed Mukhtar**
- [GitHub](https://github.com/E-AHMED-MUKHTAR)
- [LinkedIn](https://www.linkedin.com/in/ahmd-mukhtar/)

## 📞 الدعم

إذا واجهت أي مشاكل أو لديك أسئلة:

- افتح [Issue](https://www.facebook.com/profile.php?id=61558006483383&rdid=3AW4b74S4NKBX2kr) جديد
- تواصل معنا عبر البريد الإلكتروني
- راجع [التوثيق](docs/) للمزيد من المعلومات

