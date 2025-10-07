import "./components/sideBar"
import './App.css'
import { SideBar } from './components/sideBar'
import Player from './components/Player'
import Display from "./components/Display"
import Header from "./components/Header"
function App() {


  return (
    <>
    <div className='bg-black h-screen '>
        <Header/>
      <div className="flex ">
        <SideBar/>
        <Display/>
      </div>
      <Player/>
    </div>
    </>
  )
}

export default App;