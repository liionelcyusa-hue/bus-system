const router = require('express').Router();
const controller = require('../controllers/reportController');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);
router.get('/monthly-passenger-bookings', controller.monthlyPassengerBookingReport);

module.exports = router;
