import { useEffect, useState , useContext } from "react";
import counterContext from "../context/CounterContext";

const Child1 = (props) => {


  const {counter , setCounter} = useContext(counterContext)

  return (
    <>
   <h1>child1</h1>
  <button onClick={() => setCounter(counter + 1) }>pluse</button>
  <button onClick={() => setCounter(counter - 1) }>minus</button>
    </>
  );
};

export default Child1;
