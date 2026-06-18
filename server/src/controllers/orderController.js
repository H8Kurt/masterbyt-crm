const { Order, Client, User } = require("../models");
const generateActPDF = require("../services/pdf/generateAct");

class OrderController {

    async create(req, res) {
        try {
            const order = await Order.create({
                clientId: req.body.clientId,
                deviceType: req.body.deviceType,
                brand: req.body.brand,
                model: req.body.model,
                problem: req.body.problem,
                masterId: req.body.masterId || req.user.id
            });

            return res.status(201).json(order);

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                message: "Ошибка создания заявки"
            });
        }
    }

    async getAll(req, res) {
        try {
            const where = {};

            if (req.user.role === "master") {
                where.masterId = req.user.id;
            }

            const orders = await Order.findAll({
                where,
                include: [Client, User],
                order: [["id", "DESC"]]
            });

            return res.json(orders);

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                message: "Ошибка получения заявок"
            });
        }
    }

    async update(req, res) {
        try {
            const order = await Order.findByPk(req.params.id);

            if (!order) {
                return res.status(404).json({
                    message: "Заявка не найдена"
                });
            }

            await order.update(req.body);

            return res.json(order);

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                message: "Ошибка обновления заявки"
            });
        }
    }

    async getAct(req, res) {
        try {
            const order = await Order.findByPk(req.params.id, {
                include: [Client, User]
            });

            if (!order) {
                return res.status(404).json({ message: "Не найдено" });
            }

            // 🔥 ГЕНЕРАЦИЯ PDF (ВСЁ В СЕРВИСЕ)
            return generateActPDF(order, res);

        } catch (e) {
            console.error(e);
            return res.status(500).json({
                message: "Ошибка генерации PDF"
            });
        }
    }
}

module.exports = new OrderController();