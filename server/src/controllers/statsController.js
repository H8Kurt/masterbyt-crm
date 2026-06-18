const { Order, Client } = require("../models");

class StatsController {

    async getStats(req, res) {
        try {

            const totalOrders = await Order.count();

            const newOrders = await Order.count({
                where: { status: "new" }
            });

            const inProgress = await Order.count({
                where: { status: "in_progress" }
            });

            const completed = await Order.count({
                where: { status: "completed" }
            });

            const clients = await Client.count();

            return res.json({
                totalOrders,
                newOrders,
                inProgress,
                completed,
                clients
            });

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                message: "Ошибка получения статистики"
            });
        }
    }
}

module.exports = new StatsController();