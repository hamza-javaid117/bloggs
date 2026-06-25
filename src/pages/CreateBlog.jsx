import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RichTextEditor from '../components/RichTextEditor'
import { getCurrentUser } from '../appwrite/auth'
import { uploadCoverImage, createBlog } from '../appwrite/blogs'

const CreateBlog = () => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('<p>Start writing your story...</p>')
  const [coverImage, setCoverImage] = useState('')
  const [coverFile, setCoverFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setCoverFile(file)
    setCoverImage(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!title.trim() || !content.trim() || !coverFile) {
      setMessage('Please add a title, content, and cover image.')
      return
    }

    setLoading(true)
    setMessage('')

    try {
      console.log('[CreateBlog] Publishing blog', { title, content: content.slice(0, 80) })

      const { user, hasActiveSession } = await getCurrentUser()
      if (!hasActiveSession || !user) {
        throw new Error('You must be logged in to publish a blog.')
      }

      const { imageUrl } = await uploadCoverImage(coverFile)
      const createdBlog = await createBlog({
        title: title.trim(),
        content,
        fileId:coverImage,
        authorId: user.$id,
        authorName: user.name || user.email,
        status: 'published',
      })

      console.log('[CreateBlog] Blog published', createdBlog)
      setMessage('Blog published successfully!')
      setTitle('')
      setContent('<p>Start writing your story...</p>')
      setCoverImage('')
      setCoverFile(null)
      navigate('/dashboard')
    } catch (error) {
      console.error('[CreateBlog] Publish failed', error)
      setMessage(error?.message || 'Unable to publish blog right now.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-[#f7f8fb] px-4 py-8 text-gray-800'>
      <div className='mx-auto max-w-6xl rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:p-10'>
        <div className='mb-8 flex items-center justify-between'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-[0.3em] text-blue-600'>Create New Story</p>
            <h1 className='mt-2 text-3xl font-bold'>Write your next article</h1>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className='rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'
          >
            Back to Dashboard
          </button>
        </div>

        <form onSubmit={handleSubmit} className='space-y-6'>
          <div>
            <label className='mb-2 block text-sm font-semibold text-gray-700'>Blog Title</label>
            <input
              type='text'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder='Enter a compelling title'
              className='w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100'
            />
          </div>

          <div>
            <label className='mb-2 block text-sm font-semibold text-gray-700'>Cover Image</label>
            <input
              type='file'
              accept='image/*'
              onChange={handleImageChange}
              className='w-full rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-4 text-sm'
            />
            {coverImage && (
              <img src={coverImage} alt='Preview' className='mt-4 h-56 w-full rounded-xl object-cover' />
            )}
          </div>

          <div>
            <label className='mb-2 block text-sm font-semibold text-gray-700'>Story Content</label>
            <RichTextEditor value={content} onChange={setContent} />
          </div>

          <div className='flex flex-col gap-3 md:flex-row md:items-center md:justify-between'>
            <div className='text-sm text-gray-500'>{message}</div>
            <button
              type='submit'
              disabled={loading}
              className='rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400'
            >
              {loading ? 'Publishing...' : 'Publish Blog'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateBlog
