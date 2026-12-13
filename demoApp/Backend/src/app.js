const uploadFile=require("./services/storage.service")

const postModel=require("./models/post.model")
const express=require('express');
const app=express();

const multer=require('multer');

// for media files 

// const postModel=require("./models/post.model")

const upload=multer({storage: multer.memoryStorage()})

app.use(express.json());
//for raw data



app.post('/create-post',upload.single("image"), async(req,res)=>
{
    console.log(req.body);
    console.log(req.file);

    const result= await uploadFile(req.file.buffer)
    const post=await postModel.create({
        image:result.url,
        caption:req.body.caption
    })

    return res.status(201).json({
        message:"post created successfully",
        post
    })
})

app.get('/posts',async(req,res)=>
{
    const post = await postModel.find()
    return res.status(200).json({
        message:"posts fetched successfully",
        post
    })
})
module.exports=app;