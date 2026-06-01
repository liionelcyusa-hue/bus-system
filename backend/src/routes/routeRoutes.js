const router = require('express').Router();
const controller = require('../controllers/routeController');
const requireAuth = require('../middleware/auth');

router.use(requireAuth);
router.get('/', controller.getRoutes);
router.post('/', controller.createRoute);
router.put('/:code', controller.updateRoute);
router.delete('/:code', controller.deleteRoute);

module.exports = router;
