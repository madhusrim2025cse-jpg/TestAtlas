const express= require('express')
const mongoose = require('mongoose')
require('dotenv').config()

let app= express()
app.use(express.json())

let userSchema=mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is Required"],
        minLength:[3,"Name should contain Minimum 3 characters"]
    },
    age:{
       type:Number,
       required:[true,"Age is Required"],
       min:[16,"Age should be atleast 16"]
    },
    email:{
        type:String,
        unique:[true,"Email Already Registered"],
        required:[true,"Email is Required"],
    },
    password:{
        type:String,
        required:[true,"Password is Required"],
        minLength:[8,"Min 8 char Are Required"],
    },
  
},{timeStamps:true})

let userModel=mongoose.model("Users",userSchema);

app.post("/register",(req,res)=>{
    let body = req.body;
    userModel.create(body)
    .then(()=> console.log("User Regsitered"))
    .catch((err)=>console.log(err))

})

app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>console.log(data))
    .catch((err)=>console.log(err))
}
)

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Atlas Database Connected")
})
.catch((err)=>{
    console.log(err)
})



app.listen(process.env.port||3000,()=>{
    console.log("Server is running on port 3000")
})

