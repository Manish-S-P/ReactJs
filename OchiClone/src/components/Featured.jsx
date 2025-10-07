import React from 'react'

const Featured = () => {
  return (
    <div className='w-full py-20'>
      <div className='w-full px-20 border-b-[1px] pb-10 border-zinc-600'>
        <h1 className='text-6xl text-white font-inter capitalize tracking-tight'>Featured Projects</h1>
      </div>

      {/* Cards Section */}
      <div className='CardsSection w-full px-20 py-20 flex gap-5 mt-10 '>

        {/* Card One */}
        <div className='Cardcontainer w-1/2 h-[80vh] relative'>
            <h1 className='absolute text-8xl text-[#CDEA68] font-anton font-semibold top-1/2 z-10 left-full -translate-x-1/2 -translate-y-1/2'>{"FYDE".split('').map((item,index)=><span>{item}</span>)}</h1>
            <div className='w-full h-full rounded-3xl scale-95 overflow-hidden'>
                <img className='w-full h-full bg-cover' src="https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-663x551.png" alt="" />
            </div>
        </div>

        {/* Card Two */}
        <div className='Cardcontainer w-1/2 h-[80vh] relative'>
            <h1 className='absolute text-8xl text-[#CDEA68] font-anton font-semibold top-1/2 z-10 right-full translate-x-1/2 -translate-y-1/2'>{"VISE".split('').map((item,index)=><span>{item}</span>)}</h1>
            <div className='w-full h-full rounded-3xl scale-95 overflow-hidden'>
                <img className='w-full h-full bg-cover' src="https://ochi.design/wp-content/uploads/2024/08/CS_Website_1-663x551.png" alt="" />
            </div>
        </div>

      </div>
    </div>
  )
}

export default Featured
