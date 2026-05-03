import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './Component/Homes'
import EmailForm from './Component/Homes'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <Home /> */}
     <EmailForm />
    </>
  )
}

export default App
