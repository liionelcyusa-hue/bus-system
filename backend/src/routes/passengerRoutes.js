const router = require('express').Router();
const controller = require('../controllers/passengerController');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);
router.get('/', controller.getPassengers);
router.post('/', controller.createPassenger);
router.put('/:id', controller.updatePassenger);
router.delete('/:id', controller.deletePassenger);

module.exports = router;
