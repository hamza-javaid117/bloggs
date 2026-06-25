import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { listBlogs, deleteBlog } from '../appwrite/blogs'

const BlogDashboard = () => {
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const fetchBlogs = async () => {
    try {
      setLoading(true)
      const data = await listBlogs()
      setBlogs(data)
    } catch (err) {
      console.error('[Dashboard] Fetch blogs failed', err)
      setError('Unable to load blogs right now.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBlogs()
  }, [])

  const handleDelete = async (blog) => {
    const confirmed = window.confirm('Are you sure you want to delete this blog?')
    if (!confirmed) return

    try {
      await deleteBlog(blog)
      setMessage('Blog deleted successfully.')
      fetchBlogs()
    } catch (err) {
      console.error('[Dashboard] Delete failed', err)
      setError('Unable to delete blog.')
    }
  }

  return (
    <div className='min-h-screen bg-[#f6f7fb] px-4 py-8 text-gray-800'>
      <div className='mx-auto max-w-7xl'>
        <div className='mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-[0.3em] text-blue-600'>Blog Dashboard</p>
            <h1 className='mt-2 text-3xl font-bold'>Manage your blog posts</h1>
          </div>
          <Link to='/create-blog'>
            <button className='rounded-full bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700'>
              + Create Blog
            </button>
          </Link>
        </div>

        {message && <div className='mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700'>{message}</div>}
        {error && <div className='mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700'>{error}</div>}

        {loading ? (
          <div className='rounded-2xl bg-white p-8 text-center text-gray-500 shadow-sm'>Loading blogs...</div>
        ) : blogs.length === 0 ? (
          <div className='rounded-2xl bg-white p-10 text-center text-gray-500 shadow-sm'>No blogs yet. Create your first post.</div>
        ) : (
          <div className='grid gap-6 md:grid-cols-2 xl:grid-cols-3'>
            {blogs.map((blog) => (
              <div key={blog.$id} className='overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm'>
                {blog.coverImage && <img src={blog.coverImage} alt={blog.title} className='h-44 w-full object-cover' />}
                <div className='p-5'>
                  <div className='mb-3 flex items-center justify-between'>
                    <span className='rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700'>
                      {blog.status || 'published'}
                    </span>
                    <span className='text-xs text-gray-400'>{new Date(blog.createdAt || blog.$createdAt).toLocaleDateString()}</span>
                  </div>
                  <h3 className='mb-2 text-xl font-semibold text-gray-900'>{blog.title}</h3>
                  <p className='mb-4 line-clamp-3 text-sm text-gray-600'>{blog.content?.replace(/<[^>]+>/g, '').slice(0, 140)}...</p>
                  <p className='mb-4 text-sm text-gray-500'>By {blog.authorName || 'Unknown author'}</p>
                  <div className='flex flex-wrap gap-2'>
                    <button onClick={() => navigate(`/blog/${blog.$id}`)} className='rounded-full border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50'>View</button>
                    <button onClick={() => navigate(`/edit-blog/${blog.$id}`)} className='rounded-full border border-blue-600 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50'>Edit</button>
                    <button onClick={() => handleDelete(blog)} className='rounded-full border border-red-500 px-3 py-2 text-sm font-medium text-red-500 hover:bg-red-50'>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default BlogDashboard
