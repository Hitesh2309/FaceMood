require("dotenv").config()
const connecttodb = require("./src/db/db")
const express=require('express')
const app =require('./src/server')
app.use(express.json())

connecttodb();

app.listen(3000,()=>{
    console.log("ports is connecting in 3000")
})