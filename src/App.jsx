import  {useState} from 'react'
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Category from "./components/Category";
import Foodlist from "./components/Foodlist"

function App() {
  const [search,setSearch]= useState("")
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Category/>
      <Foodlist search={search}/>
    </div>
  )
}

export default App
