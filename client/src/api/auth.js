import axios from 'axios'

// ========================================
// AUTHENTICATION API FUNCTIONS
// ========================================
// These functions handle all authentication-related API calls
// to the backend server using Axios HTTP client

// Create axios instance with base configuration
const API = axios.create({
  baseURL: 'http://localhost:5000/api',  // Backend server URL
  withCredentials: true, // Allow cookies for future sessions
})

// ---------------- LOGIN FUNCTION ----------------
// Authenticates user with email and password
// Returns JWT token and user data on success
export const login = async (data) => {
  try {
    // POST request to /api/auth/login endpoint
    const res = await API.post('/auth/login', data)
    return res
  } catch (err) {
    // Log error for debugging and re-throw for component handling
    console.error('LOGIN ERROR:', err.response?.data || err.message)
    throw err
  }
}

// ---------------- REGISTER FUNCTION ----------------
// Creates new user account with business information
// Returns JWT token and user data on success
export const register = async (data) => {
  try {
    // POST request to /api/auth/register endpoint
    const res = await API.post('/auth/register', data)
    return res
  } catch (err) {
    // Log error for debugging and re-throw for component handling
    console.error('REGISTER ERROR:', err.response?.data || err.message)
    throw err
  }
}