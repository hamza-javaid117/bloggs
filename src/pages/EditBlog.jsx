import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import RichTextEditor from '../components/RichTextEditor'
import { getBlogById, updateBlog, uploadCoverImage } from '../appwrite/blogs'

const EditBlog = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('<p>Start writing your story...</p>')
  const [coverImage, setCoverImage] = useState('')
  const [coverFile, setCoverFile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const blog = await getBlogById(id)
        setTitle(blog.title || '')
        setContent(blog.content || '<p>Start writing your story...</p>')
        setCoverImage(blog.coverImage || '')
      } catch (error) {
        console.error('[EditBlog] Load failed', error)
        setMessage('Unable to load this blog for editing.')
      } finally {
        setLoading(false)
      }
    }

    fetchBlog()
  }, [id])

  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setCoverFile(file)
    setCoverImage(URL.createObjectURL(file))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) {
      setMessage('Please add a title and content before saving.')
      return
    }

    setSaving(true)
    try {
      let uploadedImage = coverImage

      if (coverFile) {
        const imageResult = await uploadCoverImage(coverFile)
        uploadedImage = imageResult.imageUrl
      }

      await updateBlog({
        id,
        title: title.trim(),
        content,
        coverImage: uploadedImage,
      })

      setMessage('Blog updated successfully.')
      navigate('/dashboard')
    } catch (error) {
      console.error('[EditBlog] Update failed', error)
      setMessage('Unable to update the blog right now.')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className='min-h-screen bg-white px-4 py-16 text-center text-gray-500'>Loading blog...</div>

  return (
    <div className='min-h-screen bg-[#f7f8fb] px-4 py-8 text-gray-800'>
      <div className='mx-auto max-w-6xl rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:p-10'>
        <div className='mb-8 flex items-center justify-between'>
          <div>
            <p className='text-sm font-semibold uppercase tracking-[0.3em] text-blue-600'>Edit Story</p>
            <h1 className='mt-2 text-3xl font-bold'>Update your article</h1>
          </div>
          <button onClick={() => navigate('/dashboard')} className='rounded-full border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100'>Back to Dashboard</button>
        </div>

        <form onSubmit={handleSubmit} className='space-y-6'>
          <div>
            <label className='mb-2 block text-sm font-semibold text-gray-700'>Blog Title</label>
            <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} className='w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100' />
          </div>

          <div>
            <label className='mb-2 block text-sm font-semibold text-gray-700'>Cover Image</label>
            <input type='file' accept='image/*' onChange={handleImageChange} className='w-full rounded-xl border border-dashed border-gray-300 bg-gray-50 px-4 py-4 text-sm' />
            {coverImage && <img src={coverImage} alt='Cover preview' className='mt-4 h-56 w-full rounded-xl object-cover' />}
          </div>

          <div>
            <label className='mb-2 block text-sm font-semibold text-gray-700'>Content</label>
            <RichTextEditor value={content} onChange={setContent} />
          </div>

          <div className='flex flex-col gap-3 md:flex-row md:items-center md:justify-between'>
            <div className='text-sm text-gray-500'>{message}</div>
            <button type='submit' disabled={saving} className='rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:bg-blue-400'>
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditBlog
