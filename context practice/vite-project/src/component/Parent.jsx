import { useState } from "react"
import Child from "./Child";

const Parent = (props) =>{
    const {counter , setCounter} = props
    
    return(
        <>
        <h1>Counter: {counter}</h1>
        <Child counter = {counter} setCounter = {setCounter}/> <br />
        <Child /><br />
        <Child /><br />
        <Child /><br />
        </>
    )
}

export default Parent