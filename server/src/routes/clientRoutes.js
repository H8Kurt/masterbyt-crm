const Router = require("express");

const router = new Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const clientController = require("../controllers/clientController");

// создать клиента — только manager и admin
router.post(
    "/",
    authMiddleware,
    roleMiddleware(["admin", "manager"]),
    clientController.create
);

// смотреть клиентов — все авторизованные
router.get(
    "/",
    authMiddleware,
    clientController.getAll
);

// удалять — только admin
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    clientController.delete
);

module.exports = router;