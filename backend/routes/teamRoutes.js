const express = require("express");
const router = express.Router();

const {createTeam,getTeams,updateTeam,deleteTeam} = require("../controller/teamController");

const authmiddleware = require("../middleware/authmiddleware");

router.post("/create", authmiddleware, createTeam);

router.get("/get", authmiddleware, getTeams);

router.put("/update/:id", authmiddleware, updateTeam);

router.delete("/delete/:id", authmiddleware, deleteTeam);

module.exports = router;
