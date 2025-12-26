import { useState, useEffect } from "react";
import { GithubIcon, LinkedinIcon, Menu, X } from "lucide-react";
import React from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50 bg-black text-gray-300">
        <div className="flex justify-between items-center px-4 h-16 md:grid md:grid-cols-3">
<span className="relative flex justify-center md:w-33 group">
          {/* LOGO */}
          <h1 className="md:text-2xl mx-10 sm:text-base font-bold text-white relative z-10">
            <span className="drop-shadow-[0_0_20px_rgba(255,50,50,1)]  drop-shadow-[0_0_40px_rgba(255,0,0,0.8)]">Portfolio</span>
          </h1>
          <span className="absolute inset-0 rounded-full bg-red-600/40 blur-md scale-125 transition-all duration-300"></span>
</span>
          {/* DESKTOP MENU */}
          <ul className="hidden md:flex gap-6 justify-center">
            <li className="relative group">
              <a href="#home"
                 className={`relative hover:text-white hover:font-bold z-10 px-4 py-2 font-medium ${
                   activeSection === 'home' ? 'text-white font' : ''
                 }`}>
                Home
              </a>
              <span className={`absolute inset-0 rounded-full bg-red-600/40 blur-md transition-all duration-300 ${
                activeSection === 'home' ? 'scale-125' : 'scale-0 group-hover:scale-125'
              }`}></span>
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-yellow-700 transition-all duration-300 ${
                activeSection === 'home' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </li>
            <li className="relative group">
              <a href="#about"
                 className={`relative hover:text-white hover:font-bold z-10 px-4 py-2 font-medium ${
                   activeSection === 'about' ? 'text-white' : ''
                 }`}>
                About
              </a>
              <span className={`absolute inset-0 rounded-full bg-red-600/40 blur-md transition-all duration-300 ${
                activeSection === 'about' ? 'scale-125' : 'scale-0 group-hover:scale-125'
              }`}></span>
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-yellow-700 transition-all duration-300 ${
                activeSection === 'about' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </li>
            <li className="relative group">
              <a href="#projects"
                 className={`relative z-10 px-4 hover:text-white hover:font-bold py-2 font-medium ${
                   activeSection === 'projects' ? 'text-white' : ''
                 }`}>
                Project
              </a>
              <span className={`absolute inset-0 rounded-full bg-red-600/40 blur-md transition-all duration-300 ${
                activeSection === 'projects' ? 'scale-125' : 'scale-0 group-hover:scale-125'
              }`}></span>
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-yellow-700 transition-all duration-300 ${
                activeSection === 'projects' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </li>
            <li className="relative group">
              <a href="#contact"
                 className={`relative hover:text-white hover:font-bold z-10 px-4 py-2 font-medium ${
                   activeSection === 'contact' ? 'text-white' : ''
                 }`}>
                Contact
              </a>
              <span className={`absolute inset-0 rounded-full bg-red-600/40 blur-md transition-all duration-300 ${
                activeSection === 'contact' ? 'scale-125' : 'scale-0 group-hover:scale-125'
              }`}></span>
              <span className={`absolute -bottom-1 left-0 h-[2px] bg-yellow-700 transition-all duration-300 ${
                activeSection === 'contact' ? 'w-full' : 'w-0 group-hover:w-full'
              }`}></span>
            </li>
          </ul>

          {/* RIGHT ICONS + MENU BUTTON */}
          <div className="flex items-center gap-4 justify-end">


            
            <span className="flex gap-4">
             
              
            <a href="https://github.com/Bhanu-Grimmjow" className="relative group p-2 block">
  <GithubIcon className="relative z-10 text-white transition-all duration-300" />
  <span className="absolute inset-0 rounded-full bg-red-600/40 blur-md scale-0 transition-all duration-300 group-hover:scale-125"></span>
  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
</a>
              <a href="https://www.linkedin.com/in/bhanu-pratap-14796a398/" className="relative group p-2 block">
  <LinkedinIcon className="relative z-10 text-white transition-all duration-300" />
  <span className="absolute inset-0 rounded-full bg-red-600/40 blur-md scale-0 transition-all duration-300 group-hover:scale-125"></span>
  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
</a>
            </span>

            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-white"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>

        </div>
      </div>

      {/* BLUR BACKGROUND (NOT BLACK) */}
      {open && (
        <div
          className="fixed inset-0 bg-white/40 backdrop-blur-md z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* MOBILE MENU  */}
      {open && (
        <div className="fixed top-20 left-4 right-4 z-50  bg-black backdrop-blur-lg rounded-xl shadow-lg ">
          <ul className="flex flex-col gap-4 py-6 text-center text-gray-300 font-medium">
            <li onClick={() => setOpen(false)} className="relative group">
      <a href="#"
         className="relative hover:text-white hover:font-bold z-10 px-4 py-2 font-medium">
        Home
      </a>

     
      <span
        className="absolute inset-0 rounded-full 
               bg-red-600/40 blur-md 
               scale-0 
               transition-all duration-300 
               group-hover:scale-125
              ">
      </span>
      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
    </li>
            <li onClick={() => setOpen(false)} className="relative group">
      <a href="#about"
         className="relative hover:text-white hover:font-bold z-10 px-4 py-2 font-medium">
        About
      </a>

     
      <span
        className="absolute inset-0 rounded-full 
               bg-red-600/40 blur-md 
               scale-0 
               transition-all duration-300 
               group-hover:scale-125
              ">
      </span>
      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
    </li>
           <li onClick={() => setOpen(false)} className="relative group">
      <a href="#projects"
         className="relative z-10 px-4 hover:text-white hover:font-bold py-2 font-medium">
       Project
      </a>

     
      <span
        className="absolute inset-0 rounded-full 
               bg-red-600/40 blur-md 
               scale-0 
               transition-all duration-300 
               group-hover:scale-125
              ">
      </span>
      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
    </li>
            <li onClick={() => setOpen(false)} className="relative group">
      <a href="#contact"
         className="relative hover:text-white hover:font-bold z-10 px-4 py-2 font-medium">
       Contact
      </a>

     
      <span
        className="absolute inset-0 rounded-full 
               bg-red-600/40 blur-md 
               scale-0 
               transition-all duration-300 
               group-hover:scale-125
              ">
      </span>
      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
    </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;