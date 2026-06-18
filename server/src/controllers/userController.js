const bcrypt = require("bcrypt");
const { User } = require("../models");

class UserController {
    async update(req, res) {

    try {

        const user = await User.findByPk(
            req.params.id
        );

        if (!user) {
            return res.status(404).json({
                message: "Пользователь не найден"
            });
        }

        await user.update(req.body);

        return res.json(user);

    } catch (e) {

        console.error(e);

        return res.status(500).json({
            message: "Ошибка обновления"
        });

    }
}

    async getAll(req, res) {

        try {

            const users = await User.findAll({
                attributes: {
                    exclude: ["password"]
                },
                order: [["id", "DESC"]]
            });

            return res.json(users);

        } catch (e) {

            console.error(e);

            return res.status(500).json({
                message: "Ошибка получения сотрудников"
            });

        }

    }

    async create(req, res) {

        try {

            const {
                fullname,
                login,
                password,
                role
            } = req.body;

            const candidate = await User.findOne({
                where: { login }
            });

            if (candidate) {
                return res.status(400).json({
                    message: "Логин уже существует"
                });
            }

            const hashPassword =
                await bcrypt.hash(password, 5);

            const user = await User.create({
                fullname,
                login,
                password: hashPassword,
                role
            });

            return res.status(201).json(user);

        } catch (e) {

            console.error(e);

            return res.status(500).json({
                message: "Ошибка создания сотрудника"
            });

        }

    }

    async delete(req, res) {

        try {

            const user = await User.findByPk(
                req.params.id
            );

            if (!user) {

                return res.status(404).json({
                    message: "Пользователь не найден"
                });

            }

            await user.destroy();

            return res.json({
                message: "Удалено"
            });

        } catch (e) {

            console.error(e);

            return res.status(500).json({
                message: "Ошибка удаления"
            });

        }

    }
}

module.exports = new UserController();