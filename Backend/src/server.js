const express=require('express')
const app=express()

const SongsRoute=require('./Router/songs.router')

app.use(express.json())

app.use('/',SongsRoute)

module.exports=app