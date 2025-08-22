import { useState,createContext, useContext } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
const BulbContext =createContext(); //also can be defined in seprate file
function BulbProvider({children}){
  const [bulbOn,setbulbOn]=useState(true);
  return <BulbContext.Provider value={{
        bulbOn:bulbOn,
        setbulbOn:setbulbOn
      }}>
        {children}
         
  </BulbContext.Provider>
  
}
function App() {
  
  return (
    <div>
      <BulbProvider >
          <LightBulb/>
      </BulbProvider>
    </div>
     
  )
}
function LightBulb(){
  
  return <div>
    <BulbState/>
    <ToggleBulbState />
  </div>
}
function BulbState(){
  const {bulbOn}= useContext(BulbContext);
  return (
    <div>
        {bulbOn ? "Bulb On" : "Bulb Of"}
    </div>
  )
}
function ToggleBulbState(){
  const {bulbOn,setbulbOn}= useContext(BulbContext);
  function toggle(){
    setbulbOn(!bulbOn)
  }
  return(
    <button onClick={toggle}>Toggle Bulb State</button>
  )
}

export default App
