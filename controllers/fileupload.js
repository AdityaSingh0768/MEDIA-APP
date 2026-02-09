const { cloudinaryconnect } = require('../config/cloudinary');
const File=require('../models/file')
 const cloudinary=require('cloudinary').v2;
  // localfileuplaod-> handler

  exports.localfileupload = async (req,res)=>{
     try{
       //fetch file this is fixed heirarchy for fetchinf files 
       // req.files.file 

        const file=req.files.file;
        // console.log(file); 
        // now we will create a path where we want to save file in our server 


      //  __dirname it shows current directory name 
      // we are creating new path which contain current  folder and then inside there will be a file in which our data will be stored
      // the inside files is created manually  
      // last part contain date.now()  help in making file name 
      // the part after date.now will be use give extension to the file like jpg,mp3 etc
     //  console.log(`${file.name.split('.')[1]}`)
         let path = __dirname+ "/files/" +  Date.now() +`.${file.name.split('.')[1]}`

         // we move mv function to move file in which we will givw path where we want to upload file  on the server 
         file.mv(path,(err)=>{
           console.log(err);
         })
         res.json( {
            success:true,
            message:'LOCAL file uplaoded successfully'
         })

     } catch(error){
        console.log(error.message)

     }
  }

  function  isfiletypesupported(type,supportedtype){
        return supportedtype.includes(type);
  }

  // image upload hanlder
  exports.imageupload= async (req,res)=>{
 try{

    // data fetch
     const{name ,tags,email}=req.body;
      const file=req.files.imageFile;// imagefile is the key of the file 
     // console.log(file);
      // validation
      const supportedtype=['jpg','jpeg','png']
      const filetype=file.name.split(".")[1].toLowerCase();
     // console.log(filetype);
      const ans= isfiletypesupported(filetype,supportedtype)
    //  console.log(ans);

      if(!ans){
        return  res.status(400).json({
             success:false,
             message:'file not supported'
        })
      }
      //  file format supported 
      // upload to cloudinary   function call kra jisme file and folder pass kr rha 
      // ye function file c upload  kr rhah 
         const response= await uploadtocloudinary(file,'TESTING');
        //   console.log(response);

      // after uploading we will create entry in database which will contain a secure url
      // db mein entry 
      const filedata = await File.create({
        name,tags,email,imageUrl:response.secure_url
      })
      res.json({
        success:true,
        message:"Image uploaded successfullyy",
        imageUrl:response.secure_url
      })

    


 }catch (error){
     console.error(error)
     return res.status(400).json({
        success:false,
        message:"SOmething went wrong "
         

     })
 }
  } 

// video upload handler
 exports.videoupload= async (req,res)=>{
 try{

    // data fetch
     const{name ,tags,email}=req.body;
      const file=req.files.videoFile;// imagefile is the key of the file 
      console.log(file);
      // validation
      const supportedtype=['mp4','mov']
      const filetype=file.name.split(".")[1].toLowerCase();
      console.log(filetype);


      // setting the upper limit of the video
      const MAX_SIZE = 50 * 1024 * 1024; // 50MB

      if (file.size > MAX_SIZE) {
        return res.status(400).json({
       success: false,
         message: "File size exceeds 50MB limit"
  });
} 

              
       const ans= isfiletypesupported(filetype,supportedtype)
      console.log(ans);
      if(!ans){
        return  res.status(400).json({
             success:false,
             message:'file not supported'

        })
      }

      //  file format supported  and 
         const response= await uploadtocloudinary(file,'TESTING');
           console.log(response);

      
      // db mein entry  create kr di file ki 
      const filedata = await File.create({
        name,tags,email, imageUrl:response.secure_url
      })
      res.json({
        success:true,
        message:"Video uploaded successfullyy",
        imageUrl:response.secure_url
       
      })

 }catch (error){
     console.error(error)
     return res.status(400).json({
        success:false,
        message:"Something went wrong "
     })
 }
  } 
  // reduce image hanlder
  exports.imagereduceruplaod= async(req,res)=>{
 try{

    // data fetch
     const{name ,tags,email}=req.body;
      const file=req.files.imageFile;// imagefile is the key of the file 
      console.log(file);
      // validation
      const supportedtype=['jpeg','png','jpg']
      const filetype=file.name.split(".")[1].toLowerCase();
      console.log(filetype);


      // setting the upper limit of the video
         // setting the upper limit of the video
      const MAX_SIZE = 50 * 1024 * 1024; // 50MB

      if (file.size > MAX_SIZE) {
        return res.status(400).json({
       success: false,
         message: "File size exceeds 50MB limit"
  });
} 



      const ans= isfiletypesupported(filetype,supportedtype)
      console.log(ans);
      if(!ans){
        return  res.status(400).json({
             success:false,
             message:'file not supported'

        })
      }

      //  file format supported  and desired size(compressing)
      // by chaging qaulity or dimension
        // function me chnage  kr diya  h  
         const response= await uploadtocloudinary(file,'CODEHELP',50);
           console.log(response);
      // db mein entry 
      const filedata = await File.create({
        name,tags,email, imageUrl:response.secure_url
      })
      res.json({
        success:true,
        message:"Image uploaded successfullyy",
        imageUrl:response.secure_url
       
      })

 }catch (error){
     console.error(error)
     console.error('Full error:', JSON.stringify(error, Object.getOwnPropertyNames(error), 2));
     return res.status(400).json({
        success:false,
        message:"Something went wrong "
     })
 }
  } 

 async function uploadtocloudinary(file,folder,quality ,resource_type = "auto"){ // resource type auto is must
        const options={
            folder,
            resource_type,
        }
        if(quality){
          options.quality=quality;
        }
//         if(quality!=null){
//         options.transformation=[
//       {
//         quality: 'auto:low',
//         fetch_format: 'auto'
//       }
//     ]
// }
 
     // console.log(file.tempFilePath);
        // uploader.upload use krte h temporary file path dete and options dete h jisme folder , resource type ki info rehtih 
        // return isliye kiya h kykui upload hone pr hame ek secure url milegi jiski response se nikal lenge and db me entry creat ekrenge 
         return await cloudinary.uploader.upload(file.tempFilePath,options);
        // fs.unlinkSync(file.tempFilePath); // clean temp file use to clean temp file 
    }
//        async function uploadtocloudinaryreduced(file,folder,resource_type = "auto"){ // resource type auto is must
//         const options={
//             folder,
//             resource_type,
//         }
       
//         options.transformation=[
//       {
//         quality: 'auto:low',
//         fetch_format: 'auto'
//       }
//     ]
 
//         console.log(file.tempFilePath);
//          return await cloudinary.uploader.upload(file.tempFilePath,options);
//     }
  