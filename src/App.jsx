import { useContext } from 'react';
import './App.css'
import Navbar from './Components/Navbar.jsx'
import ThemeButton from './Components/ThemeButton.jsx'
import { ThemeContext } from './Components/ThemeContext.jsx';
function App() {
  
  const { themeStyles } = useContext(ThemeContext);
  return (
    <>
      <div style={themeStyles}>
        <Navbar/>
        <ThemeButton/>
        <h2><p>This is a simple React app using Context API</p></h2>
        </div>
    </>
  )
}

export default App
