import React , {useContext} from "react";
import UseContext from "../context/UseContext";

function Profile() {
    const {user} = useContext(UseContext);
    console.log("userName", user)

    if(!user) return <div>Plase login</div>

    return <div>Welcome {user.username}</div>
}

export default Profile;