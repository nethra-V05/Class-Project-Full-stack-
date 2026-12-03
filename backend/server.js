const express=require("express")
const cors=require("cors")

const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const authRoutes = require("./routes/authRoutes")
const userRoutes = require("./routes/userRoutes")
const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware")
const app=express()
app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use(errorhandlingmiddleware)
app.listen(5000,()=>{
    console.log("Surever running on port 5000")
    console.log("Running..")

})