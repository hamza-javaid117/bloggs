import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getBlogById } from '../appwrite/blogs'

const BlogView = () => {
  const { id } = useParams()
  const [blog, setBlog] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true)
        const data = await getBlogById(id)
        setBlog(data)
      } catch (err) {
        console.error('[BlogView] Fetch failed', err)
        setError('Unable to load this blog.')
      } finally {
        setLoading(false)
      }
    }

    fetchBlog()
  }, [id])

  if (loading) return <div className='min-h-screen bg-white px-4 py-16 text-center text-gray-500'>Loading article...</div>
  if (error) return <div className='min-h-screen bg-white px-4 py-16 text-center text-red-500'>{error}</div>
  if (!blog) return null

  return (
    <div className='min-h-screen bg-[#f8fafc] px-4 py-8 text-gray-800'>
      <div className='mx-auto max-w-5xl rounded-3xl bg-white p-6 shadow-[0_18px_50px_rgba(0,0,0,0.06)] md:p-10'>
        <Link to='/dashboard' className='mb-6 inline-block text-sm font-medium text-blue-600 hover:underline'>← Back to dashboard</Link>
        {blog.coverImage && <img src={blog.coverImage} alt={blog.title} className='mb-8 h-72 w-full rounded-2xl object-cover' />}
        <div className='mb-6'>
          <p className='text-sm font-semibold uppercase tracking-[0.3em] text-blue-600'>Featured Story</p>
          <h1 className='mt-3 text-4xl font-bold leading-tight'>{blog.title}</h1>
          <div className='mt-4 flex flex-wrap items-center gap-3 text-sm text-gray-500'>
            <span>By {blog.authorName || 'Unknown author'}</span>
            <span>•</span>
            <span>{new Date(blog.createdAt || blog.$createdAt).toLocaleDateString()}</span>
            <span>•</span>
            <span>{blog.status || 'published'}</span>
          </div>
        </div>
        <article className='prose prose-lg max-w-none prose-headings:font-semibold prose-a:text-blue-600' dangerouslySetInnerHTML={{ __html: blog.content }} />
      </div>
    </div>
  )
}

export default BlogView
