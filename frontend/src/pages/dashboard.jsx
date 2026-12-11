import { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import API from "../component/api";

function Dashboard() {

    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [teams, setTeams] = useState([]);

    const token = localStorage.getItem("token");

    const headers = {
        Authorization: `Bearer ${token}`
    };

    const getDetails = async () => {
        try {
            const p = await API.get("/api/projects/get", { headers });
            const t = await API.get("/api/tasks/get", { headers });
            const tm = await API.get("/api/teams/get", { headers });

            setProjects(p.data.data);
            setTasks(t.data.data);
            setTeams(tm.data.data);

        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getDetails();
    }, []);

    const pendingTasks = tasks.filter(
        task => task.status !== "Completed"
    ).length;

    return (
        <div className="flex min-h-screen bg-gray-100">

            <div className="w-64 bg-gray-900 text-white p-5">

                <h1 className="text-2xl font-bold mb-10">
                    Dashboard
                </h1>

                <nav className="flex flex-col gap-4">

                    <NavLink to="/dashboard" end className={({ isActive }) =>`p-3 rounded ${isActive ? "bg-blue-600" : "hover:bg-gray-700"}`}>
                        Home
                    </NavLink>

                    <NavLink to="/projects"className={({ isActive }) =>`p-3 rounded ${isActive ? "bg-blue-600" : "hover:bg-gray-700"}` }>
                        Projects
                    </NavLink>

                    <NavLink to="/tasks"className={({ isActive }) =>`p-3 rounded ${isActive ? "bg-blue-600" : "hover:bg-gray-700"}`}>
                        Tasks
                    </NavLink>

                    <NavLink to="/teams"className={({ isActive }) =>`p-3 rounded ${isActive ? "bg-blue-600" : "hover:bg-gray-700"}`}>
                        Teams
                    </NavLink>

                </nav>
            </div>

            <div className="flex-1 p-8">

                <Outlet />

                <div className="mb-8">
                    <h2 className="text-3xl font-bold mb-2">
                        Welcome Back!
                    </h2>

                    <p className="text-gray-500 mb-6">
                        Here's your project management overview.
                    </p>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

                        <div className="bg-blue-100 p-6 rounded-xl shadow">
                            <h3 className="text-gray-600">Total Projects</h3>
                            <p className="text-3xl font-bold text-blue-700">
                                {projects.length}
                            </p>
                        </div>

                        <div className="bg-green-100 p-6 rounded-xl shadow">
                            <h3 className="text-gray-600">Total Tasks</h3>
                            <p className="text-3xl font-bold text-green-700">
                                {tasks.length}
                            </p>
                        </div>

                        <div className="bg-purple-100 p-6 rounded-xl shadow">
                            <h3 className="text-gray-600">Total Teams</h3>
                            <p className="text-3xl font-bold text-purple-700">
                                {teams.length}
                            </p>
                        </div>

                        <div className="bg-orange-100 p-6 rounded-xl shadow">
                            <h3 className="text-gray-600">Pending Tasks</h3>
                            <p className="text-3xl font-bold text-orange-700">
                                {pendingTasks}
                            </p>
                        </div>

                    </div>
                </div>

            </div>

        </div>
    );
}

export default Dashboard;
