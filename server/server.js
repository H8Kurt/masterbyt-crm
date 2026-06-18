require("dotenv").config();

const app = require("./src/app");
const sequelize = require("./src/config/database");

require("./src/models");

const PORT = process.env.PORT || 5000;

async function start() {
    try {
        await sequelize.authenticate();
        console.log("✅ Database connected");

        await sequelize.sync();
        console.log("✅ Models synchronized");

        app.listen(PORT, () => {
            console.log(`🚀 Server started on port ${PORT}`);
        });

    } catch (error) {
        console.error("❌ Server startup error:");
        console.error(error);
    }
}

start();