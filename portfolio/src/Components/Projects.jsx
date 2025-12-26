import React from 'react'
import { Link } from 'react-router-dom';

const card=[
   { image:"/resumecraft.png",
    title:"ResumeCraft",
    discription:"Developed an AI-powered web application that helps users enhance their resume summaries using intelligent text generation. The platform provides four professionally designed resume templates and allows users to generate and refine summaries with AI assistance. A live side-by-side preview feature enables users to instantly view changes in real time while editing, improving usability andefficiency",
    skills:["HTML","CSS", "TAILWIND","REACT","JS","NODEJS","EXPREES","MOGODB","REACT"],
    projectlink:"https://rescraft-client1.onrender.com",
    githublink:"https://github.com/Bhanu-Grimmjow/rescraft"
   },
   { image:"/comingsoon.jpg",
    title:"Progress Tracker",
    discription:"This tracker helps you monitor your tasks and goals for the month.",
    skills:["HTML","CSS", "TAILWIND","REACT","JS","NODEJS","EXPREES","MOGODB","REACT"],
    projectlink:"",
    githublink:""
   },{ image:"/comingsoon.jpg",
    title:"diet generator!",
    discription:"Generate a personalized diet plan tailored to your needs! 🍴 Enter your weight, food preferences, and activity level, and get a daily calorie intake and meal plan designed just for you. Achieve your health goals with a diet plan that suits your lifestyle",
    skills:["HTML","CSS", "TAILWIND","REACT","JS","NODEJS","EXPREES","MOGODB","REACT"],
    projectlink:"",
    githublink:""
   },{ image:"/comingsoon.jpg",
    title:"soon",
    discription:"",
    skills:["HTML","CSS", "TAILWIND","JS","MOGODB","NEXTJS"],
    projectlink:"",
    githublink:""
   },{ image:"/comingsoon.jpg",
    title:"soon",
    discription:"",
    skills:["HTML","CSS", "TAILWIND","JS","MOGODB","NEXTJS"],
    projectlink:"",
    githublink:""
   },
]

const Projects = () => {
  return (<>
    <div className='flex items-center  justify-center mt-10 pt-5'>
  <h1 className='text-white text-4xl font-bold'>Projects</h1>
  </div>
    <div className="min-h-screen px-5 md:px-30 mt-20 pt-10">
      
      {/* GRID CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {card.map((item, index) => {
          return (
            <div key={index} className="border hover:text-gray-100 hover:shadow-[0_8px_30px_rgba(180,40,40,0.85)] border-black bg-black/30 backdrop-blur-md rounded-lg p-2 overflow-hidden">
              <img src={item.image} className="w-full h-48 object-cover" alt="resumecraft" />
              <div className='p-5'>
                <div className='text-3xl text-gray-200'>{item.title}</div>
                <p className='text-gray-500 my-5'>{item.discription}</p>
                <div className='flex flex-wrap gap-2'>
                  {item.skills.map((skill, i) => {
                    return (
                      <div key={i} className="px-3 py-1.5 text-sm rounded-full border border-black text-red-950 bg-[#440000]/40 backdrop-blur-md transition-all duration-300">
                        {skill}
                      </div>
                    );
                  })}
                </div>
                <div className='flex gap-4 mt-5'>
                  <a href={item.projectlink} target="_blank" rel="noopener noreferrer">
                    <button className="px-6 py-3 border border-black text-gray-300 hover:text-gray-100 hover:font-bold rounded-lg bg-[#440000]/40 backdrop-blur-md transition-all duration-300 hover:shadow-[0_8px_30px_rgba(239,68,68,0.6)]">
                      Live demo
                    </button>
                  </a>
                  <a href={item.githublink} target="_blank" rel="noopener noreferrer">
                    <button className="px-6 py-3 border border-black text-gray-300 hover:text-gray-100 hover:font-bold rounded-lg bg-[#440000]/40 backdrop-blur-md transition-all duration-300 hover:shadow-[0_8px_30px_rgba(239,68,68,0.6)]">
                      Github
                    </button>
                  </a>
                </div>
              </div>
            </div>
          );
        })}

      </div>
    </div>
    </>
  );
};

export default Projects;