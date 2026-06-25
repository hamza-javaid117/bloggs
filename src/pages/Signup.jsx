import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { createAccount } from '../appwrite/auth'

const Signup = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmedPassword] = useState('')
  const [message, setMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    console.log('[Signup] Form submitted', { name: trimmedName, email: trimmedEmail, password: '***' })

    if (!trimmedName || !trimmedEmail || !password || !confirmPassword) {
      setMessage('Please fill in all fields.')
      return
    }

    if (password.length < 8) {
      setMessage('Password must be at least 8 characters long.')
      return
    }

    if (confirmPassword !== password) {
      setMessage('Passwords do not match.')
      return
    }

    try {
      const response = await createAccount({ name: trimmedName, email: trimmedEmail, password })
      console.log('[Signup] Appwrite signup response', response)

      if (response?.user) {
        setMessage('Account created successfully and you are logged in.')
        navigate('/dashboard')
      } else {
        setMessage('Unable to create account.')
      }
    } catch (error) {
      console.error('[Signup] Signup failed', error)
      setMessage(error?.message || 'Something went wrong while creating your account.')
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 p-4'>
      <div className='w-full max-w-md rounded-xl bg-white p-8 shadow-md'>
        <h1 className='mb-6 text-center text-2xl font-semibold'>Sign Up</h1>

        <form className='space-y-4' onSubmit={handleSubmit}>
          <input
            type='text'
            placeholder='Full Name'
            className='w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type='email'
            placeholder='Email'
            className='w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <div className='relative'>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder='Password'
              className='w-full rounded-md border border-gray-300 px-4 py-3 pr-20 focus:outline-none focus:ring-2 focus:ring-blue-500'
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type='button'
              className='absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600 hover:underline'
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <div className='relative'>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder='Confirm Password'
              className='w-full rounded-md border border-gray-300 px-4 py-3 pr-20 focus:outline-none focus:ring-2 focus:ring-blue-500'
              value={confirmPassword}
              onChange={(e) => setConfirmedPassword(e.target.value)}
              required
            />
            <button
              type='button'
              className='absolute right-3 top-1/2 -translate-y-1/2 text-sm text-blue-600 hover:underline'
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              {showConfirmPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <button
            type='submit'
            className='w-full rounded-md bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700'
          >
            Create Account
          </button>

          <p className='text-center text-sm text-gray-600'>
            Already have an account?{' '}
            <Link to='/login' className='text-blue-600 hover:underline'>
              Login
            </Link>
          </p>

          {message && <p className='text-sm text-center text-gray-600'>{message}</p>}
        </form>
      </div>
    </div>
  )
}

export default Signup