const Task = require("../models/task");
const Project = require("../models/project");

const createTask = async (req, res) => {
    try {
        const {title,description,targetDate,projectId,assignedTo} = req.body;

        const project = await Project.findOne({
            _id: projectId,
            userId: req.user.id
        }).populate("teamId", "teamName members");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const isMember = project.teamId.members.some(
            (memberId) => memberId.toString() === assignedTo
        );

        if (!isMember) {
            return res.status(400).json({
                success: false,
                message: "Selected member does not belong to this team"
            });
        }

        const task = new Task({title,description,targetDate,projectId,
            teamId: project.teamId._id,assignedTo,
            userId: req.user.id});

        await task.save();

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            userId: req.user.id
        })
            .populate("projectId", "projectName")
            .populate("teamId", "teamName")
            .populate("assignedTo", "name email");

        res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const updateTask = async (req, res) => {
    try {
        const {title,description,targetDate,projectId,assignedTo} = req.body;

        const project = await Project.findOne({
            _id: projectId,
            userId: req.user.id
        }).populate("teamId", "teamName members");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        const isMember = project.teamId.members.some(
            (memberId) => memberId.toString() === assignedTo
        );

        if (!isMember) {
            return res.status(400).json({
                success: false,
                message: "Selected member does not belong to this team"
            });
        }

        const task = await Task.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            {
                title,
                description,
                targetDate,
                projectId,
                teamId: project.teamId._id,
                assignedTo
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


module.exports = {createTask,getTasks,updateTask,deleteTask};
