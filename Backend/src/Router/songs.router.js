// const express=require('express')
// // const multer = require('multer')
// const Router=express.Router()

// const multer=require('multer')
// const Storage=multer({storage:multer.memoryStorage()})

// const uploadFile=require('../services/songs.services')
// const songsmodel=require('../models/songs.model')

// const cors=require('cors')
// Router.use(cors())
// Router.use(express.json())

// Router.post('/songs',Storage.single('audiofile'), async(req,res)=>{
//     // const file=req.body
//     // console.log(file)
//     // res.send('sons data')
//      console.log(req.body)
//     console.log(req.file)

//     const Filedata= await uploadFile(req.file)
//     console.log(Filedata)

//     let songs = songsmodel.create({
//         title:req.body.title,
//         artist:req.body.artist,
//         audiofile:Filedata.url,
//         mood:req.body.mood
//     })
//     res.status(201).json({
//         message:"songs create succcesfully", 
//         song :songs
//     })

// })


// Router.get("/songs", async (req,res)=>{
//     let data= await songsmodel.find()
//     res.json(data)
// })


// module.exports = Router



const express = require('express');
const multer = require('multer');
const Router = express.Router();

const Storage = multer({ storage: multer.memoryStorage() });

const uploadFile = require('../services/songs.services');
const songsmodel = require('../models/songs.model');
const cors = require('cors');

// Use CORS and JSON body parser middleware
Router.use(cors());
Router.use(express.json());

// // POST route for creating a song
// Router.post('/songs', Storage.single('audiofile'), async (req, res) => {
//     if (!req.body || !req.file) {
//         return res.status(400).json({
//             message: 'Missing required fields: title, artist, or audiofile.'
//         });
//     }

//     try {
//         console.log(req.body);
//         console.log(req.file);

//         // Handle file upload and retrieve URL
//         const Filedata = await uploadFile(req.file);
//         console.log(Filedata);

//         // Create song in the database
//         const song = await songsmodel.create({
//             title: req.body.title,
//             artist: req.body.artist,
//             audiofile: Filedata.url,  // Assuming Filedata.url contains the file URL
//             mood: req.body.mood
//         });

//         // Return success response
//         res.status(201).json({
//             message: 'Song created successfully',
//             song: song
//         });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({
//             message: 'Failed to create song.',
//             error: error.message
//         });
//     }
// });

Router.post("/addsongs",Storage.array("audioFile"),async (req,res)=>{

    async function createSongObj(obj){
        let file = await uploadFile(obj);
        let songObj = {title:obj.originalname.split(".")[0],
                    artist : 'Unknown',
                    audioFile : file.url,
                    mood : req.body.mood}
        return songObj;
    }

    console.log("Request body: ",req.body);
    console.log("Request file:",req.files);
    let songs = await Promise.all(req.files.map(async (el)=>{
        return await createSongObj(el)
    }));
    console.log(songs)
    await songsmodel.insertMany(songs);
    res.json({"message":"data created successfully","data":songs});
})

// GET route for retrieving all songs
Router.get("/songs", async (req, res) => {
    try {
        let data = await songsmodel.find();
        res.json(data);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Failed to retrieve songs.',
            error: error.message
        });
    }
});

module.exports = Router;
