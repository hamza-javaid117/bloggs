import { Storage, Databases, ID, Query } from 'appwrite'
import client from './config'

const storage = new Storage(client)
const databases = new Databases(client)

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID
const BLOGS_COLLECTION_ID = import.meta.env.VITE_BLOGS_COLLECTION_ID
const BUCKET_ID = import.meta.env.VITE_BUCKET_ID

console.log('[Blogs Config]', { DATABASE_ID, BLOGS_COLLECTION_ID, BUCKET_ID })

const uploadCoverImage = async (file) => {
  try {
    const uploadedFile = await storage.createFile(BUCKET_ID, ID.unique(), file)
    const imageUrl = storage.getFileView(BUCKET_ID, uploadedFile.$id)

    return {
      fileId: uploadedFile.$id,
      imageUrl: imageUrl.href || imageUrl,
    }
  } catch (error) {
    console.error('Image upload failed:', error)
    throw error
  }
}

const createBlog = async ({ title, content, authorId, authorName = 'published', fileId }) => {
  try {
    const blog = await databases.createDocument(DATABASE_ID, BLOGS_COLLECTION_ID, ID.unique(), {
      title,
      content,
      fileId,
      authorName,

    })

    console.log('Blog created:', blog.$id)
    return blog
  } catch (error) {
    console.error('Create blog error:', error)
    throw error
  }
}

const listBlogs = async () => {
  try {
    const response = await databases.listDocuments(DATABASE_ID, BLOGS_COLLECTION_ID, [Query.orderDesc('$createdAt')])
    const blogs = response.documents.map((doc) => ({
      ...doc,
      coverImage: storage.getFileView(BUCKET_ID, doc.fileId).href || storage.getFileView(BUCKET_ID, doc.fileId),
    }))
    return blogs
  } catch (error) {
    console.error('Fetch blogs error:', error)
    throw error
  }
}

const getBlogById = async (id) => {
  try {
    const doc = await databases.getDocument(DATABASE_ID, BLOGS_COLLECTION_ID, id)
    const blog = {
      ...doc,
      coverImage: storage.getFileView(BUCKET_ID, doc.fileId).href || storage.getFileView(BUCKET_ID, doc.fileId),
    }
    return blog
  } catch (error) {
    console.error('Get blog error:', error)
    throw error
  }
}

const updateBlog = async ({ id, title, content, coverImage, fileId }) => {
  try {
    return await databases.updateDocument(DATABASE_ID, BLOGS_COLLECTION_ID, id, {
      title,
      content,
      fileId: fileId || '',
    })
  } catch (error) {
    console.error('Update blog error:', error)
    throw error
  }
}

const deleteBlog = async (blog) => {
  try {
    if (blog?.fileId) {
      const fileId = blog.fileId
      try {
        await storage.deleteFile(BUCKET_ID, fileId)
        console.log('Cover image deleted', fileId)
      } catch (imageError) {
        console.warn('Could not delete image file', imageError)
      }
    }

    await databases.deleteDocument(DATABASE_ID, BLOGS_COLLECTION_ID, blog.$id)
    console.log('Blog deleted', blog.$id)
    return true
  } catch (error) {
    console.error('Delete blog error:', error)
    throw error
  }
}

export { uploadCoverImage, createBlog, listBlogs, getBlogById, updateBlog, deleteBlog }
