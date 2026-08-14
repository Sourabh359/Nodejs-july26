import express from "express";

const app=express();

app.use("/login",(req,res,next)=>{
    console.log("user login at", Date.now());
});

