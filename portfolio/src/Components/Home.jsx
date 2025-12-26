import { GithubIcon, LinkedinIcon, MailIcon, TwitterIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import {SiLeetcode} from "react-icons/si";
const words = [
  "MERN Stack Developer ",
  " Problem Solver",
  "  FullStack WebDeveloper"

];


const Home = () => {

const handleEmailClick = () => {
  const email = "bhanupratapkhilpariya2@gmail.com";
  if (navigator.clipboard) {
    navigator.clipboard.writeText(email);
    toast.success("Email copied to clipboard!");
  } else {
    window.location.href = `mailto:${email}`;
  }
};

const handleDownlode=()=>{
  toast.success("Resume Downloaded")
}
  
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {

  const currentWord = words[index];
    let timer;
    if (!isDeleting) {
      // Typing
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length + 1));
        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), 1500);
        }
      }, 120);
    } else {
      // Deleting
      timer = setTimeout(() => {
        setText(currentWord.substring(0, text.length - 1));
        if (text === "") {
          setIsDeleting(false);
          setIndex((prev) => (prev + 1) % words.length);
        }
      }, 70);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, index]);







  return (
    <section className="min-h-screen  text-white px-5 md:px-30 pt-52">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-30 px-5 items-start">

        {/* LEFT CONTENT */}
        <div>
          <p className="text-gray-400 mb-3">
            Hello, I am Bhanu 👋
          </p>

          <h1 className="text-3xl md:text-4xl font-bold whitespace-nowrap">
            {text}
            <span className="text-red-500 animate-blink ml-1">|</span>
          </h1>

          <p className="text-gray-400 mt-5 max-w-md">
            Expanding skills and discovering new ways to innovate
          </p>
          <div className="flex gap-4 mt-6 text-gray-400">
            <i className="ri-linkedin-fill text-xl cursor-pointer hover:text-white"></i>
            <i className="ri-github-fill text-xl cursor-pointer hover:text-white"></i>
            <i className="ri-instagram-line text-xl cursor-pointer hover:text-white"></i>
          </div>
          <span className="flex mb-14 mt-10 gap-4">
             
              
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
<a href="https://x.com/bhanukq" target="_blank" rel="noopener noreferrer" className="relative group p-2 block">
  <TwitterIcon className="relative z-10 text-white transition-all duration-300" />
  <span className="absolute inset-0 rounded-full bg-red-600/40 blur-md scale-0 transition-all duration-300 group-hover:scale-125"></span>
  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
</a>
<button onClick={handleEmailClick} className="relative group p-2 block bg-transparent border-none cursor-pointer">
  <MailIcon className="relative z-10 text-white transition-all duration-300" />
  <span className="absolute inset-0 rounded-full bg-red-600/40 blur-md scale-0 transition-all duration-300 group-hover:scale-125"></span>
  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
</button>
<a href="https://leetcode.com/u/bhanukq/" className="relative group p-2 block">
  <SiLeetcode size={25} className="relative z-10 text-white transition-all duration-300" />
  <span className="absolute inset-0 rounded-full bg-red-600/40 blur-md scale-0 transition-all duration-300 group-hover:scale-125"></span>
  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
</a>


            </span>
<a href="/bhanupratapresume.pdf" download={"bhanupratapresume.pdf"} >
          <button onClick={handleDownlode}
  className="
  mt-5
    px-6 py-3
    border border-red-500
    text-white
    hover:font-bold
    hover:text-1xl
    rounded-lg
    transition-all duration-300
  
   
    hover:shadow-[0_8px_30px_rgba(239,68,68,0.6)]
  "
>
  DOWNLOAD Resume
</button>
</a>

          
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center items-start">
          <div className="relative">
            <img
              src="/profile.PNG"
              alt="profile"
              className="w-64 h-64 rounded-full border-4 border-yellow-500"
            />
                <img src="/react.png" className="orbit orbit-1" alt="react" />
      <img src="/icons/js.png" className="orbit orbit-2" alt="js" />
      <img src="/icons/html.png" className="orbit orbit-3" alt="html" />
      <img src="/icons/css.png" className="orbit orbit-4" alt="css" />
      <img src="/java.png" className="orbit orbit-5" alt="java" />
      <img src="/node.png" className="orbit orbit-6" alt="node" />
      <img src="/express.png" className="orbit orbit-7" alt="express" />
      <img src="/tailwind.png" className="orbit orbit-8" alt="tailwind" />
      <img src="/md.png" className="orbit orbit-9" alt="markdown" />
            
          </div>
        </div>

      </div>
    </section>
  );
};

export default Home;