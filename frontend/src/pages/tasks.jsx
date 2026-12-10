
import { useState, useEffect } from "react";
import API from "../component/api";

function Tasks() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [targetDate, setTargetDate] = useState("");

    const [tasks, setTasks] = useState([]);
    const [editId, setEditId] = useState(null);

    const getTasks = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await API.get("/api/tasks/get", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTasks(res.data.data);

        } catch (error) {
            console.log("Get Tasks Error:", error.response?.data || error.message);
        }
    };

    useEffect(() => {
        getTasks();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const token = localStorage.getItem("token");

            const data = {
                title,
                description,
                targetDate
            };

            if (editId) {
                await API.put(`/api/tasks/update/${editId}`, data, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                alert("Task updated successfully");

            } else {
                await API.post("/api/tasks/create", data, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                alert("Task created successfully");
            }

            setEditId(null);
            setTitle("");
            setDescription("");
            setTargetDate("");

            await getTasks();

        } catch (error) {
            console.log("Submit Error:", error.response?.data || error.message);
            alert(error.response?.data?.message || "Operation failed");
        }
    };

    const handleEdit = (task) => {
        setEditId(task._id);
        setTitle(task.title);
        setDescription(task.description);
        setTargetDate(task.targetDate?.slice(0, 10) || "");
    };

    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem("token");

            await API.delete(`/api/tasks/delete/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Task deleted successfully");

            await getTasks();

        } catch (error) {
            console.log("Delete Error:", error.response?.data || error.message);
            alert(error.response?.data?.message || "Delete failed");
        }
    };

    const handleCancel = () => {
        setEditId(null);
        setTitle("");
        setDescription("");
        setTargetDate("");
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold text-center mb-6">
                TASK MANAGEMENT
            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-lg shadow-md w-full max-w-md mx-auto flex flex-col"
            >

                <h2 className="font-bold text-center mb-4">
                    {editId ? "UPDATE TASK" : "CREATE TASK"}
                </h2>

                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="border border-gray-300 p-2 rounded mb-3"
                />

                <textarea
                    placeholder="Enter description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                    className="border border-gray-300 p-2 rounded mb-3"
                />

                <input
                    type="date"
                    value={targetDate}
                    onChange={(e) => setTargetDate(e.target.value)}
                    required
                    className="border border-gray-300 p-2 rounded mb-3"
                />

                <button
                    type="submit"
                    className="bg-blue-500 text-white p-2 rounded hover:bg-green-600"
                >
                    {editId ? "Update Task" : "Create Task"}
                </button>

                {editId && (
                    <button
                        type="button"
                        onClick={handleCancel}
                        className="bg-gray-400 text-white p-2 rounded mt-2"
                    >
                        Cancel
                    </button>
                )}

            </form>

            <div className="mt-8 max-w-3xl mx-auto">

                <h2 className="text-xl font-bold mb-4">
                    My Tasks
                </h2>

                {tasks.map((task) => (
                    <div
                        key={task._id}
                        className="bg-white p-5 rounded-lg shadow mb-4"
                    >

                        <h3 className="font-bold text-lg">
                            {task.title}
                        </h3>

                        <p>{task.description}</p>

                        <p>
                            Target Date: {task.targetDate?.slice(0, 10)}
                        </p>

                        <p>Task ID: {task._id}</p>

                        <p>
                            User ID: {task.userId?._id || task.userId}
                        </p>

                        <button
                            onClick={() => handleEdit(task)}
                            className="bg-yellow-500 text-white px-4 py-2 rounded mr-2 mt-3"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => handleDelete(task._id)}
                            className="bg-red-500 text-white px-4 py-2 rounded mt-3"
                        >
                            Delete
                        </button>

                    </div>
                ))}

                {tasks.length === 0 && (
                    <p className="text-center text-gray-500">
                        No tasks found.
                    </p>
                )}

            </div>

        </div>
    );
}

export default Tasks;
