import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [isdarkMode,setTheme]=useState(true)
  function SwitchTheme(){
    setTheme(!isdarkMode)
  }

  return (
    <div className= {isdarkMode?'darkTheme':'lightTheme'}>
<button onClick={SwitchTheme}>{isdarkMode?"LightMode":"Dark Mode"}</button>
    </div>
  )
}

export default App
