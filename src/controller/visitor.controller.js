const AsyncHandler = require("express-async-handler")
const Visitor = require('../model/visitor.model');
const geoip = require('geoip-lite');
const useragent = require('useragent');
const requestIp = require('request-ip');
const connectDB = require("../config/dataBaseConnection");
const homepage = AsyncHandler(async (req, res) => {
  try {
    await connectDB();
    const ip = requestIp.getClientIp(req) || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const geo = geoip.lookup(ip) || {};
    const agent = useragent.parse(req.headers['user-agent']);

    const filter = {
      ip,
      country: geo.country || 'Unknown',
      city: geo.city || 'Unknown',
      os: agent.os.toString()
    };

    let visitor = await Visitor.findOne(filter);

    if (visitor) {
      // لو موجود، زود العداد وحدث وقت بداية الجلسة
      visitor.visitsCount = (visitor.visitsCount || 1) + 1;
      visitor.sessionStart = new Date();
      await visitor.save();
    } else {
      // لو جديد، سجل بياناته مع بداية الجلسة
      visitor = new Visitor({
        ...filter,
        visitsCount: 1,
        sessionStart: new Date()
      });
      await visitor.save();
    }

    res.status(200).render('global/index', { title: "الجملي لالحاق العماله المصريه بالخارج" });

  } catch (err) {
    console.error(err);
    res.status(500).render('global/index', { title: "الجملي لالحاق العماله المصريه بالخارج" });
  }
});
const getAllVisitors =AsyncHandler( async (req, res) => {
  const visitors = await Visitor.find().sort({ date: -1 });
  res.render('dashboard', { visitors });
});
const contact =AsyncHandler( async (req, res) => {
  res.render('global/contact', { title: "الجملي لالحاق العماله المصريه بالخارج" });
});
const about =AsyncHandler( async (req, res) => {
  res.render('global/about', { title: "الجملي لالحاق العماله المصريه بالخارج" });
});

const services =AsyncHandler( async (req, res) => {
  res.render('global/services', { title: "الجملي لالحاق العماله المصريه بالخارج" });
});

const trackSession = AsyncHandler ( async (req , res) => {
      try {
        await connectDB();
    const ip = requestIp.getClientIp(req) || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    const { duration } = req.body;

    let visitor = await Visitor.findOne({ ip });
    if (visitor) {
      visitor.sessionEnd = new Date();
      visitor.sessionDuration = duration;
      await visitor.save();
    }

    res.status(204).end(); 
  } catch (err) {
    console.error(err);
    res.status(500).end();
  }
});
module.exports = {
  homepage,
  getAllVisitors,
  contact,
  about,
  services,
  trackSession  
}