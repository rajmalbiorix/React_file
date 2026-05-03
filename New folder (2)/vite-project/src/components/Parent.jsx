import { useState, useEffect, useContext } from "react";
import Child1 from './Child1'
import counterContext from "../context/CounterContext";


const Parent = () => {
  
  const {counter} = useContext(counterContext)

  return(
    <>
    <p>counter is: {counter}</p>
  <Child1 />
  <Child1 />
  <Child1 />
  <Child1 />
  <Child1 />
  <hr />
    </>
  )
}
  export default Parent;
