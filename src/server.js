
import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`🚀 Servidor escuchando en puerto ${PORT}`);
    });
    } catch (error) {
    console.error("No se pudo iniciar ShipFlow:", error.message);
    process.exit(1);
    }
};

startServer();