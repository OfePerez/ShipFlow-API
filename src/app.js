import express from "express";
import errorHandler from "./middlewares/errorHandler.js";
import AppError from "./errors/App.Error.js";

const app = express();

app.use(express.json());

app.get("/", (req,res)=>{
    res.json({
        message: "ShipFlow API funcionando"
    });
});


app.use((req, res, next) => {
    next(new AppError("ROUTE_NOT_FOUND"));
});


//Middleware de errores
app.use(errorHandler);


export default app;