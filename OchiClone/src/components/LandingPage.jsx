import React from 'react'
import { motion } from 'framer-motion';

const LandingPage = () => {
  return (
    <div data-scroll data-scroll-section data-scroll-speed='-0.4' className='w-full h-screen bg-color-zinc900 pt-1'>

      {/* TextSection */}
        <div className='textstructure mt-40 px-20'>
            {["WE CREATE","EYE OPENING","PRESENTATIONS"].map((item, index)=>{
                return (
                  <div className='masker'>
                      <div className='w-fit flex overflow-hidden'>
                        {index==1 && (<motion.div initial={{width:0}} animate={{width:'9vw'}} transition={{ease:[0.76, 0, 0.24, 1],duration:1}} className='w-[8vw] h-[6vw] bg-red-500 rounded-md relative top-1.5 mr-4'></motion.div>)}
                        <h1 className='font-anton text-8xl text-white uppercase leading-[7vw] tracking-wide'>{item}</h1>
                      </div>
                  </div>
                
            );
            })}
        </div>

        {/* Bottom Line Section */}
        <div className='px-20 border-t-[2px] border-zinc-800 mt-20 flex justify-between items-center py-5'>
            {['For public and private companies','From the first pitch to IPO'].map((item,index)=>{
                return <p className='text-white font-inter font-light tracking-tight leading-none'>{item}</p>
            })}
            <div className='start text-white'>
                <div className='px-4 py-1 border-2 border-white font-inter font-light rounded-full uppercase'>Start Now</div>
            </div>

        </div>

    </div>
  )
}

export default LandingPage
