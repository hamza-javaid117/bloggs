import { Client } from 'appwrite'

const client = new Client()

const endpoint = import.meta.env.VITE_APPWRITE_ENDPOINT?.trim() || 'https://cloud.appwrite.io/v1'
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID?.trim() || import.meta.env.VITE_PROJECT_ID?.trim()

console.log('[Config] Appwrite env config', { endpoint, projectId })

if (!projectId) {
  console.error('[Config] Missing Appwrite project ID. Check your VITE_APPWRITE_PROJECT_ID value in .env')
}

client.setEndpoint(endpoint).setProject(projectId)

export default client

