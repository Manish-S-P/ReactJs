import React from 'react';
import { motion } from 'framer-motion';

const Marquee = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed='-0.3' className='w-full py-20 rounded-tl-3xl rounded-tr-3xl bg-[#004D43]'>
        <div className='text-white border-t-2 border-b-2 border-zinc-300  flex text-[17rem] whitespace-nowrap leading-none font-anton font-medium overflow-hidden'>
            <motion.h1 initial={{x:'0'}} animate={{x:'-100%'}} transition={{repeat:Infinity, ease:'linear', duration:10}} className='mb-5 mt-5 pr-20'>WE ARE OCHI</motion.h1>
            <motion.h1 initial={{x:'0'}} animate={{x:'-100%'}} transition={{repeat:Infinity, ease:'linear', duration:10}} className='mb-5 mt-5 pr-20'>WE ARE OCHI</motion.h1>
            <motion.h1 initial={{x:'0'}} animate={{x:'-100%'}} transition={{repeat:Infinity, ease:'linear', duration:10}} className='mb-5 mt-5 pr-20'>WE ARE OCHI</motion.h1>
        </div>
      
    </div>
  )
}

export default Marquee
