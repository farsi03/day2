import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import NavBar from './components/NavBar'
import { Route, Routes } from 'react-router-dom'
import Statebasics from './components/Statebasics'
import Counter from './components/Counter'
import Wel from './components/Wel'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <NavBar />
      <Statebasics />
      <Counter />
      <Wel/>
      <Routes>
      <Route path='/lo' element={<Login />} />
        <Route path='/si' element={<Signup />} />
      </Routes>
    </>
  )
}

export default App
