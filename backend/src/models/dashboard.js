const { Model, DataTypes } = require('sequelize');
const sequelize = require('../config/db');

class Dashboard extends Model {}

Dashboard.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id',
        },
    },
    gene_marker: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    nutrition_recommendation: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
}, {
    sequelize,
    modelName: 'Dashboard',
    tableName: 'dashboard',
    timestamps: true,
});

module.exports = Dashboard;