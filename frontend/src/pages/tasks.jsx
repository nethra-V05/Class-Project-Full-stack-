import { useState, useEffect } from "react";
import API from "../component/api";

function Tasks() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [targetDate, setTargetDate] = useState("");
    const [projectId, setProjectId] = useState("");
    const [assignedTo, setAssignedTo] = useState("");

    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const [editId, setEditId] = useState(null);

    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`
    };

    const getProjects = async () => {
        try {
            const res = await API.get("/api/projects/get", { headers });
            setProjects(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    const getTasks = async () => {
        try {
            const res = await API.get("/api/tasks/get", { headers });
            setTasks(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getProjects();
        getTasks();
    }, []);

    const selectedProject = projects.find(
        (project) => project._id === projectId
    );

    const members = selectedProject?.teamId?.members || [];

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = {
            title,
            description,
            targetDate,
            projectId,
            assignedTo
        };

        try {
            if (editId) {
                await API.put(`/api/tasks/update/${editId}`,data,
                    { headers }
                );

                alert("Task updated successfully");
            } else {
                await API.post("/api/tasks/create", data,
                    { headers }
                );

                alert("Task created successfully");
            }

            setTitle("");
            setDescription("");
            setTargetDate("");
            setProjectId("");
            setAssignedTo("");
            setEditId(null);

            getTasks();

        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    const handleEdit = (task) => {
        setEditId(task._id);
        setTitle(task.title);
        setDescription(task.description);
        setTargetDate(task.targetDate?.slice(0, 10));
        setProjectId(task.projectId?._id || "");
        setAssignedTo(task.assignedTo?._id || "");
    };

    const handleDelete = async (id) => {
        try {
            await API.delete(`/api/tasks/delete/${id}`, { headers });

            alert("Task deleted successfully");
            getTasks();

        } catch (error) {
            alert(error.response?.data?.message || "Unable to delete task");
        }
    };

    return (
        <div className="p-6">

            <h2 className="text-2xl font-bold mb-4">
                Task Management
            </h2>

            <form onSubmit={handleSubmit} className="mb-6">

                <input type="text"placeholder="Task Title"onChange={(e) => setTitle(e.target.value)}required className="border p-2 rounded mb-3 w-full"/>

                <textarea placeholder="Task Description"onChange={(e) => setDescription(e.target.value)}required className="border p-2 rounded mb-3 w-full"/>

                <input type="date"onChange={(e) => setTargetDate(e.target.value)}required className="border p-2 rounded mb-3 w-full"/>

                <select onChange={(e) => {setProjectId(e.target.value);setAssignedTo("");}}required className="border p-2 rounded mb-3 w-full">

                    <option value="">Select Project</option>
                    {projects.map((project) => (
                        <option key={project._id} value={project._id}>
                            {project.projectName} - {project.teamId?.teamName}
                        </option>
                    ))}
                </select>

                <select value={assignedTo} onChange={(e) => setAssignedTo(e.target.value)}required disabled={!projectId || members.length === 0}className="border p-2 rounded mb-3 w-full">

                    <option value="">Select Team Member</option>
                    {members.map((member) => (
                        <option key={member._id} value={member._id}>
                            {member.name} - {member.email}
                        </option>
                    ))}
                </select>

                <button type="submit"className="bg-blue-500 text-white p-2 rounded">
                    {editId ? "Update Task" : "Add Task"}
                </button>

                {editId && (
                    <button type="button"onClick={() => {
                            setEditId(null);
                            setTitle("");
                            setDescription("");
                            setTargetDate("");
                            setProjectId("");
                            setAssignedTo("");
                        }}
                        className="bg-gray-500 text-white p-2 rounded ml-2">
                        Cancel
                    </button>
                )}

            </form>

            <h3 className="text-xl font-bold mb-3">
                All Tasks
            </h3>

            {tasks.map((task) => (
                <div
                    key={task._id}
                    className="border p-4 rounded mb-3">
                    <h3 className="font-bold">
                        {task.title}
                    </h3>

                    <p>{task.description}</p>

                    <p>
                        Target Date: {task.targetDate?.slice(0, 10)}
                    </p>

                    <p>
                        Project: {task.projectId?.projectName}
                    </p>

                    <p>
                        Team: {task.teamId?.teamName}
                    </p>

                    <p className="mb-3">
                        Assigned To: {task.assignedTo?.name || "Not assigned"}
                    </p>

                    <button onClick={() => handleEdit(task)}className="bg-yellow-500 text-white p-2 rounded mr-2">
                        Edit
                    </button>

                    <button onClick={() => handleDelete(task._id)}className="bg-red-500 text-white p-2 rounded">
                        Delete
                    </button>
                </div>
            ))}

        </div>
    );
}

export default Tasks;
