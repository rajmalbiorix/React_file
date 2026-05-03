import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Homes from './components/Homes'
import SubmitForm from './components/Homes'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   {/* <C /> */}
   <SubmitForm />
    </>
  )
}

export default App
