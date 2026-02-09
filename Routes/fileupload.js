const express=require("express")

 const router=express.Router();
  const {imageupload,videoupload,imagereduceruplaod,localfileupload}=require('../controllers/fileupload')

// api routre
// Localfileupload me hum  postman me testing krte h form data me jakr 
 // wha pr key mein file likhna hota h tbhi hame req.files.file krke data milta h 
router.post("/localfileupload",localfileupload) 
router.post("/imageupload",imageupload) 
router.post("/videoupload",videoupload)
router.post("/imagereduceruplaod",imagereduceruplaod)  
module.exports=router; 
