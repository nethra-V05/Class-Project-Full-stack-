import { useState, useEffect } from "react";
import API from "../component/api";

function Projects() {

    const [projectName, setProjectName] = useState("");
    const [description, setDescription] = useState("");
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [teamId, setTeamId] = useState("");

    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]);
    const [editId, setEditId] = useState(null);

    const token = localStorage.getItem("token");

    const getTeams = async () => {
        try {
            const res = await API.get("/api/teams/get", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTeams(res.data.data);

        } catch (error) {
            console.log(error);
        }
    };

    const getProjects = async () => {
        try {
            const res = await API.get("/api/projects/get", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setProjects(res.data.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getTeams();
        getProjects();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const data = {projectName,description,startDate,endDate,teamId};

            if (editId) {

                await API.put(`/api/projects/update/${editId}`, data,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                alert("Project updated successfully");

            } else {

                await API.post("/api/projects/create", data,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                alert("Project created successfully");
            }

            setProjectName("");
            setDescription("");
            setStartDate("");
            setEndDate("");
            setTeamId("");
            setEditId(null);

            getProjects();

        } catch (error) {
            alert(error.response?.data?.message || "Operation failed");
        }
    };

    const handleEdit = (project) => {

        setEditId(project._id);
        setProjectName(project.projectName);
        setDescription(project.description);
        setStartDate(project.startDate);
        setEndDate(project.endDate);
        setTeamId(project.teamId?._id || "");

    };

    const handleDelete = async (id) => {

        if (!window.confirm("Do you want to delete this project?")) {
            return;
        }

        try {

            await API.delete(`/api/projects/delete/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Project deleted successfully");

            getProjects();

        } catch (error) {
            alert(error.response?.data?.message || "Delete failed");
        }
    };

    const handleCancel = () => {
        setEditId(null);
        setProjectName("");
        setDescription("");
        setStartDate("");
        setEndDate("");
        setTeamId("");
    };

    return (

        <div className="min-h-screen bg-gray-100 p-6">

            <h1 className="text-3xl font-bold text-center mb-6">
                PROJECT DETAILS
            </h1>
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-full max-w-md mx-auto flex flex-col" >

                <h2 className="font-bold text-center mb-4"> {editId ? "UPDATE PROJECT" : "CREATE PROJECT"} </h2>

                <input type="text" placeholder="Enter project name"onChange={(e) => setProjectName(e.target.value)} required className="border p-2 rounded mb-3"/>

                <textarea placeholder="Enter project description" onChange={(e) => setDescription(e.target.value)}required className="border p-2 rounded mb-3"/>

                <label>Start Date</label>

                <input type="date"onChange={(e) => setStartDate(e.target.value)} required className="border p-2 rounded mb-3"/>

                <label>End Date</label>

                <input type="date"min={startDate || undefined} onChange={(e) => setEndDate(e.target.value)} required className="border p-2 rounded mb-3" />

                <label>Select Team</label>

                <select onChange={(e) => setTeamId(e.target.value)}required className="border p-2 rounded mb-3">
                    <option value="">Select a team</option> 
                    {teams.map((team) => (
                        <option key={team._id} value={team._id}>
                            {team.teamName}
                        </option>
                    ))}

                </select>

                <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-green-600">
                    {editId ? "Update Project" : "Create Project"}
                </button>

                {editId && (<button type="button"onClick={handleCancel}className="bg-gray-500 text-white p-2 rounded mt-2">
                        Cancel
                    </button>
                )}

            </form>

            <div className="mt-8 max-w-3xl mx-auto">

                <h2 className="text-xl font-bold mb-4">
                    My Projects
                </h2>

                {projects.map((project) => (

                    <div key={project._id} className="bg-white p-5 rounded-lg shadow mb-4" >

                        <h3 className="font-bold text-lg">{project.projectName}</h3>

                        <p>{project.description}</p>

                        <p> Start Date: {project.startDate?.slice(0, 10)} </p>

                        <p> End Date: {project.endDate?.slice(0, 10)}</p>

                        <p>Team Name: {project.teamId?.teamName || "Team unavailable"} </p>

                        <h4 className="font-semibold mt-2">
                            Team Members:
                        </h4>

                        {project.teamId?.members?.map((member) => (
                            <p key={member}> {member.name || member} </p>
                        ))}

                        <button onClick={() => handleEdit(project)} className="bg-yellow-500 text-white px-4 py-2 rounded mr-2 mt-3">
                            Edit
                        </button>

                        <button onClick={() => handleDelete(project._id)} className="bg-red-500 text-white px-4 py-2 rounded mt-3" >
                            Delete
                        </button>

                    </div>

                ))}

                {projects.length === 0 && (
                    <p className="text-center text-gray-500">
                        No projects found.
                    </p>
                )}

            </div>

        </div>
    );
}

export default Projects;
