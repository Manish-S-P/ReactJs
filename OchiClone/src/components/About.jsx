import React from 'react'
import { motion } from 'framer-motion';
const About = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed='0.1' className='w-full p-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black font-inter text-5xl leading-2vw tracking-tight'>
      <h1>Ochi is a strategic presentation agency for forward-thinking businesses that need to raise funds, sell prod­ucts, ex­plain com­plex ideas, and hire great peo­ple.</h1>

      <div className='w-full flex gap-5 pt-20 border-t-[1px] mt-20 border-[#a1b562]'>
         <div className='w-1/2 '>
            <h1 className='text-5xl font-inter -mt-9'>Our Apporach:</h1>
            <button className='uppercase px-6 py-4 mt-5 rounded-full text-white bg-black flex gap-4 items-center text-xl font-inter font-light'>Read More
                <div className='w-2 h-2 bg-white rounded-full'></div>
            </button>
        </div>
         <div className='w-1/2 h-[70vh] bg-[#5f6c2f] rounded-3xl -mt-9'>

         </div>
      </div>
    </div>
    
  )
}

export default About
