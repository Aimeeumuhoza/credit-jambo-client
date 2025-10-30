import { useState, useCallback } from 'react'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:4000'

export const clearAuth = () => {
  localStorage.removeItem('authToken')
  console.log('Auth cleared')
}

const useApi = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const request = useCallback(async (method: string, url: string, data?: any) => {
    setLoading(true)
    setError(null)

    try {
      const token = localStorage.getItem('authToken')
      console.log('=== API Request ===')
      console.log('URL:', url)
      console.log('Token:', token ? token.substring(0, 30) + '...' : 'No token')
      
      const response = await axios({
        method,
        url: `${API_BASE_URL}${url}`,
        data,
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      })

      // Save token if present in response - check all possible locations
      const newToken = 
        response.data.token || 
        response.data.accessToken || 
        response.data.data?.accessToken ||
        response.data.data?.token

      if (newToken) {
        console.log('💾 Saving token:', newToken.substring(0, 30) + '...')
        localStorage.setItem('authToken', newToken)
      }

      return response.data
    } catch (err: any) {
      
      // Handle 401 Unauthorized (invalid/expired token)
      if (err.response?.status === 401) {
        clearAuth()
        // window.location.href = '/login'
        setError('Session expired. Please login again.')
      } else {
        const errorMessage = err.response?.data?.message || err.message || 'An error occurred'
        setError(errorMessage)
      }
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { request, loading, error }
}

// Auth hooks
export const useRegister = () => {
  const { request, loading, error } = useApi()
  const register = useCallback(
    async (data: { email: string; name: string; phone: string; password: string }) => {
      const response = await request('POST', '/api/auth/register', data)
      return response
    },
    [request]
  )
  return { register, loading, error }
}

export const useLogin = () => {
  const { request, loading, error } = useApi()
  const login = useCallback(
    async (data: { email: string; password: string }) => {
      const response = await request('POST', '/api/auth/login', data)
      return response
    },
    [request]
  )
  return { login, loading, error }
}

export const useDeposit = () => {
  const { request, loading, error } = useApi()
  const deposit = useCallback(
    (data: { amount: number; paymentType: string }) =>
      request('POST', '/api/savings/deposit', data),
    [request]
  )
  return { deposit, loading, error }
}
export const useGetMyTransaction = () => {
  const { request, loading, error } = useApi()
  const getMyTransaction = useCallback(
    () => request('GET', '/api/savings/transactions'),
    [request]
  )
  return { getMyTransaction, loading, error }
}
export const useApplyLoan = () => {
  const { request, loading, error } = useApi()
  const applyLoan = useCallback(
    (data: { loanAmount: number; duration: number; purpose: string }) =>
      request('POST', '/api/loans/apply', data),
    [request]
  )
  return { applyLoan, loading, error }
}

export const useGetMyLoans = () => {
  const { request, loading, error } = useApi()
  const getMyLoans = useCallback(
    () => request('GET', '/api/loans/my-loans'),
    [request]
  )
  return { getMyLoans, loading, error }
}
export const usePayment = () => {
  const { request, loading, error } = useApi()
  const makePayment = useCallback(
    (data: { loanId: string; amount: number }) =>
      request('POST', '/api/payments', data),
    [request]
  )
  return { makePayment, loading, error }
}
export const useGetProfile = () => {
  const { request, loading, error } = useApi()
  const getProfile = useCallback(
    () => request('GET', '/api/users/profile'),
    [request]
  )
  return { getProfile, loading, error }
}
export const useUpdateProfile = () => {
  const { request, loading, error } = useApi()
  const updateProfile = useCallback(
    (data: { name?: string; email?: string; phone?: string }) => 
      request('PUT', '/api/users/profile', data),
    [request]
  )
  return { updateProfile, loading, error }
}
export default useApi