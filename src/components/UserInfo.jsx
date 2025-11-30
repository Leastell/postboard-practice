import axios from "axios";
import { useEffect, useState } from "react";

export default function UserInfo() {
    // State
    const [userData, setUserData] = useState();

    // UseEffect
    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((response) => {
                let tempData = response.data[0];
                const [firstName, lastName] = tempData.name.split(" ");
                tempData.photo = `https://avatar.iran.liara.run/username?username=${firstName}+${lastName}`;
                setUserData(tempData);
            })
            .catch(() => {
                throw new Error("Failed to fetch user data");
            });
    }, []);

    // Render
    if (userData) {
        return (
            <div className="user-chip">
                <div
                    className="avatar"
                    style={{
                        backgroundImage: `url("${userData.photo}")`,
                    }}
                ></div>
                <div className="user-info">
                    <span className="name">{userData.name}</span>
                    <span className="email">{userData.email}</span>
                </div>
            </div>
        );
    }
}
