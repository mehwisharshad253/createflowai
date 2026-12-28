import axios from 'axios'

const TOKEN_KEY = 'creatorflow_token'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const getStoredToken = () => localStorage.getItem(TOKEN_KEY)
export const setStoredToken = (token) => {
  if (token) localStorage.setItem(TOKEN_KEY, token)
  else localStorage.removeItem(TOKEN_KEY)
}

// Health
export const getHealth = () => api.get('/health')

// Auth
export const registerUser = (payload) => api.post('/auth/register', payload)
export const loginUser = (payload) => api.post('/auth/login', payload)
export const getMe = () => api.get('/auth/me')
export const getDemoInfo = () => api.get('/auth/demo-info')
export const changePassword = (payload) => api.post('/auth/change-password', payload)

// Brand Voice
export const getBrandVoice = () => api.get('/brand-voice')
export const saveBrandVoice = (payload) => api.put('/brand-voice', payload)

// AI Generators
export const generateContent = (payload) => api.post('/generate/content', payload)
export const generateScript = (payload) => api.post('/generate/script', payload)
export const generateCaption = (payload) => api.post('/generate/caption', payload)
export const repurposeContent = (payload) => api.post('/generate/repurpose', payload)
export const generateCampaignKit = (payload) => api.post('/generate/campaign', payload)

// History & Pipeline
export const getDashboardStats = () => api.get('/history/stats')
export const getHistory = (params) => api.get('/history', { params })
export const createIdeaItem = (payload) => api.post('/history', payload)
export const updateHistoryItem = (id, payload) => api.patch(`/history/${id}`, payload)
export const deleteHistoryItem = (id) => api.delete(`/history/${id}`)

export default api
