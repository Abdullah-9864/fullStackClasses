const uploadFile=require("./services/storage.service")
const express=require('express');

const app=express();

const multer=require('multer');

// for media files 

const postModel=require("./models/post.model")

const upload=multer({storage: multer.memoryStorage()})

app.use(express.json());
//for raw data



app.post('/create-post',upload.single("image"), async(req,res)=>
{
    console.log(req.body);
    console.log(req.file);

    const result= await uploadFile(req.file.buffer)

})
module.exports=app;