import axios from 'axios'

const API_BASE_URL = '/api'
const USER_API = `${API_BASE_URL}/users`
const JOURNEY_API = `${API_BASE_URL}/journeys`

let authToken = localStorage.getItem('authToken')
let currentUser = localStorage.getItem('currentUser')

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
})

// Add token to requests
apiClient.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`
  }
  return config
})

export const authService = {
  register: async (username, password) => {
    try {
      const response = await axios.post(`${USER_API}/register`, {
        username,
        password
      })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Registration failed')
    }
  },

  login: async (username, password) => {
    try {
      const response = await axios.post(`${USER_API}/login?username=${username}&password=${password}`)
      if (response.status === 200) {
        authToken = username
        currentUser = username
        localStorage.setItem('authToken', username)
        localStorage.setItem('currentUser', username)
        return { success: true, user: username }
      }
    } catch (error) {
      throw new Error(error.response?.data || 'Invalid credentials')
    }
  },

  logout: () => {
    authToken = null
    currentUser = null
    localStorage.removeItem('authToken')
    localStorage.removeItem('currentUser')
  },

  getCurrentUser: () => currentUser,
  isAuthenticated: () => !!authToken
}

export const journeyService = {
  getAll: async () => {
    try {
      console.log('journeyService: Calling GET', JOURNEY_API)
      const response = await axios.get(JOURNEY_API)
      console.log('journeyService: Response:', response.data)
      return response.data
    } catch (error) {
      console.error('journeyService: Failed to fetch journeys:', error.message, error.response)
      return []
    }
  },

  getById: async (id) => {
    try {
      const response = await axios.get(`${JOURNEY_API}/${id}`)
      return response.data
    } catch (error) {
      throw new Error('Failed to fetch journey')
    }
  },

  create: async (journey) => {
    try {
      const response = await axios.post(JOURNEY_API, journey)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create journey')
    }
  },

  update: async (id, journey) => {
    try {
      const response = await axios.put(`${JOURNEY_API}/${id}`, journey)
      return response.data
    } catch (error) {
      throw new Error('Failed to update journey')
    }
  },

  delete: async (id) => {
    try {
      await axios.delete(`${JOURNEY_API}/${id}`)
      return true
    } catch (error) {
      throw new Error('Failed to delete journey')
    }
  },

  searchBySource: async (source) => {
    try {
      const response = await axios.get(`${JOURNEY_API}/source/${source}`)
      return response.data
    } catch (error) {
      console.error('Search failed:', error)
      return []
    }
  },

  searchByDestination: async (destination) => {
    try {
      const response = await axios.get(`${JOURNEY_API}/destination/${destination}`)
      return response.data
    } catch (error) {
      console.error('Search failed:', error)
      return []
    }
  }
}
