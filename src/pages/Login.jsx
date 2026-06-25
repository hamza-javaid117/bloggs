import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../appwrite/auth'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmedEmail = email.trim()

    if (!trimmedEmail || !password) {
      setMessage('Please fill in both email and password.')
      return
    }

    try {
      console.log('[Login] Submitting login', { email: trimmedEmail, password: '***' })
      const response = await login({ email: trimmedEmail, password })
      console.log('[Login] Login success', response)

      if (response?.user) {
        setMessage('Login successful!')
        navigate('/dashboard')
      } else {
        setMessage('Unable to log in. Please try again.')
      }
    } catch (error) {
      console.error('[Login] Login failed', error)
      setMessage(error?.message || 'Unable to log in. Please try again.')
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-100 p-4'>
      <div className='w-full max-w-md rounded-xl bg-white p-8 shadow-md'>
        <h1 className='mb-6 text-center text-2xl font-semibold'>Login</h1>

        <form className='space-y-4' onSubmit={handleSubmit}>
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
              className='w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 pr-20'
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

          <button
            type='submit'
            className='w-full rounded-md bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700'
          >
            Login
          </button>

          {message && <p className='text-sm text-center text-gray-600'>{message}</p>}

          <p className='text-center text-sm text-gray-600'>
            Don&apos;t have an account?{' '}
            <Link to='/signup' className='text-blue-600 hover:underline'>
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Login
