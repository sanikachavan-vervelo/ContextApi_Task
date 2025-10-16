import React,{useContext} from 'react'
import {ThemeContext} from './ThemeContext'
const Navbar= () => {
    const {theme} = useContext(ThemeContext)


  return (
    <div>
     <nav style={{
      padding: "1rem",
      backgroundColor: theme === "light" ? "#ffffff" : "#333333",
      color: theme === "light" ? "#000" : "#fff",
     }}>
        <h1 style={{backgroundColor:"hotpink"}}>Theme Changing App</h1>
     </nav>
    </div>
  )
}

export default Navbar
