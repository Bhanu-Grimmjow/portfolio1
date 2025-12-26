import React from 'react'
const skills =[
"html",
"css",
"javascript",
"react",
"tailwindcss",
"express",
"nodejs",
"mogodb",
"java",
"DSA",
"git",
"github",
"figma",
"vscode",
"DevOps",
]
const About = () => {
  return (
  <>
  <div className='flex items-center  justify-center mt-30 pt-5'>
  <h1 className='text-white text-4xl font-bold'>About me</h1>
  </div>
     <div className="min-h-screen text-white px-5 md:px-10 pt-40">
        
      <div className="grid grid-cols-1 md:grid-cols-2 gap-30 items-start">
        {/* left   */}
        <div>

<p className=' text-gray-400'>MERN Stack Web Developer with hands-on experience in building responsive, scalable, and user-focused web applications using MongoDB, Express.js, React, and Node.js. Strong understanding of RESTful APIs, authentication, and full-stack development workflows. Currently expanding expertise in DevOps practices, including CI/CD pipelines, containerization, and cloud fundamentals, to build and deploy reliable, production-ready applications. Passionate about clean code, performance optimization, and continuous learning.</p>
<h1 className='text-white font-bold text-3xl m-5'>Skill & Technologies</h1>

<div className='flex flex-wrap gap-3 mt-6 '>
   {skills.map((skill, index) => (
    <div key={index} className='px-4 py-1.5
    text-sm
    rounded-full
    border border-black
    text-red-900
    bg-black/30
    backdrop-blur-sm
    transition-all duration-300
    hover:font-bold
    hover:text-gray-100
    hover:shadow-[0_8px_30px_rgba(239,68,68,0.6)]'>
        {skill}
    </div>
))}

   
</div>
        </div>
{/* right   */}
<div className='m-10'>
    <div className='border text-red-900 flex-wrap  border-black "absolute inset-0 bg-black/30 backdrop-blur-md" size-full p-10 rounded-lg flex items-center justify-center whitespace-pre-wrap'>
    

{`const developer {

  Name: "Bhanu pratap",

  Branch: "IT",

  College: "OIST Bhopal",

  Passion: "Expanding skills and discovering new ways to Innovate"

}`}


</div>

</div>


      </div>
    </div>
    </>
  )
}

export default About
