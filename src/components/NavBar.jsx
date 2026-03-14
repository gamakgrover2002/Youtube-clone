import React from 'react'
import { RxHamburgerMenu } from "react-icons/rx"
import { BsYoutube } from "react-icons/bs";
import { HiOutlineMicrophone } from "react-icons/hi2";
import { FaPlus } from "react-icons/fa6";
import { HiOutlineBell } from "react-icons/hi";
function NavBar() {
  return (
    <div className='flex justify-between items-center p-2 bg-[#0F0F0F] opacity-95 h-20 shadow-md px-4'>
            <div className='flex gap-5 items-center'>
            <div className='hover:cursor-pointer flex items-center justify-center w-10 h-10 rounded-full hover:bg-[#2A2B28]'>
            <RxHamburgerMenu className='text-white w-5 h-5' />
            </div>
            <div className='flex gap-0.5 items-center justify-center text-red-500'>
                <BsYoutube className='text-sm w-16.25 h-10' />
                <span className='text-white text-bold text-2xl '>Youtube <sup className='text-xs '>IN</sup></span>
            </div>
            </div>
            <div className='w-full max-w-175 flex gap-5 items-center justify-center'>
                <form className=' w-[75%] flex items-center justify-center'>
                        <div className='flex h-10 w-full items-center gap-2 bg-[#121212] border border-[#222222] rounded-full pl-4'>
                            <input className='w-[80%] text-white focus:outline-none' type='text' placeholder='Search'/>
                            <button className='w-[20%] bg-[#222222] text-white px-4 h-full rounded-r-full'>Search</button>
                        </div>

                </form>
                <button className='hover:cursor-pointer flex items-center bg-[#2A2B28] justify-center   rounded-full w-10 h-10 hover:bg-[#2A2B28]'>
                <HiOutlineMicrophone className='text-white ' />
                    </button>
                    </div>
                <div>

                </div>
            <div className='flex justify-between gap-5 items-center'>
                    <button className='bg-[#222222] text-white h-10 rounded-full flex gap-2 justify-center items-center px-5'><FaPlus /><span>Create</span></button>
                    <HiOutlineBell className="w-10 h-10 text-white" />
            </div>
            <div>
                
            </div>
    </div>
  )
}

export default NavBar