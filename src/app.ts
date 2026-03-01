import express from "express"
import dotenv from "dotenv"
const app=express()
dotenv.config()

app.use(express.json());

app.get("/health",(req,res)=>{
    res.json({
        "status":"OK"
    })
})
export default app;