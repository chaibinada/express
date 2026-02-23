const express = require ("express");
const app=express();
app.set("view engine","ejs");
// app.get('/fatma',(req, res)=>res.send("hello nada"));





app.use("/user", require("./routes/user"));
app.use("/commandes",require("./routes/commandes"));


//server lunching
app.listen(5000, (err)=>err?console.log(err):console.log("server is running"));