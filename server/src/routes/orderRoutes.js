const Router = require("express");
const router = new Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const generateActPDF = require("../services/pdf/generateAct");
const orderController = require("../controllers/orderController");

// создать заявку
router.post(
    "/",
    authMiddleware,
    roleMiddleware(["admin", "manager"]),
    orderController.create
);

// получить заявки
router.get(
    "/",
    authMiddleware,
    orderController.getAll
);

// изменить статус
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "master"]),
    orderController.update
);
router.get("/:id/act", orderController.getAct);
module.exports = router;