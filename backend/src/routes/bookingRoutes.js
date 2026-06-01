const router = require('express').Router();
const controller = require('../controllers/bookingController');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);
router.get('/', controller.getBookings);
router.post('/', controller.createBooking);
router.put('/:id', controller.updateBooking);
router.delete('/:id', controller.deleteBooking);

module.exports = router;
