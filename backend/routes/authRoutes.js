const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middlewares/authMiddleware');
const { validateRegister, validateLogin, validateChangePassword } = require('../middlewares/validation');

router.post('/register', validateRegister, authController.register);
router.post('/login', validateLogin, authController.login);
router.put('/change-password', authMiddleware, validateChangePassword, authController.changePassword);
router.get('/profile', authMiddleware, authController.getProfile);

module.exports = router;
