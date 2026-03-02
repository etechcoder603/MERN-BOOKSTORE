import express from "express";
import dotenv from "dotenv";
dotenv.config();
import bookRoutes from "./routes/bookRoutes.js";
import {connectDB} from "./config/db.js";

const app =express();

const port =process.env.port || 3001
// app.get('/',(req,res)=>{
    // res.status(200).json("Hello")
    // console.log('Hello')
// })

// app.listen(port,()=>{

//     console.log(`http://localhost:${port}`)
// })

app.use(express.json())
app.use("/books",bookRoutes)
connectDB().then(()=>{
    app.listen(port,()=>{
        console.log(`http://localhost:${port}/books`)
    })
})