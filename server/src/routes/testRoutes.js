const Router = require("express");
const router = new Router();

const { User } = require("../models");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/users", authMiddleware, async (req, res) => {

    const users = await User.findAll({
        attributes: ["id", "fullname", "role"]
    });

    res.json(users);
});

module.exports = router;