import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Component/Navbar'
import Main from './Component/Main'
import TrendingCategories from './Component/TrendingCategories'
import ClientTestimonial from './Component/ClientTestimonial'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Main/>
      <TrendingCategories/>
      <ClientTestimonial/>
      
    </>
  )
}

export default App
