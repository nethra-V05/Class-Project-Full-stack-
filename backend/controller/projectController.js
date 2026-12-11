const Project = require("../models/project");
const Team = require("../models/team");

const createProject = async (req, res) => {
    try {
        const {projectName,description,startDate,endDate,teamId} = req.body;
        const team = await Team.findOne({
            _id: teamId,
            createdBy: req.user.id
        });

        if (!team) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                message: "End date cannot be before start date"
            });
        }

        const project = new Project({projectName,description,startDate,endDate,teamId,
            userId: req.user.id
        });

        await project.save();

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            userId: req.user.id
        }).populate({
            path: "teamId",
            select: "teamName members",
            populate: {
                path: "members",
                select: "name email"
            }
        });

        res.status(200).json({
            success: true,
            data: projects
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateProject = async (req, res) => {
    try {
        const {projectName,description,startDate,endDate,teamId} = req.body;
        const team = await Team.findOne({
            _id: teamId,
            createdBy: req.user.id
        });

        if (!team) {
            return res.status(404).json({
                message: "Team not found"
            });
        }

        if (new Date(endDate) < new Date(startDate)) {
            return res.status(400).json({
                message: "End date cannot be before start date"
            });
        }

        const project = await Project.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            {
                projectName,
                description,
                startDate,
                endDate,
                teamId
            },
            {
                new: true,
                runValidators: true
            }
        ).populate("teamId", "teamName members");

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            data: project
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {createProject,getProjects,updateProject,deleteProject};
