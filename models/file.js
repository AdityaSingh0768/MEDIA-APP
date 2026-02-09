// const { default: mongoose } = require('mongoose');
const nodemailer= require('nodemailer');
const mongoose=require('mongoose');
const fileschema=  new mongoose.Schema({
    name:{
        type:String,
        required:true
    }, 
    imageUrl:{
          type:String,
    },tags:{
       type:String
    },
    email:{
        type:String
    }
})
// always write middleware before calling mongoose.model mean exporting your model
// itis used on schema so we will use schema name not out modelname that  FILE

// post middleware 
 // first argument tell on which method we want to apply the miiddleware 
 // here save if used so wehenever save is used in the db it will be invoked 
fileschema.post("save",  async function (doc){ // this doc is the document saved in the  database
  try{
       console.log(doc);
       // tranported 
       // shift this config under config folder 
          console.log(process.env.MAIL_USER);
            console.log(process.env.MAIL_PASS ? "PASS LOADED" : "PASS MISSING");
       let transporter=nodemailer.createTransport({
        host:process.env.MAIL_HOST,// server through which we will send mail // smtp
        port: 587, 
       secure: false,
   
        auth:{
             user:process.env.MAIL_USER,
             pass:process.env.MAIL_PASS,
        }
       })

       // send mail
        let info = await transporter.sendMail({
            from: `" by Aditya" <${process.env.MAIL_USER}>`,
            to:doc.email,
            subject:"new file uploaded on cloudinary ",
            html:`<h2> THIS IS THE UPLOADED FILE </h2> <p>File uploaded </p>here:<a href="${doc.imageUrl}">
            ${doc.imageUrl}</a>:`})
            console.log(process.env.MAIL_USER);
            console.log(process.env.MAIL_PASS ? "PASS LOADED" : "PASS MISSING");
            console.log(info);
  }
  catch (error){
    console.error(error);
  }
})


// new way to export our Model 
const File=mongoose.model("File",fileschema)
module.exports=File;