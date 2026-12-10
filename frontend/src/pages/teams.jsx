
import { useState, useEffect } from "react";
import API from "../component/api";

function Teams() {

    const [teamName, setTeamName] = useState("");

    const [memberName, setMemberName] = useState("");
    const [memberEmail, setMemberEmail] = useState("");
    const [memberPassword, setMemberPassword] = useState("");
    const [memberAge, setMemberAge] = useState("");

    const [members, setMembers] = useState([]);
    const [teams, setTeams] = useState([]);
    const [editId, setEditId] = useState(null);

    const token = localStorage.getItem("token");

    // GET TEAMS
    const fetchTeams = async () => {
        try {
            const response = await API.get("/api/teams/get", {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setTeams(response.data.data);

        } catch (error) {
            console.log(error.response?.data?.message || error.message);
        }
    };

    useEffect(() => {
        fetchTeams();
    }, []);

    // ADD MEMBER
    const addMember = () => {

        if (!memberName || !memberEmail || !memberPassword || !memberAge) {
            alert("Please enter all member details");
            return;
        }

        if (Number(memberAge) < 18) {
            alert("Member age must be 18 or above");
            return;
        }

        if (memberPassword.length < 8) {
            alert("Password must contain at least 8 characters");
            return;
        }

        if (members.some(member =>
            member.email.toLowerCase() === memberEmail.trim().toLowerCase()
        )) {
            alert("This email is already added");
            return;
        }

        setMembers([
            ...members,
            {
                name: memberName,
                email: memberEmail.trim(),
                password: memberPassword,
                age: Number(memberAge)
            }
        ]);

        setMemberName("");
        setMemberEmail("");
        setMemberPassword("");
        setMemberAge("");
    };

    // REMOVE MEMBER
    const removeMember = (index) => {
        setMembers(members.filter((_, i) => i !== index));
    };

    // CREATE / UPDATE TEAM
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (members.length === 0) {
            alert("Please add at least one team member");
            return;
        }

        try {
            const data = {
                teamName,
                members
            };

            if (editId) {
                await API.put(`/api/teams/update/${editId}`, data, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                alert("Team updated successfully");

            } else {
                await API.post("/api/teams/create", data, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                alert("Team created successfully");
            }

            setTeamName("");
            setMembers([]);
            setEditId(null);

            fetchTeams();

        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    // EDIT TEAM
    const handleEdit = (team) => {

        setTeamName(team.teamName);
        setEditId(team._id);

        setMembers(
            team.members.map(member => ({
                _id: member._id,
                name: member.name,
                email: member.email,
                age: member.age
            }))
        );
    };

    // DELETE TEAM
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this team?")) {
            return;
        }

        try {
            await API.delete(`/api/teams/delete/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("Team deleted successfully");
            fetchTeams();

        } catch (error) {
            alert(error.response?.data?.message || "Unable to delete team");
        }
    };

    // CANCEL EDIT
    const cancelEdit = () => {
        setEditId(null);
        setTeamName("");
        setMembers([]);
    };

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold mb-5">
                Teams
            </h1>

            {/* TEAM FORM */}
            <form
                onSubmit={handleSubmit}
                className="bg-white shadow p-5 rounded-lg mb-8"
            >

                <h2 className="text-xl font-semibold mb-4">
                    {editId ? "Update Team" : "Create Team"}
                </h2>

                <input
                    type="text"
                    placeholder="Enter Team Name"
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="border p-2 rounded w-full mb-4"
                    required
                />

                <h3 className="font-semibold mb-3">
                    Add Team Members
                </h3>

                <input
                    type="text"
                    placeholder="Member Name"
                    value={memberName}
                    onChange={(e) => setMemberName(e.target.value)}
                    className="border p-2 rounded w-full mb-3"
                />

                <input
                    type="email"
                    placeholder="Member Email"
                    value={memberEmail}
                    onChange={(e) => setMemberEmail(e.target.value)}
                    className="border p-2 rounded w-full mb-3"
                />

                <input
                    type="password"
                    placeholder="Member Password"
                    value={memberPassword}
                    onChange={(e) => setMemberPassword(e.target.value)}
                    className="border p-2 rounded w-full mb-3"
                />

                <input
                    type="number"
                    placeholder="Member Age"
                    min="18"
                    value={memberAge}
                    onChange={(e) => setMemberAge(e.target.value)}
                    className="border p-2 rounded w-full mb-3"
                />

                <button
                    type="button"
                    onClick={addMember}
                    className="bg-green-600 text-white px-4 py-2 rounded mb-4"
                >
                    + Add Member
                </button>

                {/* ADDED MEMBERS */}
                {members.length > 0 && (
                    <div className="mb-4">

                        <h3 className="font-semibold mb-2">
                            Team Members
                        </h3>

                        {members.map((member, index) => (
                            <div
                                key={member._id || index}
                                className="flex justify-between items-center border p-3 mb-2 rounded"
                            >
                                <div>
                                    <p>{member.name}</p>
                                    <p className="text-gray-500 text-sm">
                                        {member.email}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => removeMember(index)}
                                    className="text-red-600"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}

                    </div>
                )}

                <button
                    type="submit"
                    className="bg-blue-600 text-white px-5 py-2 rounded"
                >
                    {editId ? "Update Team" : "Create Team"}
                </button>

                {editId && (
                    <button
                        type="button"
                        onClick={cancelEdit}
                        className="bg-gray-500 text-white px-5 py-2 rounded ml-3"
                    >
                        Cancel
                    </button>
                )}

            </form>

            {/* DISPLAY TEAMS */}
            <h2 className="text-xl font-semibold mb-4">
                Existing Teams
            </h2>

            {teams.length === 0 ? (
                <p>No teams available</p>
            ) : (
                teams.map((team) => (
                    <div
                        key={team._id}
                        className="bg-white shadow rounded-lg p-5 mb-4"
                    >

                        <h3 className="text-lg font-bold">
                            {team.teamName}
                        </h3>

                        <h4 className="font-semibold mt-3">
                            Members:
                        </h4>

                        {team.members.map((member) => (
                            <div
                                key={member._id}
                                className="border-b py-2"
                            >
                                <p>Name: {member.name}</p>
                                <p>Email: {member.email}</p>
                                <p>Age: {member.age}</p>
                            </div>
                        ))}

                        <div className="mt-4">

                            <button
                                onClick={() => handleEdit(team)}
                                className="bg-yellow-500 text-white px-4 py-2 rounded mr-2"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handleDelete(team._id)}
                                className="bg-red-600 text-white px-4 py-2 rounded"
                            >
                                Delete
                            </button>

                        </div>

                    </div>
                ))
            )}

        </div>
    );
}

export default Teams;
