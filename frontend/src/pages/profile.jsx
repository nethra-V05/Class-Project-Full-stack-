
import { useEffect, useState } from "react";
import API from "../component/api";

function Profile() {

    const [user, setUser] = useState({});

    useEffect(() => {API.get("/api/users/getuserbyId")
            .then((res) => {
                setUser(res.data.data);
            })
            .catch((err) => {
                console.log(err);
            });
    }, []);

    return (
        <div>
            <h1>My Profile</h1>

            <h3>Name:: {user.name}</h3>
            <h3>Email: {user.email}</h3>
            <h3>Phone: {user.phone}</h3>
            <h3>City: {user.city}</h3>

        </div>
    );
}

export default Profile;
