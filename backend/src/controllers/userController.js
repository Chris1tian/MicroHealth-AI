const User = require('../models/user');

// Fetch user details
exports.getUserDetails = async (req, res) => {
    try {
        const userId = req.user.id; // Assuming user ID is stored in the JWT token
        const user = await User.findByPk(userId);
        
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Fetch nutrition recommendations
exports.getNutritionRecommendations = async (req, res) => {
    try {
        const userId = req.user.id; // Assuming user ID is stored in the JWT token
        // Logic to fetch nutrition recommendations based on user data
        // This is a placeholder for actual recommendation logic
        const recommendations = {
            userId,
            recommendations: [
                { food: 'Broccoli', reason: 'High in vitamins' },
                { food: 'Salmon', reason: 'Rich in omega-3 fatty acids' },
            ],
        };

        res.status(200).json(recommendations);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};