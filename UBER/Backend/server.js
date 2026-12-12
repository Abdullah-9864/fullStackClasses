// start server here

const app=require("./src/app");
app.listen(3000,()=>
{
    console.log("started");
})


const connectDB=require("./src/db/db");

connectDB();