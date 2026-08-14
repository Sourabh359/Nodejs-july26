import express from "express";
import { Router } from "express";

// const express=express();
const router1=express.Router();


router1.use((req,res,next)=>{
    console.log("user login at",Date.now());
next();
})

router1.get("/",(req,res)=>{
    console.log("hello user");
    res.send("Hello User");
})

export default router1;