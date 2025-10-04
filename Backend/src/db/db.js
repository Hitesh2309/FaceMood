
const mongoose=require('mongoose')

function connecttodb(){
    mongoose.connect(process.env.MONGODB_URL)
    .then(()=>{
        console.log("mongodb is connectedd")
    })
    .catch (()=>{
        console.log("error not connected db")
    })
}

module.exports = connecttodb