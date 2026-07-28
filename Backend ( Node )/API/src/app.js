const express = require('express');



const app = express();

const notes=[];

app.post('/notes', (req, res) => {
    console.log(req.body)
});

app.get('/notes', (req,res)=>{
    notes.push(res)
})


module.exports = app 