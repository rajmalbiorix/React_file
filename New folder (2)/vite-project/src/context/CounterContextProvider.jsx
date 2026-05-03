import React, { useState } from "react";
import counterContext from './CounterContext'

const CounterContextProvider = ({children}) =>{

    const [counter, setCounter] = useState(0);
    return(
        <counterContext.Provider value={{counter, setCounter}}>
            {children}
        </counterContext.Provider>
    )
}

export default CounterContextProvider;
