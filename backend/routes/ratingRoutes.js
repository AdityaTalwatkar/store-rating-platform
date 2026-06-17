const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { validateRating } = require('../middlewares/validation');

router.use(authMiddleware, roleMiddleware('user'));

router.post('/stores/:store_id', validateRating, ratingController.submitRating);
router.get('/stores/:store_id', ratingController.getMyRating);
router.delete('/stores/:store_id', ratingController.deleteRating);

module.exports = router;
