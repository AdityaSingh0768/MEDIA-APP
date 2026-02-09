const mongoose=require("mongoose")

require('dotenv').config();
exports.connectwithDb=()=>{

     mongoose.connect(process.env.MONGODB_URL,{
       
     }).then(console.log("db connected successfully")).catch((err)=>{
        console.log(err)
        console.log("db is facing issue ")
        process.exit(1) //process is terminating due to an unhandled error or an explicit failure.

})
}