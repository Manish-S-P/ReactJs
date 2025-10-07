import React from 'react'

const Cards = () => {
  return (
    <div className='w-full h-screen bg-zinc-900 px-20 flex gap-5 '>
        <div className='Cardcontainer w-3/4 h-[50vh]'>
            <div className='w-full h-full bg-[#CDEA68] rounded-3xl flex items-center justify-center relative'>
                <h1 className='font-inter font-bold text-7xl'>Ochi</h1>
                <button className='left-10 bottom-10 text-black px-5 py-3 rounded-full border-2 border-black absolute'>&copy;2019-2022</button>
            </div>
        </div>

        <div className='Cardcontainer w-1/2 h-[50vh]'>
            <div className='w-full h-full bg-[#58642c] rounded-3xl flex items-center justify-center relative'>
                <h1 className='font-inter font-bold text-7xl'>Ochi</h1>
                <button className='left-10 bottom-10 text-black px-5 py-3 rounded-full border-2 border-black absolute'>&copy;2019-2022</button>
            </div>
        </div>

        <div className='Cardcontainer w-1/2 h-[50vh]'>
            <div className='w-full h-full bg-[#58642c] rounded-3xl flex items-center justify-center relative'>
                <h1 className='font-inter font-bold text-6xl'>Rate Us</h1>
                <button className='left-10 bottom-10 text-black px-5 py-3 rounded-full border-2 border-black absolute'>Rate</button>
            </div>
        </div>
      
    </div>
  )
}

export default Cards
