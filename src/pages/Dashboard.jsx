import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../appwrite/auth'

const Dashboard = () => {
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      setMessage('You have been logged out.')
      navigate('/login')
    } catch (error) {
      console.error('Logout failed', error)
      setMessage('Unable to log out right now.')
    }
  }

  return (
    <div className='min-h-screen bg-gray-100 px-4 py-8'>
      <div className='mx-auto flex max-w-5xl flex-col items-center rounded-2xl bg-white p-8 shadow-md'>
        <h1 className='text-4xl font-bold text-gray-900'>Dashboard</h1>
        <p className='mt-4 text-center text-gray-600'>Welcome back! This is your simple blogging dashboard.</p>

        <div className='mt-8 flex flex-wrap justify-center gap-4'>
          <Link to='/create-blog'>
            <button className='rounded-md bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700'>
              Create New Post
            </button>
          </Link>
          <Link to='/'>
            <button className='rounded-md border border-blue-600 px-5 py-3 font-medium text-blue-600 hover:bg-blue-50'>
              Go Home
            </button>
          </Link>
          <button
            onClick={handleLogout}
            className='rounded-md border border-red-500 px-5 py-3 font-medium text-red-500 hover:bg-red-50'
          >
            Logout
          </button>
        </div>

        {message && <p className='mt-4 text-sm text-gray-600'>{message}</p>}
      </div>
    </div>
  )
}

export default Dashboard
