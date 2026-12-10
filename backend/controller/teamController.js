const Team = require("../models/team");
const User = require("../models/user");
const bcrypt = require("bcrypt");

// CREATE TEAM
const createTeam = async (req, res) => {
    try {
        const { teamName, members } = req.body;

        const memberIds = [];

        for (let member of members) {

            const password = await bcrypt.hash(member.password, 10);

            const newUser = new User({
                name: member.name,
                email: member.email,
                password: password,
                age: member.age
            });

            await newUser.save();

            memberIds.push(newUser._id);
        }

        const team = new Team({
            teamName,
            members: memberIds,
            createdBy: req.user.id
        });

        await team.save();

        res.status(201).json({
            success: true,
            message: "Team created successfully",
            data: team
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET TEAMS
const getTeams = async (req, res) => {
    try {
        const teams = await Team.find({
            createdBy: req.user.id
        }).populate("members", "name email");

        res.status(200).json({
            success: true,
            data: teams
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE TEAM
const updateTeam = async (req, res) => {
    try {
        const team = await Team.findOneAndUpdate(
            { _id: req.params.id, createdBy: req.user.id },
            {
                teamName: req.body.teamName,
                members: req.body.members
            },
            { new: true, runValidators: true }
        );

        if (!team) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team updated successfully",
            data: team
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE TEAM
const deleteTeam = async (req, res) => {
    try {
        const team = await Team.findOneAndDelete({
            _id: req.params.id,
            createdBy: req.user.id
        });

        if (!team) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {createTeam,getTeams,updateTeam,deleteTeam};
