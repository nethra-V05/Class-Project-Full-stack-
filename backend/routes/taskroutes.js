
const express = require("express");
const router = express.Router();

const {createTask,getTasks,updateTask,deleteTask} = require("../controller/taskController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/create", authmiddleware, createTask);

router.get("/get", authmiddleware, getTasks);

router.put("/update/:id", authmiddleware, updateTask);

router.delete("/delete/:id", authmiddleware, deleteTask);

module.exports = router;

