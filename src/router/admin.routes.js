const express = require("express");
const router = express.Router();
const adminController = require("../controller/admin.controller");
const { verifyToken } = require("../middleware/auth.middleware");
const authorizeRoles = require("../middleware/role.middleware");
//  DASHBOARD PAGE
router.get("/dashboard/:userName",verifyToken,authorizeRoles("admin"),adminController.adminDashboard);
//  TRAVELING PAGE DETAILS
router.get("/travel-search/:userName",verifyToken,authorizeRoles("admin"),adminController.searchTable);
//  TRAVELING PAGE DETAILS
router.get("/traveler-search/:userName",verifyToken,authorizeRoles("admin"),adminController.travelerDetails);
// GET ADD TRAVELER PAGE
router.get("/add-traveler/:userName",verifyToken,authorizeRoles("admin"),adminController.addTraveler);
//  AUTO SUGGEST FOR EASY TRANSACTION
router.get("/autocomplet/",verifyToken,authorizeRoles("admin"),adminController.traveldetails);
// AUTO SUGGEST FOR EASY TRANSACTION
router.get("/autosuggest/",verifyToken,authorizeRoles("admin"),adminController.name_suggest);
// ADD TRAVELER
router.post("/adding",verifyToken,authorizeRoles("admin"),adminController.adding);
// GET ADD INTRODUCER PAGE 
router.get("/add-introducer/:userName",verifyToken,authorizeRoles("admin"),adminController.addingIntroducer);
//  ADDING INTRODUCER
router.post("/adding-introducer",verifyToken,authorizeRoles("admin"),adminController.addIntroducer);
// UPDATE NOTIFICATION ALARM
router.get('/notifications',verifyToken,authorizeRoles("admin"),adminController.getNotifications);
//  MAKE MESSAGE READ 
router.patch('/notifications/:id/read',verifyToken,authorizeRoles("admin"), adminController.markAsRead);
// DELETE MESSAGE
router.delete('/notifications/:id/delete',verifyToken,authorizeRoles("admin"), adminController.DeleteMessage);
// LOGOUT
router.get('/logout',verifyToken,authorizeRoles("admin"), adminController.logout);
// PAGE
router.get("/edit/:userName",verifyToken,authorizeRoles("admin"),adminController.edit);

router.delete('/traveler/:id/delete',verifyToken,authorizeRoles("admin"), adminController.DeleteTraveler);

router.delete('/introducer/:id/delete',verifyToken,authorizeRoles("admin"), adminController.DeleteIntroducer);

router.post('/update-traveler/:id/:subId', verifyToken, authorizeRoles("admin"), adminController.updateTravelerDetails);

router.post('/update-introducer/:id/:subId', verifyToken, authorizeRoles("admin"), adminController.updateIntroducerDetails);

module.exports = router;