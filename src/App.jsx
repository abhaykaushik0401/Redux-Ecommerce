import { useState } from 'react'

import './App.css'
import Navbar from './Dashboard/Navbar'
import { Outlet } from 'react-router-dom'
import ModelForm from './Dashboard/ModelForm'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='container'>
      <ModelForm/>
      <Navbar/>
      <Outlet/>
    </div>
  )
}

export default App
