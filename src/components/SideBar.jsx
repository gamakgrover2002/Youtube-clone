import React from 'react'
import { MdHomeFilled,MdOutlineSlowMotionVideo,MdSubscriptions,MdOutlineVideoLibrary,MdHistory,MdOutlineWatchLater} from "react-icons/md";


export default function SideBar() {
  const mainLinks = [{
    icon: <MdHomeFilled className='w-5 h-5 text-white'/>,
    text: "Home"
  },
  {
    icon:<MdOutlineSlowMotionVideo className='w-5 h-5 text-white'/>,
    text: "Shorts"
  },
  {
    icon:<MdSubscriptions className='w-5 h-5 text-white'/>,
    text: "Subscriptions"
  }
]
const secondaryLinks = [{
  icon:<MdOutlineVideoLibrary className='w-5 h-5 text-white'/>,
  text: "Library"
},
{
  icon:<MdHistory className='w-5 h-5 text-white'/>,
  text: "History"
},
{
  icon:<MdOutlineWatchLater className='w-5 h-5 text-white'/>,
  text: "Watch Later"
}]
return(
  <div className='w-60 h-screen bg-[#0F0F0F] opacity-95 shadow-md p-4'>
    <div className='flex flex-col gap-4'>
      {mainLinks.map((link,index)=>(
        <div key={index} className='flex items-center gap-4 text-white text-sm font-medium hover:bg-[#2A2B28] p-2 rounded-lg cursor-pointer'>
          {link.icon}
          <span>{link.text}</span>
        </div>
      ))}
    </div>
    <hr className='my-4 border-gray-700' />
    <div className='flex flex-col gap-4'>
      {secondaryLinks.map((link,index)=>(
        <div key={index} className='flex items-center gap-4 text-white text-sm font-medium hover:bg-[#2A2B28] p-2 rounded-lg cursor-pointer'>
          {link.icon}
          <span>{link.text}</span>
        </div>
      ))}
    </div>
  </div>
)
}