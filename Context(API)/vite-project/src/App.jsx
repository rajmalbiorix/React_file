import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UseContextProvider from './context/UseContextProvider'
import Login from './component/Login'
import Profile from './component/Profile'
// import Prints from './component/Prints'

function App() {

  return (
    <UseContextProvider>
     <h1>app.js</h1>
   
     <Login />
     <Profile />

    </ UseContextProvider>
  )
}

export default App
