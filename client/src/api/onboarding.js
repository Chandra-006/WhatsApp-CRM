import axios from 'axios'

// ========================================
// ONBOARDING API FUNCTIONS
// ========================================
// These functions handle all onboarding-related API calls
// Includes JWT token authentication and error handling

// Create axios instance for onboarding API calls
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
})

// 🔥 REQUEST INTERCEPTOR - Attach JWT Token
// Automatically adds Authorization header to all requests
API.interceptors.request.use(
  (req) => {
    // Get JWT token from localStorage
    const token = localStorage.getItem('token')

    console.log('TOKEN:', token) // Debug logging

    // Ensure headers object exists
    if (!req.headers) {
      req.headers = {}
    }

    // Add Bearer token to Authorization header
    if (token) {
      req.headers['Authorization'] = `Bearer ${token}`
    }

    return req
  },
  (error) => Promise.reject(error)
)

// 🔥 RESPONSE INTERCEPTOR - Global Error Handler
// Handles API errors globally for better debugging
API.interceptors.response.use(
  (res) => res, // Pass successful responses through
  (err) => {
    // Log API errors for debugging
    console.log('API ERROR:', err.response?.data || err.message)
    return Promise.reject(err)
  }
)

// ========================================
// ONBOARDING API FUNCTIONS
// ========================================

// Save business details (Step 1 of onboarding)
export const saveBusinessDetails = (data) =>
  API.post('/onboarding/business-details', data)

// Save industry and sub-category information (Step 2)
export const saveIndustry = (data) =>
  API.post('/onboarding/industry', data)

// Save business objectives (Step 3)
export const saveObjectives = (data) =>
  API.post('/onboarding/objectives', data)

// Send OTP to WhatsApp number for verification (Step 4)
export const sendOTP = (data) =>
  API.post('/onboarding/send-otp', data)

// Verify entered OTP code (Step 4 - Final)
export const verifyOTP = (data) =>
  API.post('/onboarding/verify-otp', data)