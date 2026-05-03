import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Parent from './component/Parent'

function App() {
  
  const [counter, setCounter] = useState(0);
  return (
    <>
     <h1>App js</h1>
     <Parent  counter = {counter} setCounter = {setCounter}/>
    </>
  )
}

export default App
