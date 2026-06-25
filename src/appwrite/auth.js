import { Account, ID } from 'appwrite'
import client from './config'

const account = new Account(client)

const getCurrentUser = async () => {
  try {
    const user = await account.get()
    console.log('[Auth] Active session found for user', user?.email || user?.$id)
    return { user, hasActiveSession: true }
  } catch (error) {
    console.log('[Auth] No active session found', error?.message || error)
    return { user: null, hasActiveSession: false }
  }
}

const clearExistingSession = async () => {
  try {
    const { hasActiveSession } = await getCurrentUser()
    if (!hasActiveSession) {
      console.log('[Auth] No active session to clear')
      return
    }

    console.log('[Auth] Clearing existing Appwrite session before continuing')
    await account.deleteSessions()
    console.log('[Auth] Existing session cleared')
  } catch (error) {
    console.warn('[Auth] Could not clear existing session', error?.message || error)
  }
}

const createAccount = async ({ email, password, name }) => {
  console.log('[Auth] Signup payload', { name, email })

  try {
    await clearExistingSession()

    const userId = ID.unique()
    console.log('[Auth] Creating Appwrite account...', { userId, email, name })

    const userAccount = await account.create(userId, email, password, name)
    console.log('[Auth] Account created in Appwrite', userAccount.$id)

    console.log('[Auth] Creating email/password session')
    const session = await account.createEmailPasswordSession(email, password)
    console.log('[Auth] Session created after signup', session.$id)

    return { user: userAccount, session, hasActiveSession: true }
  } catch (error) {
    console.error('[Auth] Signup error:', error)
    throw error
  }
}

const login = async ({ email, password }) => {
  console.log('[Auth] Login payload', { email, password: '***' })

  try {
    const { hasActiveSession, user: currentUser } = await getCurrentUser()

    if (hasActiveSession && currentUser) {
      console.log('[Auth] Login skipped because an active session already exists', currentUser)
      return { user: currentUser, session: null, hasActiveSession: true }
    }

    await clearExistingSession()

    console.log('[Auth] Creating email/password session')
    const session = await account.createEmailPasswordSession(email, password)
    console.log('[Auth] Login session created', session)

    const user = await account.get()
    console.log('[Auth] Logged in user', user)

    return { user, session, hasActiveSession: true }
  } catch (error) {
    console.error('[Auth] Login error', error)
    throw error
  }
}

const logout = async () => {
  try {
    console.log('[Auth] Deleting current session')
    await account.deleteSessions()
    console.log('[Auth] Current session deleted')
  } catch (error) {
    console.error('[Auth] Logout error', error)
    throw error
  }
}

export { account, createAccount, login, logout, getCurrentUser }
