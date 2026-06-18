const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Order = sequelize.define("Order", {

    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },

    deviceType: {
        type: DataTypes.STRING,
        allowNull: false
    },

    brand: DataTypes.STRING,
    model: DataTypes.STRING,

    problem: {
        type: DataTypes.TEXT,
        allowNull: false
    },

    status: {
        type: DataTypes.ENUM(
            "new",
            "accepted",
            "in_progress",
            "waiting_parts",
            "completed",
            "issued",
            "cancelled"
        ),
        defaultValue: "new"
    },

    price: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    }

});

module.exports = Order;