import express from "express";
import "dotenv/config"
const app = express();

app.use(express.json());

app.listen(process.env.PORT || 3000,()=>{
    console.log("Server is live")
})

app.use("/",(req,res)=>{
    res.json("Hello API");
})