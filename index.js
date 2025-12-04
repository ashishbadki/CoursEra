const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 3000;
const {userRouter} = require("./routes/user")
const {courseRouter} = require("./routes/course");
const { adminRouter } = require("./routes/admin");
require("dotenv").config();
app.use(express.json()); 
app.use("/api/v1/user", userRouter);
app.use("/api/v1/admin", adminRouter)
app.use("/api/v1/course", courseRouter);

async function main(){
    await mongoose.connect(process.env.MONGO_URI);
    
    app.listen(port, ()=>{
    console.log("Server Running on port : " + port);
    })
}

main();