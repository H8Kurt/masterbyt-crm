const Router = require("express");
const router = new Router();

const authMiddleware = require("../middleware/authMiddleware");
const statsController = require("../controllers/statsController");

router.get("/", authMiddleware, statsController.getStats);

module.exports = router;