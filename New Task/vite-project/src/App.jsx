import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
// import TraficSig from './components/TraficSig'
import "./App.css";
// import Signle from "./components/Signle";

function App() {
  const [count, setCount] = useState("");
  const [Signel, SetSignel] = useState([]);
  const [time, setTime] = useState("");
  const [checkIndex, setcheckIndex] = useState(0);

  function handleChange(e) {
    setCount(e.target.value);
  }

  function handletime(e) {
    setTime(e.target.value);
  }

  let arr = [];
  function arrayPush() {
    for (let i = 0; i < count; i++) {
      arr.push("o");
    }
    console.log("arr is:", arr);
    SetSignel(arr);
  }

  useEffect(() => {
    let interval;
    // console.log("length is:",Signel.length, checkIndex)
    if (Signel.length > 0 && time) {
      interval = setInterval(() => {
        setcheckIndex((prev) =>  (prev + 1) % Signel.length );
        // console.log("checkIndex checkIndex:", checkIndex,Signel )
        // console.log("checkIndex", checkIndex);
      }, time * 1000);
    }
    else{
    clearInterval(interval);
    }
    // setcheckIndex(0);
    
  }, [Signel]);

  console.log(Signel);
  console.log("time", time);

  return (
    <>
      <label htmlFor="">How many traffic signals?</label>
      <br />
      <input
        type="number"
        value={count}
        onChange={handleChange}
        placeholder="Enter value"
      />
      <br />
      <label htmlFor="">How many traffic signals?</label>
      <br />
      <input
        type="number"
        value={time}
        onChange={handletime}
        placeholder="Enter time"
      />{" "}
      <br /> <br />
      <button onClick={arrayPush}>submit</button>
      <br /> <br />
      <div>
        {Signel.map((data, index) => (
          <div
            key={index}
            style={{
              width: "100px",
              height: "100px",
              backgroundColor: index === checkIndex ? "green" : "red",
              borderRadius: "50%",
              marginBottom: "10px",
            }}
          ></div>
        ))}
      </div>
    </>
  );
}

export default App;
