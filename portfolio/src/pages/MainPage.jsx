import React from 'react'
import Navbar from '../Components/Navbar'
import Home from '../Components/Home'
import About from '../Components/About'
import Projects from '../Components/Projects'
import Contact from '../Components/Contact'
const MainPage = () => {
  return (
      <div className="relative overflow-hidden  bg-[#050505]">
      <div className="absolute inset-x-0 top-0 h-[220px]
        bg-gradient-to-b from-black via-black/80 to-transparent z-20" />
      <div
        className="fixed inset-0 w-full h-full"
        style={{
          background: `
            radial-gradient(
              120% 70% at 50% 75%,
              rgba(170, 20, 10, 0.45),
              rgba(120, 10, 10, 0.25) 40%,
              transparent 75%
            )
          `
        }}
      />
      <div
        className="fixed inset-x-0 bottom-0 h-full w-full"
        style={{
          background: `
            radial-gradient(
              120% 60% at 50% 100%,
              rgba(120, 0, 0, 0.55),
              transparent 70%
            )
          `
        }}
      />
      <div
        className="fixed inset-0 w-full h-full"
        style={{
          background: `
            radial-gradient(45% 100% at left, rgba(0,0,0,0.95), transparent 60%),
            radial-gradient(45% 100% at right, rgba(0,0,0,0.95), transparent 60%)
          `
        }}
      />
      <div className="fixed inset-0 bg-black/20 w-full h-full" />
      <div className="relative z-30">
        <Navbar />
        <div id="home">
          <Home />
        </div>
        <div id="about">
          <About />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </div>
    </div>
  )
}

export default MainPage
