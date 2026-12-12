// const catMe = require("cat-me");
// console.log(catMe());

const express = require("express");

const noteModel=requrie("./models/note.model");
const app = express();

app.use(express.json())

// app.get("/", (req, res) => {
//   res.send("Hello world");
// });

// app.get("/about", (req, res) => {
//   res.send("again the same shit");
// });


const note = [];

app.get("/notes", (req,res)=>
{
    res.status(200).json({
        message:"notes fetched successfully",
        notes:note
    })
})


app.post("/notes",(req,res)=>
{
    // console.log(req.body)
    note.push(req.body);
    // console.log(note);

    res.status(201).json({
        message:"note posted successfully"
    });
})


app.delete('/notes/:index', (req,res)=>
{
    const index=Number(req.params.index);
    // delete note[index]; 
    note.splice(index,1);



    res.status(200).json({
        message:"note deleted successfully"
    })
})


app.patch('/notes/:index', (req,res)=>
{
    const index=req.params.index;
    const value=req.body.message;
    note[index].message=message;
    res.status(200).json(
        {
            message:"note updated successfully"
        }
    )
})

// app.listen(3000, () => {
//   console.log("server is running on port 3000");
// });
module.exports=app