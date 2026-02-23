const express=require('express');
const commandeRouter=express.Router();



commandeRouter.get("/message", (req, res)=>res.send("hello i am a new commande"));













module.exports=commandeRouter;