const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { User } = require("../models");

class AuthController {

    async register(req, res) {
        try {

            const {
                fullname,
                phone,
                login,
                password,
                role
            } = req.body;

            const candidate = await User.findOne({
                where: { login }
            });

            if (candidate) {
                return res.status(400).json({
                    message: "Пользователь уже существует"
                });
            }

            const hashPassword = await bcrypt.hash(password, 10);

            const user = await User.create({
                fullname,
                phone,
                login,
                password: hashPassword,
                role
            });

            return res.status(201).json({
                message: "Пользователь создан"
            });

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                message: "Ошибка сервера"
            });
        }
    }

    async login(req, res) {
        try {

            const { login, password } = req.body;

            const user = await User.findOne({
                where: { login }
            });

            if (!user) {
                return res.status(400).json({
                    message: "Пользователь не найден"
                });
            }

            const validPassword = await bcrypt.compare(
                password,
                user.password
            );

            if (!validPassword) {
                return res.status(400).json({
                    message: "Неверный пароль"
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    login: user.login,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "24h"
                }
            );

            return res.json({
                token,
                user: {
                    id: user.id,
                    fullname: user.fullname,
                    login: user.login,
                    role: user.role
                }
            });

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                message: "Ошибка сервера"
            });
        }
    }
}

module.exports = new AuthController();