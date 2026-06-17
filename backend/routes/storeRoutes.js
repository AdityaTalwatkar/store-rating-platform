const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// Normal users view stores
router.get('/', authMiddleware, roleMiddleware('user', 'admin'), storeController.getStores);

// Store owner dashboard
router.get('/owner/dashboard', authMiddleware, roleMiddleware('owner'), storeController.getOwnerDashboard);

module.exports = router;
