const express=require('express');
const students = require('./userlist');
const userRouter=express.Router();




userRouter.get("/message", (req, res)=>res.send("hello i am a new user"));
userRouter.get("/aa", (req, res)=>res.send("helloaa"));
userRouter.get("/students", (req, res)=>res.send({users:students}))





userRouter.get("/store",(req, res)=>{
    let date=new Date();
    let hour=date.getHours();
    if (hour>8 && hour <17){
        res.render("open")
    }
    else{
        res.render("close")
    }
})




module.exports=userRouter;