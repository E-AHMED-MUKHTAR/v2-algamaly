const AsyncHandler = require("express-async-handler")
const NotificationDB = require("../model/Notification.model")
const UserDB = require("../model/user.model")
const { hashPassword, comparePassword } = require("../util/hash")
const jwtService = require('../service/jwtService');
const UAParser = require("ua-parser-js");
const requestIp = require("request-ip");
const loginPage = AsyncHandler(async (req, res) => {
  res.status(200).render("auth/login", { title: "تسجيل الدخول - الجملى تراڤيل" })
})
const checkUser = AsyncHandler(async (req, res) => {
  try {
    const { username, password, deviceData } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "ادخل البيانات من فضلك"
      });
    }
    const findUser = await UserDB.findOne({ userName: username });
    if (!findUser) {
      return res.status(400).json({
        success: false,
        message: "لا يوجد حساب"
      });
    }
    const compareingPassword = await comparePassword(password, findUser.password);
    if (!compareingPassword) {
      return res.status(400).json({
        success: false,
        message: "كلمه السر خطأ"
      });
    }
    const clientIp = requestIp.getClientIp(req) || "unknown";
    const parser = new UAParser(req.headers["user-agent"]);
    const ua = parser.getResult();
    const fullDeviceInfo = {
      ip: clientIp,
      browser: `${ua.browser.name || "unknown"} ${ua.browser.version || ""}`,
      os: `${ua.os.name || "unknown"} ${ua.os.version || ""}`,
      device: ua.device.model || "unknown",
      deviceType: ua.device.type || "unknown",
      language: deviceData?.language || req.headers["accept-language"] || "unknown",
      screenSize: deviceData?.screenSize || "unknown",
      timezone: deviceData?.timezone || "unknown",
      userAgent: req.headers["user-agent"] || "",
      lastLogin: new Date()
    };
    await UserDB.updateOne(
      { _id: findUser._id },
      { $set: { deviceInfo: fullDeviceInfo } }
    );
    const token = jwtService.generateToken({ id: findUser._id, role: findUser.role });
    res.cookie("access_token", token, {
      httpOnly: true,
      secure: false,
      maxAge: 1000 * 60 * 60
    });

    switch (findUser.role) {
      case "admin":
        return res.json({
          success: true,
          message: "successfully! Welcome."
        });
      case "client":
        return res.json({
          success: true,
          message: "successfully!"
        });
      default:
        return res.status(400).json({
          success: false,
          message: "شئ ما خطأ"
        });
    }
  } catch (error) {
    console.error("Error verifying code:", error);
    res.status(500).json({
      success: false,
      message: "Server error occurred"
    });
  }
});
const checkEmail = AsyncHandler(async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'ادخل البريد الالكتروني من فضلك'
      });
    }
    const findUser = await UserDB.findOne({ email })
    if (findUser) {
      return res.status(400).json({
        success: false,
        message: 'البريد الالكتروني مستخدم بالفعل'
      });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'البريد الالكتروني غير صحيح'
      });
    }
    else {
      newUser = new UserDB({
        email: email
      });
      await newUser.save();
      res.status(200).json({
        success: true,
        message: 'تم حفظ البريد'
      });
    }

  } catch (error) {
    console.error('Error verifying email:', error);
    res.status(500).json({
      success: false,
      message: 'Server error occurred'
    });
  }
})
const newApplication = AsyncHandler(async (req, res) => {
  try {
    const { fullName, email, phone, message , subject } = req.body;
    if (!fullName || !email || !phone || !message || !subject ) {
      return res.status(400).json({
        success: false,
        message: 'الرجاء ملء جميع الحقول المطلوبة'
      });
    }
    const newApplicant = new NotificationDB({
      fullName,
      email,
      phone,
      subject,
      message
    });
    await newApplicant.save();
    res.status(200).json({
      success: true,
      message: 'تم إرسال طلبك بنجاح'
    });
  } catch (error) {
    console.error('Error saving application:', error);
    res.status(500).json({
      success: false,
      message: 'حدث خطأ أثناء إرسال الطلب'
    });
  }
})
module.exports = {
  loginPage,
  checkUser,
  checkEmail,
  newApplication
}
