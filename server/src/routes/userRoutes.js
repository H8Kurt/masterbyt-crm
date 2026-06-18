const Router = require("express");

const router = new Router();

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const userController = require("../controllers/userController");

router.get(
    "/",
    authMiddleware,
    userController.getAll
);

router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    userController.create
);

router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    userController.delete
);

router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    userController.update
);

module.exports = router;