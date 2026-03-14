import React from 'react'
import NavBar from '../components/NavBar'
import SideBar from '../components/SideBar'
function Home() {
  return (
    <div className='w-full h-screen bg-gray-100'>
        <NavBar />
        <SideBar />
    </div>
  )
}

export default Home