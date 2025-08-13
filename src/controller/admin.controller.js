const AsyncHandler = require("express-async-handler")
const UserDB = require("../model/user.model")
const moment = require('moment');
const traveler = require("../model/client")
const allTraveler = require("../model/introducer")
const Notification = require('../model/Notification.model');
const Visitor = require('../model/visitor.model');
const { getFlights } = require('../service/flightService');

const { getDashboardStats } = require("../service/dashboardStats");
const mongoose = require('mongoose');
const adminDashboard = AsyncHandler(async (req, res) => {
    const slug = req.params.userName;
    const user = await UserDB.findOne({ slug: slug });
    const stats = await getDashboardStats();
    res.status(200).render("admin/dashboard", {
        title: `Welcome ${user.userName}`,
        user,
        stats
    });
})
const searchTable = AsyncHandler(async (req, res) => {
    const slug = req.params.userName;
    const user = await UserDB.findOne({ slug: slug });
    const dataArray = await traveler.find({});
    const data = dataArray || []
    res.status(200).render("admin/search-table", { title: `Welcome ${user.userName}`, user, data })
})
const travelerDetails = AsyncHandler(async (req, res) => {
    const slug = req.params.userName;
    const user = await UserDB.findOne({ slug: slug });
    const dataArray = await allTraveler.find({});
    const data = dataArray || []
    res.status(200).render("admin/traveler-search-table", { title: `Welcome ${user.userName}`, user, data, moment })
})
const addTraveler = AsyncHandler(async (req, res) => {
    const slug = req.params.userName;
    const user = await UserDB.findOne({ slug: slug });
    res.status(200).render("admin/add-traveler", { title: `Welcome ${user.userName}`, user })
})
const traveldetails = AsyncHandler(async (req, res) => {
    try {
        var regex = new RegExp(req.query["term"], 'i');
        var applicant = traveler.find({ travel_details: regex }, { 'travel_details': 1 }).limit(6);
        var data = await applicant.exec();
        var result = [];
        if (data && data.length > 0) {
            data.forEach(element => {
                let obj = {
                    label: element.travel_details
                };
                result.push(obj);
            });
        }
        res.jsonp(result);
    } catch (err) {
        res.status(500).send(err);
    }
});
const name_suggest = AsyncHandler(async (req, res) => {
    try {
        const regex = new RegExp(req.query["term"], 'i');
        const data = await allTraveler.find(
            { name: regex },
            { name: 1, subscriptions: 1 }
        ).limit(6);
        const result = data.map(el => {
            const sub = el.subscriptions[0] || {};
            return {
                label: el.name,
                value: el.name,
                directorName: sub.directorName || '',
                date: sub.date || '',
                direction: sub.direction || '',
                status: sub.status || '',
                phoneNumber: sub.phoneNumber || '',
                notes: sub.notes || ''
            };
        });
        res.jsonp(result);
    } catch (err) {
        console.error(err);
        res.status(500).send(err);
    }
});
const adding = AsyncHandler(async (req, res) => {
    const { travel_details, name, passportId, directorName, direction, status, phoneNumber, notes } = req.body;
    try {
        let subscriber = await traveler.findOne({ travel_details });
        if (!subscriber) {
            subscriber = new traveler({ travel_details, subscriptions: [] });
        }
        const newSubscription = {
            name: name,
            passportId: passportId,
            directorName: directorName,
            direction: direction,
            status: status,
            phoneNumber: phoneNumber,
            notes: notes
        };
        if (newSubscription) {
            subscriber.subscriptions.push(newSubscription);
            await subscriber.save();
            res.status(200).json({
                success: true,
                message: 'تم إضافة المسافر بنجاح'
            });
        }
    } catch (error) {
        res.status(200).json({
            success: false,
            message: 'حدث خطأ في إضافة '
        });
    }
})
const addingIntroducer = AsyncHandler(async (req, res) => {
    const slug = req.params.userName;
    const user = await UserDB.findOne({ slug: slug });
    res.status(200).render("admin/add-introducer", { title: `Welcome ${user.userName}`, user })
})
const addIntroducer = AsyncHandler(async (req, res) => {
    const { name, directorName, direction, status, phoneNumber, notes } = req.body;
    try {
        let introducer = await allTraveler.findOne({ name });
        if (!introducer) {
            introducer = new allTraveler({ name, subscriptions: [] });
        }
        const newSubscription = {
            directorName: directorName,
            date: new Date(),
            direction: direction,
            status: status,
            phoneNumber: phoneNumber,
            notes: notes
        };
        if (newSubscription) {
            introducer.subscriptions.push(newSubscription);
            await introducer.save();
            res.status(200).json({
                success: true,
                message: 'تم إضافة الوكيل بنجاح'
            });
        }
    } catch (error) {
        res.status(200).json({
            success: false,
            message: 'حدث خطأ في إضافة الوكيل'
        });
    }
});
const getNotifications = AsyncHandler(async (req, res) => {
    try {
        const notifications = await Notification.find({ isRead: false }) // الغير مقروءة فقط
            .sort({ createdAt: -1 })
            .limit(10);
        const count = notifications.length;
        res.json({
            count,
            notifications
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'حدث خطأ في جلب الإشعارات' });
    }
});
const markAsRead = AsyncHandler(async (req, res) => {
    await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
    res.redirect('/api/v1/admin/edit/admin/#messages');
});
const DeleteMessage = AsyncHandler(async (req, res) => {
    await Notification.findByIdAndDelete(req.params.id);
    res.redirect('/api/v1/admin/edit/admin/#messages');
});

