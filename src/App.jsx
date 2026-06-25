import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import CreateBlog from './pages/CreateBlog'
import BlogDashboard from './pages/BlogDashboard'
import BlogView from './pages/BlogView'
import EditBlog from './pages/EditBlog'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/dashboard' element={<BlogDashboard />} />
        <Route path='/create-blog' element={<CreateBlog />} />
        <Route path='/blog/:id' element={<BlogView />} />
        <Route path='/edit-blog/:id' element={<EditBlog />} />
        <Route path='/landing' element={<LandingPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App