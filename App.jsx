import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Commonfrom from './components/commonform'
import { BrowserRouter, NavLink, Route, Router, Routes } from 'react-router-dom'
import Loginpage from './pages/Loginpage'
import Registerpage from './pages/Registerpage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <NavLink to={"/login"}> Loginpage</NavLink>
    <NavLink to={"/register"}>Registerpage</NavLink>

    <Routes>
      <Route path='/login' Component={Loginpage}></Route>
      <Route path='/register' Component={Registerpage}></Route>
    </Routes>
    </>
  )
}

export default App
