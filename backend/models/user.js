const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        minlength:3,
        required:[true,"length should be minlength of 3"]
    },

    email:{
        type:String,
        unique:true,
        required:[true,"email should be unique"],
        trim:true,
        lowercase:true
    },
    password:{
        type:String,
        required:[true,"password should contain 8 characters"],
        min:8
    },
    age:{
        type:Number,
        required:[true,"age should be above 18"],
        min:18
    },
    role:{
        type:String,
        default:"user"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }
})
module.exports=mongoose.model("User",userSchema);