import { useState } from 'react'
import './App.css'
import Navbar from './sections/Navbar'
import Hero from './sections/Hero'
import About from './sections/About'
function App() {
  
  return (
    
    <div className='continer max-auto max-w-7xl'>
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <section className='min-h-screen'></section>
      <section className='min-h-screen'></section>
      <section className='min-h-screen'></section>
      
    </div>
  )
}

export default App
