const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// Fetch user details
router.get('/me', authMiddleware.verifyToken, userController.getUserDetails);

// Fetch nutrition recommendations
router.get('/nutrition', authMiddleware.verifyToken, userController.getNutritionRecommendations);

module.exports = router;