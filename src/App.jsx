//Import Statements
import ConfettiFun from './components/ConfettiFun.jsx';
import Toggle from './components/Toggle.jsx';
import WallClock from './components/WallClock.jsx';
import './App.css'

function App() {
  
  return (
    <>
      <div className='wrapper'>
         <h1>Npm Practice</h1>
         <ConfettiFun/>
         <WallClock/> 
         <Toggle/>     
      </div>
   
     
    </>
  )
}

export default App
