import React, { useEffect, useState } from 'react'
import { RiNeteaseCloudMusicLine } from "react-icons/ri";
import { TfiControlBackward } from "react-icons/tfi";
import { IoMdLogOut } from "react-icons/io";
import { IoPlay } from "react-icons/io5";
import axios from 'axios';
import '../styles/index.css'


const API_BASE = import.meta.env.VITE_API_URL;


const handleLogout = async () => {
  try {
    const res = await axios.get(`${API_BASE}/api/auth/logout`, { withCredentials: true });
    sessionStorage.removeItem("mood");
    window.location.href = '/';
  } catch (err) {
    console.error("Logout failed:", err.message);
  }
};


const Music = () => {
  const [tracks, setTracks] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const moodData = JSON.parse(sessionStorage.getItem("mood"));
      const mood = moodData?.mood || "neutral";
      const res = await axios.get(`${API_BASE}/api/music?mood=${mood}`);
      const data = await res.data;
      console.log(data);
      setTracks(data.songs || []);
    }
    fetchData();
  }, []);


  const formatDuration = (ms) => {
    if (!ms) return "0:00";
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };




  return (
    <>
      <div className='w-full h-screen min-h-screen bg-[linear-gradient(-75deg,#E5DAC8_50%,#14181B_50%)]'>
        <div className='w-full flex items-center justify-between absolute top-o left-0 py-6 px-8 z-[999]'>
          <RiNeteaseCloudMusicLine className='text-white text-[25px]' />
          <h3 className='text-white'>MOOD<span className='text-[#898D8F]!'>TUNES</span></h3>
          <div className='flex gap-[10px]'>
            <TfiControlBackward onClick={() => {
              window.location = '/home';
                sessionStorage.removeItem("mood");
            }} />
            <IoMdLogOut onClick={handleLogout} />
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
              {tracks.map((t, idx) => {
                return (
                  <div key={idx} className='flex  justify-between items-center w-full cursor-pointer px-6 py-2'>
                    <div className='flex items-center gap-3'>
                      <span className='text-[#eee]'>{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}</span>
                      <img src={t.cover || "https://via.placeholder.com/50"}
                        className='w-[50px] h-[50px] object-cover rounded-xl'
                        alt="singer img"
                      />
                      <IoPlay className='text-[#555]' />
                      <div>
                        <h3 className='text-[#eee] text-[15px]'>{t.name}</h3>
                        <h5 className='text-[#555] text-[9px] font-bold'>{t.artist}</h5>
                      </div>
                    </div>
                    <span className='text-[#555] font-bold'>{formatDuration(t.Duration)}</span>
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