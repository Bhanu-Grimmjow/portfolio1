import { GithubIcon, LinkedinIcon, LocateIcon, LocationEdit, Mail, PhoneCallIcon, TwitchIcon, TwitterIcon } from 'lucide-react'
import React from 'react'

const Contact = () => {
  return (
    <>
        <div className='flex items-center justify-center mt-30 pt-5'>
          <h1 className='text-white text-4xl font-bold'>Get in Touch</h1>
        </div>
        <div className="min-h-screen px-5 md:px-10 pt-40">
          <div className="grid grid-cols-1 md:grid-cols-2 p-5 gap-30 items-start">

            {/* LEFT CONTENT */}
            <div className='flex flex-col'>
              <p className='text-gray-300'>Let's collaborate i am always open to discusing exciting project and new opportunities</p>
              <div className='flex gap-2 mt-10'>
                <Mail className='text-red-400'/> 
                <span className='text-gray-300'>bhanupartapkhilpariya@2gmail.com</span>
              </div>
              <div className='flex gap-2 mt-5'>
                <PhoneCallIcon className='text-red-400'/> 
                <span className='text-gray-300'>+91 9399835618</span>
              </div>
              <div className='flex gap-2 mt-5'>
                <LocationEdit className='text-red-400'/> 
                <span className='text-gray-300'>Bhopal</span>
              </div>
              <div>
                <span className="flex mt-5 gap-4">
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
                  <a href="https://x.com/bhanukq" className="relative group p-2 block">
                    <TwitterIcon className="relative z-10 text-white transition-all duration-300" />
                    <span className="absolute inset-0 rounded-full bg-red-600/40 blur-md scale-0 transition-all duration-300 group-hover:scale-125"></span>
                    <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-yellow-700 transition-all duration-300 group-hover:w-full"></span>
                  </a>
                </span>
              </div>
            </div>

            {/* RIGHT CONTENT */}
            <div className='text-white'>
              <div className='border border-black bg-black/30 backdrop-blur-md p-10 rounded-lg'>
                <div className='p-5 flex gap-10'>
                  <span className='font-bold text-gray-300'>NAME</span>
                  <input type="text" placeholder="type here" className="input bg-red-950 border border-black rounded-lg text-gray-500 input-bordered w-full max-w-xs" />
                </div>
                <div className='p-5 flex gap-10'>
                  <span className='font-bold text-gray-300'>Email</span>
                  <input type="text" placeholder="Email" className="input bg-red-950 border border-black rounded-lg text-gray-500 input-bordered w-full max-w-xs" />
                </div>
                <div className='p-5 flex gap-10'>
                  <span className='font-bold text-gray-300'>Message</span>
                  <textarea className="bg-red-950 border border-black rounded-lg text-gray-500 w-full max-w-xs" placeholder="Your message"></textarea>
                </div>
                <div className='p-5'>
                  <button className="px-6 py-3 border border-red-500 text-white hover:font-bold rounded-lg bg-[#440000]/40 backdrop-blur-md transition-all duration-300 hover:shadow-[0_8px_30px_rgba(239,68,68,0.6)]">
                    Send Message
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
    </>
  )
}

export default Contact
