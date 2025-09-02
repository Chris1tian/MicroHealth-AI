const { Sequelize, DataTypes } = require('sequelize');
const dbConfig = require('../config/db');

const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, {
    host: dbConfig.host,
    dialect: dbConfig.dialect,
});

const User = require('./user')(sequelize, DataTypes);
const Payment = require('./payment')(sequelize, DataTypes);
const Dashboard = require('./dashboard')(sequelize, DataTypes);

// Define associations if any
User.hasMany(Payment, { foreignKey: 'user_id' });
Payment.belongsTo(User, { foreignKey: 'user_id' });

User.hasMany(Dashboard, { foreignKey: 'user_id' });
Dashboard.belongsTo(User, { foreignKey: 'user_id' });

const db = {
    sequelize,
    User,
    Payment,
    Dashboard,
};

module.exports = db;