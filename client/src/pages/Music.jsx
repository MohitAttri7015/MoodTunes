import React from 'react'
import { RiNeteaseCloudMusicLine } from "react-icons/ri";
import { TfiControlBackward } from "react-icons/tfi";
import { IoMdLogOut } from "react-icons/io";
import { IoPlay } from "react-icons/io5";
import '../styles/index.css'

const Music = () => {

  const arr = [1, 2, 3, 4, 5];

  return (
    <>
      <div className='w-full h-screen min-h-screen bg-[linear-gradient(-75deg,#E5DAC8_50%,#14181B_50%)]'>
        <div className='w-full flex items-center justify-between absolute top-o left-0 py-6 px-8 z-[999]'>
          <RiNeteaseCloudMusicLine className='text-white text-[25px]' />
          <h3 className='text-white'>MOOD<span className='text-[#898D8F]!'>TUNES</span></h3>
          <div className='flex gap-[10px]'>
            <TfiControlBackward />
            <IoMdLogOut />
          </div>
        </div>
        <div className='w-full h-screen px-12 flex items-center justify-between relative'>
          <img
            src="/cd.png"
            alt="cd"
            className='absolute bg-[#14181B] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[25%] rounded-full object-cover border-[20px] rotate-[180deg] border-[#14181B]'
          />


          <div className='flex flex-col justify-between h-[80%]'>
            <h1 className='opacity-0'>hello</h1>
            <div className='flex items-center gap-4'>
              <img src="https://images.unsplash.com/photo-1571310100246-e0676f359b42?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHNpbmdlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
                className='w-[50px] h-[50px] object-cover rounded-xl'
                alt="singer img" />
              <div>
                <h3 className='text-[#eee] text-[20px]'>Singer Name</h3>
                <h5 className='text-[#555] text-[10px] font-bold tracking-[3px]'>COLLECTIONS</h5>
              </div>
            </div>

            <div className='flex flex-col gap-6 w-[400px] h-[350px]  overflow-y-scroll  scrollbar-hide'>
              {arr.map((idx) => {
                return (
                  <div key={idx} className='flex  justify-between items-center w-full cursor-pointer px-6 py-2'>
                    <div className='flex items-center gap-3'>
                      <span className='text-[#eee]'>0{idx+0}</span>
                      <img src="https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?_gl=1*10i1w8p*_ga*MTczODgzMzc3OC4xNzU4ODg3NjA0*_ga_8JE65Q40S6*czE3NjE5MDMxMTIkbzIkZzEkdDE3NjE5MDMxMjckajQ1JGwwJGgw"
                        className='w-[50px] h-[50px] object-cover rounded-xl'
                        alt="singer img"
                      />
                      <IoPlay className='text-[#555]' />
                      <div>
                        <h3 className='text-[#eee] text-[15px]'>Song Name</h3>
                        <h5 className='text-[#555] text-[9px] font-bold'>Singer</h5>
                      </div>
                    </div>
                    <span className='text-[#555] font-bold'>2:45</span>
                  </div>
                )
              })}
            </div>

          </div>



        </div>
      </div>
    </>
  )
}

export default Music 