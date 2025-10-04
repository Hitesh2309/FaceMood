const mongoose = require('mongoose')

const songsSchema = new mongoose.Schema({
    title: String,
    artist: String,
    audiofile: String,
    mood:String
})

const songsmodel = mongoose.model('songs', songsSchema)
module.exports = songsmodel