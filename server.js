const express = require("express");
const ppointmentRoutes =require("router");


// kurulum
const app=express();
const PORT= 3000;

app.listen(PORT, ()=>{

    console.log(`Sunucu ${PORT} portuna gelen istekleri dinlemeye başladı`); 
})