const logout = AsyncHandler(async (req, res) => {
    try {
        res.clearCookie("access_token");
        res.redirect('/api/v1/public/homepage');
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'حدث خطأ أثناء تسجيل الخروج' });
    }
});

const edit = AsyncHandler(async (req, res) => {
    const slug = req.params.userName;
    const user = await UserDB.findOne({ slug: slug });
    const stats = await getDashboardStats();
    const notifications = await Notification.find().sort({ createdAt: -1 });

    const clients = await traveler.find({}, { travel_details: 1, subscriptions: 1 });
    let subscriptionsList = clients.flatMap(client =>
        client.subscriptions.map(sub => ({
            travelDetails: client.travel_details,
            travelId: client._id,       // ID الرحلة
            _id: sub._id,       // ID الراكب
            name: sub.name,
            passportId: sub.passportId,
            directorName: sub.directorName,
            direction: sub.direction,
            phoneNumber: sub.phoneNumber,
            notes: sub.notes,
            createdAt: sub.createdAt,
        }))
    );
    subscriptionsList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const introducers = await allTraveler.find();

    // تفريغ البيانات بطريقة مناسبة للعرض
    const introducersList = introducers.flatMap(intro =>
        intro.subscriptions.map(sub => ({
            introducerName: intro.name,
            tripId: intro._id,
            date: sub.date,
            directorName: sub.directorName,
            direction: sub.direction,
            status: sub.status,
            phoneNumber: sub.phoneNumber,
            notes: sub.notes,
            introducerId: sub._id,

        }))
    );
var flights = [];
    res.status(200).render("admin/edit",
        {
            title: `Welcome ${user.userName}`,
            user,
            stats,
            notifications,
            subscriptionsList,
            introducersList,
            flights
        })
})

const DeleteTraveler = AsyncHandler(async (req, res) => {
    await traveler.findOneAndUpdate(
        { 'subscriptions._id': req.params.id },
        { $pull: { subscriptions: { _id: req.params.id } } }
    );
    res.redirect('/api/v1/admin/edit/admin/#travelers');
});

const DeleteIntroducer = AsyncHandler(async (req, res) => {
    await allTraveler.findOneAndUpdate(
        { 'subscriptions._id': req.params.id },
        { $pull: { subscriptions: { _id: req.params.id } } }
    );
    res.redirect('/api/v1/admin/edit/admin/#applicants');
});

const updateTravelerDetails = AsyncHandler(async (req, res) => {
    try {
        await traveler.updateOne(
            { _id: req.params.id, "subscriptions._id": req.params.subId },
            {
                $set: {
                    travel_details: req.body.travel_details,
                    "subscriptions.$.name": req.body.name,
                    "subscriptions.$.passportId": req.body.passportId,
                    "subscriptions.$.directorName": req.body.directorName,
                    "subscriptions.$.direction": req.body.direction,
                    "subscriptions.$.status": req.body.status,
                    "subscriptions.$.phoneNumber": req.body.phoneNumber,
                    "subscriptions.$.notes": req.body.notes
                }
            }
        );

        res.redirect('/api/v1/admin/edit/admin/#travelers');
    } catch (err) {
        console.error(err);
        res.status(500).send('حدث خطأ أثناء التعديل');
    }
});
const updateIntroducerDetails = AsyncHandler(async (req, res) => {
    try {
        await allTraveler.updateOne(
            { _id: req.params.id, "subscriptions._id": req.params.subId },
            {
                $set: {
                    name: req.body.name,
                    "subscriptions.$.directorName": req.body.directorName,
                    "subscriptions.$.direction": req.body.direction,
                    "subscriptions.$.status": req.body.status,
                    "subscriptions.$.phoneNumber": req.body.phoneNumber,
                    "subscriptions.$.notes": req.body.notes
                }
            }
        );

        res.redirect('/api/v1/admin/edit/admin/#applicants');
    } catch (err) {
        console.error(err);
        res.status(500).send('حدث خطأ أثناء التعديل');
    }
});

// const searchFlight = AsyncHandler(async (req, res) => {
//     const { departure, arrival, date } = req.query;
//     try {
//         const flights = await getFlights(departure, arrival, date);
//            if (!flights || flights.length === 0) {
//             console.log("لا توجد رحلات");
//         } else {
//             // نطبع كل رحلة في الكونسل
//             flights.forEach((flight, index) => {
//                 console.log(`رحلة ${index + 1}:`);
//                 console.log("اسم الرحلة:", flight.name);
//                 console.log("الوجهة:", flight.destination);
//                 console.log("تاريخ البداية:", flight.startDate);
//                 console.log("تاريخ النهاية:", flight.endDate);
//                 console.log("وقت المغادرة:", flight.departureTime);
//                 console.log("وقت الوصول:", flight.arrivalTime);
//                 console.log("السعر:", flight.price);
//                 console.log("عدد المقاعد:", flight.bookedSeats, "/", flight.totalSeats);
//                 console.log("الحالة:", flight.active ? "نشطة" : "ملغاة");
//                 console.log("----------------------------");
//             });
//         }

      
//         res.json({ flights }); 
//     } catch (err) {
//         res.status(500).json({ error: 'خطأ في جلب بيانات الرحلات: ' + err.message });
//     }
// });



module.exports = {
    adminDashboard,
    searchTable,
    travelerDetails,
    addTraveler,
    traveldetails,
    name_suggest,
    adding,
    addingIntroducer,
    addIntroducer,
    markAsRead,
    getNotifications,
    logout,
    edit,
    DeleteMessage,
    DeleteTraveler,
    updateTravelerDetails,
    DeleteIntroducer,
    updateIntroducerDetails,
    // searchFlight
};