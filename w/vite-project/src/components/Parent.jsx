import React, { useEffect, useState } from "react";
// import Child from './Child'

const Parent = () => {
    
    // const [data, setData] = useState([])
    const [count, setCount ] = useState(0);

    
   
   
    useEffect(() => {
        setCount(count + 1)
        
    },[count])

    return(
        <>
        <h1>parent</h1>
        <button > count: {count}</button>
        
        
        </>
    )
}

export default Parent;