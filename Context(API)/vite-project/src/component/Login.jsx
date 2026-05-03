import React, {useState, useContext} from "react";
import UseContext  from "../context/UseContext";

function Login(){
const[username, setUserName] = useState('')
const [password, setPassword] = useState('')

const {setUser} = useContext(UseContext);

const handleSubmit =(e) =>{
    e.preventDefault();
    setUser({username, password})
}
    return(
        <>
        <h1>hii login</h1>
        <input type="text" placeholder="username" value={username} onChange={(e) => setUserName(e.target.value)}/>
        <input type="text" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)}/>
        <button onClick={handleSubmit}>Submit</button>
        </>
    )
}

export default Login;