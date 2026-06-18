const { Client } = require("../models");

class ClientController {

   async create(req, res) {
    try {

        console.log("BODY:", req.body);

        const client = await Client.create(req.body);

        return res.status(201).json(client);

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Ошибка создания клиента"
        });

    }
}

    async getAll(req, res) {

        const clients = await Client.findAll({
            order: [["id", "DESC"]]
        });

        return res.json(clients);

    }

    async getOne(req, res) {

        const client = await Client.findByPk(
            req.params.id
        );

        return res.json(client);

    }

    async delete(req, res) {

        const client = await Client.findByPk(
            req.params.id
        );

        if (!client) {

            return res.status(404).json({
                message: "Клиент не найден"
            });

        }

        await client.destroy();

        return res.json({
            message: "Удалено"
        });

    }
}

module.exports = new ClientController();