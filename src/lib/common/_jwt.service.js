import apiRequest from './api.request'

export const $token = Object.freeze({
  get: () => localStorage.getItem('token'),
  set: token => {
    localStorage.setItem('token', token)
    httpHeader.set()
  },
  delete: () => {
    try {
      localStorage.removeItem('token')
      httpHeader.delete()
    } catch (error) {
      console.log('Token delete failed:', error)
    }
  },
  decode: token => {
    if (!token) return null
    try {
      const base64Url = token.split('.')[1]
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map(c => `%${`00${c.charCodeAt(0).toString(16)}`.slice(-2)}`)
          .join('')
      )
      return JSON.parse(jsonPayload)
    } catch (error) {
      console.error('Token decoding failed:', error)
      return null
    }
  },
  refresh: () => {
    setInterval(
      async () => {
        $token.set(
          await apiRequest('', 'POST', '/login/refreshToken', { params: {} })
        )
      },
      1000 * 60 * 60
    )
  },
  init: () => {
    if ($token.get()) {
      httpHeader.set()
      $token.refresh()
    } else {
      const path = window.location.pathname
      if (path !== '/auth') window.location.href = '/auth'
    }
  },
})
