import React, { useState } from "react";

const Checkbox = () => {

    const [skill, setSkill] =useState([]);

    const HandleSkills = (event) =>{
        console.log(event.target.value, event.target.checked)
        if(event.target.checked){
            setSkill((prev) => [...prev, event.target.value]);
        }
        else{
            setSkill([skill.filter((iteam) => iteam != event.target.value)]); 
        }
    }

    return(
        <div>
            <input type="checkbox" id="php" value="PHP" onChange={HandleSkills}/>
            <label htmlFor="php">PHP</label>
            <br />

            <input type="checkbox" id="C++" value="C++" onChange={HandleSkills}/>
            <label htmlFor="C++">C++</label>
            <br />

            <input type="checkbox" id="JavaScript" value="JavaScipt" onChange={HandleSkills}/>
            <label htmlFor="JavaScript">JavaScript</label>
            <br />

            <input type="checkbox" id="React" value="React.js" onChange={HandleSkills}/>
            <label htmlFor="React">React.js</label>

            <br /><br /><br />
            <h1>My Skills: {skill}</h1>

        </div>
    )
}

export default Checkbox;