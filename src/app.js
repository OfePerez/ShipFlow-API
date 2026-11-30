import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req,res)=>{
    res.json({
        message: "ShipFlow API funcionando"
    });
});

app.listen(3000, ()=>{
    console.log("Servidor escuchando en puerto 3000");
});


export default app;