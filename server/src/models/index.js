const User = require("./User");
const Client = require("./Client");
const Order = require("./Order");

Client.hasMany(Order, {
    foreignKey: "clientId"
});

Order.belongsTo(Client, {
    foreignKey: "clientId"
});

User.hasMany(Order, {
    foreignKey: "masterId"
});

Order.belongsTo(User, {
    foreignKey: "masterId"
});

module.exports = {
    User,
    Client,
    Order
};