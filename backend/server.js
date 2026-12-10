const express=require("express")
const cors=require("cors")

const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const taskRoutes = require("./routes/taskroutes")
const teamRoutes = require("./routes/teamRoutes")
const projectRoutes = require("./routes/projectRoutes")
const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware")
const limiter = require("./middleware/ratelimitmiddleware")
const app=express()
app.set("trust proxy",1)
const allowedorigin = [
     "http://localhost:5173",

]
const corsOptions={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigin.includes(origin)){
            callback(null,true);
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    method:["GET","POST","PUT","DELETE","PATCH"],
    allowedheader:["content-type","Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())
app.use(limiter)
app.use("/api/auth",limiter, authRoutes);
app.use("/api/users",limiter,userRoutes);
app.use("/api/tasks",taskRoutes);
app.use("/api/teams",teamRoutes);
app.use("/api/projects",projectRoutes);
app.use(errorhandlingmiddleware)

app.listen(5000,"0.0.0.0",()=>{
    console.log("Surever running on port 5000")
    console.log("Running..")

})