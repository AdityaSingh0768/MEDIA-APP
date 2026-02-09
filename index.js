 // App create kr liya h 

const express= require("express");
const app =express();

// port find kr liya 
 require('dotenv').config();
const PORT =process.env.PORT ||3000

// middleware add kr liye 
app.use(express.json());
const fileUpload = require('express-fileupload');
// use for interacting with file // to upload file 
// we can also use multer
// pre defined syntax to use it 

app.use(fileUpload({
  // this flag is used to create temporary file path 
  // temp file path  is neccesry because we will use it in the  upload method 
  useTempFiles: true, // or any temp folder you want (make sure it exists and is writable)
  tempFileDir: '/tmp/',
  // unique_filename: false we can use last line if we dont want to change name of file 
}));


// db connection 
const db=require('./config/database')
db.connectwithDb();

// cloud se connect krna h 
const cloudinary=require('./config/cloudinary')
cloudinary.cloudinaryconnect();

// api route mount krna h 
const upload=require('./Routes/fileupload')
app.use("/api/v1/upload",upload)


// activate
 app.listen(PORT,()=>{
    console.log(" App is running at port no 4000")
 })