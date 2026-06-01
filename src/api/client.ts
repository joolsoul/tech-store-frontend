import axios from 'axios'

const client = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

client.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

client.interceptors.response.use(
  (response) => response,
  (error) => {
    // Только если 401 И это НЕ auth-запрос — редиректим на логин
    if (
      error.response?.status === 401 &&
      !error.config?.url?.includes('/auth/')
    ) {
      // Не редиректим автоматически — просто очищаем токен
      // localStorage.removeItem('accessToken')
      // localStorage.removeItem('refreshToken')
      // window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default client