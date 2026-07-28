const express = require("express");

const app = express(); // server ko instance start karne ke liye 

app.get("/", (req, res)=>{
    res.send("Hello World")
});

app.get("/about", (req, res)=>{
    res.send("About");
});



app.listen(3000)  // server ka path



