import express from "express";
import { Router } from "express";

// const a=express();
const router=express.Router();

router.use((req,res,next)=>{
    console.log("admin login at",Date.now());
    next();
})

router.get("/",(req,res)=>{
    console.log("hi admin"),
    res.send("hi admin")  
})

export default router