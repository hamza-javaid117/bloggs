import React from 'react'
import Profile from '../assets/profile.jpg'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-evenly h-[70px] w-full shadow-sm '>
      <h1 className="logo text-3xl text-center py-4 font-black ">
        BlogSphere
      </h1>

      <div className="links flex items-center gap-4 text-lg font-medium ">
        <a href="#" className='hover:text-blue-600'>Discover</a>
        <a href="#" className='hover:text-blue-600'>Writer</a>
        <a href="#" className='hover:text-blue-600'>Guidelines</a>
      </div>

      <div className="searchbar flex items-center ">
        <input type="text" placeholder='Search Anystory' className='border-2 border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-600 outline-none w-[500px] ' />
      </div>

      <div className="buttons flex items-center gap-5 ">
        <Link to={"/Signup"}>
        <button className='text-gray-700 hover:text-gray-900 hover:transition all duration-200 ease-out cursor-pointer'>Signin</button>
        </Link>
        <button className='w-[150px] h-[50px] text-white bg-blue-600 rounded-[10px] hover:bg-transparent border-2 border-blue-600 hover:transition-all duration-500 ease-in-out cursor-pointer hover:text-black '>Write a blog</button>
      </div>

      <div className="profilepic h-[50px] w-[50px] rounded-full overflow-hidden flex items-center mt-2">
        <img
          src={Profile}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  )
}

export default Navbar
