import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='min-h-screen bg-gray-100 px-4 py-8'>
      <div className='mx-auto flex max-w-5xl flex-col items-center rounded-2xl bg-white p-8 shadow-md'>
        <h1 className='text-4xl font-bold text-gray-900'>Scriptly</h1>
        <h2 className='mt-4 text-2xl font-semibold text-gray-800'>Welcome to Scriptly Blogging Platform</h2>
        <p className='mt-3 text-center text-gray-600'>A simple place to create and explore blog posts.</p>

        <div className='mt-8 flex flex-wrap justify-center gap-4'>
          <Link to='/signup'>
            <button className='rounded-md bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700'>
              Sign Up
            </button>
          </Link>
          <Link to='/login'>
            <button className='rounded-md border border-blue-600 px-5 py-3 font-medium text-blue-600 hover:bg-blue-50'>
              Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home
