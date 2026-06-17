const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');
const { validateAdminUser, validateStore } = require('../middlewares/validation');

// All admin routes require authentication + admin role
router.use(authMiddleware, roleMiddleware('admin'));

router.get('/dashboard', adminController.getDashboard);

// User management
router.get('/users', adminController.getUsers);
router.get('/users/:id', adminController.getUserById);
router.post('/users', validateAdminUser, adminController.createUser);
router.put('/users/:id', adminController.updateUser);
router.delete('/users/:id', adminController.deleteUser);

// Store management
router.get('/stores', adminController.getStores);
router.post('/stores', validateStore, adminController.createStore);
router.put('/stores/:id', adminController.updateStore);
router.delete('/stores/:id', adminController.deleteStore);

// Helper
router.get('/owners', adminController.getOwners);

module.exports = router;
