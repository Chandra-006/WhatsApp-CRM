
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { login, register } from './api/auth'
import {
  saveBusinessDetails,
  saveIndustry,
  saveObjectives,
  sendOTP,
  verifyOTP
} from './api/onboarding'

// ========================================
// MAIN APPLICATION COMPONENT
// ========================================
// This is the root component that handles all routing and state management
// for the WhatsApp CRM application

// 🔥 PROTECTED ROUTE COMPONENT
// Wrapper component that checks for authentication token
// Redirects to login if user is not authenticated
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" />
}

// ========================================
// AUTHENTICATION COMPONENTS
// ========================================

// ---------------- LOGIN COMPONENT ----------------
// Handles user login with email and password
// Includes form validation and error handling
function Login() {
  // Form state for login credentials
  const [form, setForm] = useState({
    businessEmail: '',
    password: '',
  })

  const navigate = useNavigate()

  // Handle input field changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Handle form submission and API call
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      // Call login API and store token
      const res = await login(form)
      localStorage.setItem('token', res.data.token)

      // Redirect based on onboarding completion status
      if (res.data.user.onboardingComplete) {
        navigate('/dashboard')  // Go to dashboard if onboarding is complete
      } else {
        navigate('/onboarding') // Go to onboarding if not complete
      }
    } catch (err) {
      // Show error message to user
      alert(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                name="businessEmail"
                type="email"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                placeholder="Password"
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Sign in
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => navigate('/register')}
              className="text-blue-600 hover:text-blue-500 text-sm"
            >
              Don't have an account? Sign up
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ---------------- REGISTER COMPONENT ----------------
// Handles new user registration with business information
// Collects user details and creates new account
function Register() {
  // Form state for registration data
  const [form, setForm] = useState({
    fullName: '',
    businessEmail: '',
    whatsappNumber: '',
    companyName: '',
    password: '',
  })

  const navigate = useNavigate()

  // Handle input field changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Handle form submission and API call
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      // Call register API and store token
      const res = await register(form)
      localStorage.setItem('token', res.data.token)

      // Redirect to onboarding after successful registration
      navigate('/onboarding')
    } catch (err) {
      // Show error message to user
      alert(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Create your account
          </h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="businessEmail" className="block text-sm font-medium text-gray-700">Email</label>
              <input
                id="businessEmail"
                name="businessEmail"
                type="email"
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="whatsappNumber" className="block text-sm font-medium text-gray-700">WhatsApp Number</label>
              <input
                id="whatsappNumber"
                name="whatsappNumber"
                type="tel"
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Company Name</label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                onChange={handleChange}
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                onChange={handleChange}
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Create Account
            </button>
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="text-blue-600 hover:text-blue-500 text-sm"
            >
              Already have an account? Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ========================================
// ONBOARDING COMPONENT
// ========================================
// Multi-step onboarding process for new users
// Guides users through business setup and WhatsApp verification

// ---------------- ONBOARDING COMPONENT ----------------
// Handles the complete onboarding flow with multiple steps
function Onboarding() {
  // Current step in the onboarding process (1-4)
  const [step, setStep] = useState(1)

  // OTP input and verification states
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [verifyingOtp, setVerifyingOtp] = useState(false)

  // Complete form data for all onboarding steps
  const [form, setForm] = useState({
    fullName: '',
    businessEmail: '',
    whatsappNumber: '',
    companyName: '',
    numberOfEmployees: '',
    annualRevenue: '',
    industry: '',
    subCategory: '',
    objectives: [], // Array of selected business objectives
  })

  const navigate = useNavigate()

  // Handle input field changes for all form fields
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // STEP 1: Business Details
  // Save basic business information
  const handleStep1 = async (e) => {
    e.preventDefault()
    try {
      await saveBusinessDetails(form)
      setStep(2) // Move to next step
    } catch (err) {
      alert(err.response?.data?.message || 'Step 1 failed')
    }
  }

  // STEP 2: Industry Selection
  // Save industry and sub-category information
  const handleStep2 = async (e) => {
    e.preventDefault()
    try {
      await saveIndustry({
        industry: form.industry,
        subCategory: form.subCategory,
      })
      setStep(3) // Move to next step
    } catch (err) {
      alert(err.response?.data?.message || 'Step 2 failed')
    }
  }

  // STEP 3: Business Objectives
  // Allow users to select up to 3 business objectives
  const options = [
    'Generate Leads',
    'Send Offers',
    'Customer Support',
    'Recover Carts',
    'Increase Sales',
  ]

  // Toggle objective selection (max 3 allowed)
  const toggleObjective = (item) => {
    let updated = [...form.objectives]

    if (updated.includes(item)) {
      // Remove if already selected
      updated = updated.filter((i) => i !== item)
    } else {
      // Add if not selected (with limit check)
      if (updated.length >= 3) {
        alert('Max 3 allowed')
        return
      }
      updated.push(item)
    }

    setForm({ ...form, objectives: updated })
  }

  // Save selected objectives and move to final step
  const handleStep3 = async (e) => {
    e.preventDefault()
    try {
      await saveObjectives({ objectives: form.objectives })
      setStep(4) // Move to OTP verification step
    } catch (err) {
      alert(err.response?.data?.message || 'Step 3 failed')
    }
  }

  // STEP 4: OTP Verification
  // Send OTP to WhatsApp number for verification
  const handleSendOTP = async () => {
    try {
      const res = await sendOTP({ whatsappNumber: form.whatsappNumber })
      const returnedOtp = res.data?.otp

      setOtpSent(true)
      setOtp('') // clear any previous input
      alert(`OTP sent to ${form.whatsappNumber}. Use: ${returnedOtp}`)
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send OTP')
    }
  }

  // Verify entered OTP and complete onboarding
  const handleVerifyOTP = async (e) => {
    e.preventDefault()
    setVerifyingOtp(true)
    try {
      const res = await verifyOTP({
        otp,
        whatsappNumber: form.whatsappNumber
      })

      alert('WhatsApp number verified successfully! 🎉')
      navigate('/dashboard')
    } catch (err) {
      alert(err.response?.data?.message || 'Invalid OTP')
    } finally {
      setVerifyingOtp(false)
    }
  }

  const renderStep = () => {
    if (step === 1) {
      return (
        <form onSubmit={handleStep1} className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Business Details</h3>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="businessEmail" className="block text-sm font-medium text-gray-700">Business Email</label>
                <input
                  id="businessEmail"
                  name="businessEmail"
                  type="email"
                  required
                  value={form.businessEmail}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="whatsappNumber" className="block text-sm font-medium text-gray-700">WhatsApp Number</label>
                <input
                  id="whatsappNumber"
                  name="whatsappNumber"
                  type="tel"
                  required
                  value={form.whatsappNumber}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Company Name</label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  required
                  value={form.companyName}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="numberOfEmployees" className="block text-sm font-medium text-gray-700">Number of Employees</label>
                <select
                  id="numberOfEmployees"
                  name="numberOfEmployees"
                  value={form.numberOfEmployees}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="">Select...</option>
                  <option value="1-10">1-10</option>
                  <option value="11-50">11-50</option>
                  <option value="51-200">51-200</option>
                  <option value="201-1000">201-1000</option>
                  <option value="1000+">1000+</option>
                </select>
              </div>
              <div>
                <label htmlFor="annualRevenue" className="block text-sm font-medium text-gray-700">Annual Revenue</label>
                <select
                  id="annualRevenue"
                  name="annualRevenue"
                  value={form.annualRevenue}
                  onChange={handleChange}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                >
                  <option value="">Select...</option>
                  <option value="$0-$10K">$0-$10K</option>
                  <option value="$10K-$100K">$10K-$100K</option>
                  <option value="$100K-$1M">$100K-$1M</option>
                  <option value="$1M-$10M">$1M-$10M</option>
                  <option value="$10M+">$10M+</option>
                </select>
              </div>
            </div>
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Continue
            </button>
          </div>
        </form>
      )
    }

    if (step === 2) {
      return (
        <form onSubmit={handleStep2} className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Industry Information</h3>
            <div className="space-y-4">
              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-gray-700">Industry</label>
                <input
                  id="industry"
                  name="industry"
                  type="text"
                  required
                  value={form.industry}
                  onChange={handleChange}
                  placeholder="e.g., Technology, Healthcare, Retail"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
              <div>
                <label htmlFor="subCategory" className="block text-sm font-medium text-gray-700">Sub Category</label>
                <input
                  id="subCategory"
                  name="subCategory"
                  type="text"
                  required
                  value={form.subCategory}
                  onChange={handleChange}
                  placeholder="e.g., Software Development, Dental Care, E-commerce"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back
            </button>
            <button
              type="submit"
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Continue
            </button>
          </div>
        </form>
      )
    }

    if (step === 3) {
      return (
        <form onSubmit={handleStep3} className="space-y-6">
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Business Objectives</h3>
            <p className="text-sm text-gray-600 mb-4">Select up to 3 objectives for your WhatsApp CRM (selected: {form.objectives.length}/3)</p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {options.map((item) => (
                <label
                  key={item}
                  className={`relative flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50 ${
                    form.objectives.includes(item)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={form.objectives.includes(item)}
                    onChange={() => toggleObjective(item)}
                    className="sr-only"
                  />
                  <div className="flex items-center">
                    <div className={`w-4 h-4 border-2 rounded mr-3 ${
                      form.objectives.includes(item)
                        ? 'bg-blue-600 border-blue-600'
                        : 'border-gray-300'
                    }`}>
                      {form.objectives.includes(item) && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-sm font-medium ${
                      form.objectives.includes(item) ? 'text-blue-900' : 'text-gray-900'
                    }`}>
                      {item}
                    </span>
                  </div>
                </label>
              ))}
            </div>
          </div>
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={form.objectives.length === 0}
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Continue
            </button>
          </div>
        </form>
      )
    }

    return (
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">Verify WhatsApp Number</h3>
          <div className="space-y-4">
            <div>
              <label htmlFor="whatsappNumber" className="block text-sm font-medium text-gray-700">WhatsApp Number</label>
              <input
                id="whatsappNumber"
                name="whatsappNumber"
                type="tel"
                required
                value={form.whatsappNumber}
                onChange={handleChange}
                disabled={otpSent}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
          </div>
        </div>

        {!otpSent ? (
          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back
            </button>
            <button
              type="button"
              onClick={handleSendOTP}
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Send OTP
            </button>
          </div>
        ) : (
          <form onSubmit={handleVerifyOTP} className="space-y-4">
            <div>
              <label htmlFor="otp" className="block text-sm font-medium text-gray-700">Enter OTP</label>
              <input
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                required
                maxLength="6"
                disabled={verifyingOtp}
                className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm text-center text-lg tracking-widest disabled:bg-gray-50 disabled:text-gray-500"
              />
            </div>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(3)}
                disabled={verifyingOtp}
                className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
              >
                Back
              </button>
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={handleSendOTP}
                  disabled={verifyingOtp}
                  className="inline-flex justify-center py-2 px-4 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  Resend OTP
                </button>
                <button
                  type="submit"
                  disabled={verifyingOtp}
                  className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {verifyingOtp ? 'Verifying...' : 'Verify OTP'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Complete Your Setup</h2>
          <p className="mt-2 text-sm text-gray-600">Step {step} of 4</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {[1, 2, 3, 4].map((stepNum) => (
              <div
                key={stepNum}
                className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                  step >= stepNum
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {stepNum}
              </div>
            ))}
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((step - 1) / 3) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          {renderStep()}
        </div>
      </div>
    </div>
  )
}

// ========================================
// DASHBOARD & PLACEHOLDER COMPONENTS
// ========================================

// ---------------- DASHBOARD COMPONENT ----------------
// Main dashboard showing overview and navigation to different features
function Dashboard() {
  const navigate = useNavigate()

  // Handle user logout - clear token and redirect to login
  const handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {/* Header with title and logout button */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">WhatsApp CRM Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600">Manage your WhatsApp business communications</p>
          </div>
          <button
            onClick={handleLogout}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            Logout
          </button>
        </div>

        {/* Feature cards grid - responsive layout */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {/* WhatsApp Integration Card */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">📱</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">WhatsApp Integration</dt>
                    <dd className="text-lg font-medium text-gray-900">Connect your API</dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <button
                  onClick={() => navigate('/whatsapp/connect')}
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  Connect WhatsApp →
                </button>
              </div>
            </div>
          </div>

          {/* Inbox Card */}
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">💬</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Inbox</dt>
                    <dd className="text-lg font-medium text-gray-900">Customer conversations</dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <button
                  onClick={() => navigate('/inbox')}
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  Open Inbox →
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">📝</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Templates</dt>
                    <dd className="text-lg font-medium text-gray-900">Message templates</dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <button
                  onClick={() => navigate('/templates')}
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  Manage Templates →
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">📊</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Sequences</dt>
                    <dd className="text-lg font-medium text-gray-900">Automated campaigns</dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <button
                  onClick={() => navigate('/sequences')}
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  Create Sequences →
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">👥</span>
                  </div>
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">Contacts</dt>
                    <dd className="text-lg font-medium text-gray-900">Contact management</dd>
                  </dl>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 px-5 py-3">
              <div className="text-sm">
                <button
                  onClick={() => navigate('/contacts')}
                  className="font-medium text-blue-600 hover:text-blue-500"
                >
                  View Contacts →
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg">🎉</span>
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-lg font-medium text-gray-900">Welcome to WhatsApp CRM!</h3>
              <div className="mt-2 text-sm text-gray-600">
                <p>Your onboarding is complete. Start by connecting your WhatsApp Business API to begin sending messages and managing customer interactions.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ---------------- PLACEHOLDER PAGES ----------------
function WhatsAppConnect() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Connect WhatsApp Business API</h2>
          <p className="mt-2 text-sm text-gray-600">Choose how you want to connect your WhatsApp Business account</p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <div className="text-center py-12">
            <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl">📱</span>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">WhatsApp Connect</h3>
            <p className="text-gray-600 mb-6">WhatsApp Business API connection page - Coming soon!</p>
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              ← Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Inbox() {
  const [conversations, setConversations] = useState([])
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all') // all, unread, archived
  const navigate = useNavigate()

  // Fetch conversations on component mount
  useEffect(() => {
    fetchConversations()
  }, [])

  // Fetch messages when conversation is selected
  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation._id)
    }
  }, [selectedConversation])

  const fetchConversations = async () => {
    try {
      // Mock API call
      const mockConversations = [
        {
          _id: '1',
          contactName: 'John Doe',
          contactNumber: '+1234567890',
          lastMessage: 'Thank you for your help!',
          lastMessageTime: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
          unreadCount: 2,
          status: 'active',
          avatar: null
        },
        {
          _id: '2',
          contactName: 'Jane Smith',
          contactNumber: '+1987654321',
          lastMessage: 'When will the order arrive?',
          lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
          unreadCount: 0,
          status: 'active',
          avatar: null
        },
        {
          _id: '3',
          contactName: 'Bob Johnson',
          contactNumber: '+1555123456',
          lastMessage: 'Hello, I need assistance',
          lastMessageTime: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
          unreadCount: 1,
          status: 'archived',
          avatar: null
        }
      ]
      setConversations(mockConversations)
    } catch (err) {
      console.error('Failed to fetch conversations:', err)
    }
  }

  const fetchMessages = async (conversationId) => {
    try {
      // Mock API call
      const mockMessages = [
        {
          _id: '1',
          content: 'Hi, I need help with my order',
          sender: 'contact',
          timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
          status: 'delivered'
        },
        {
          _id: '2',
          content: 'Hello! I\'d be happy to help. Can you please provide your order number?',
          sender: 'business',
          timestamp: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
          status: 'sent'
        },
        {
          _id: '3',
          content: 'Sure, it\'s #12345',
          sender: 'contact',
          timestamp: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
          status: 'delivered'
        },
        {
          _id: '4',
          content: 'Thank you for your help!',
          sender: 'contact',
          timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          status: 'delivered'
        }
      ]
      setMessages(mockMessages)
    } catch (err) {
      console.error('Failed to fetch messages:', err)
    }
  }

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedConversation) return

    setLoading(true)
    try {
      // Mock API call
      const message = {
        _id: Date.now().toString(),
        content: newMessage,
        sender: 'business',
        timestamp: new Date().toISOString(),
        status: 'sending'
      }

      setMessages([...messages, message])
      setNewMessage('')

      // Simulate message sent
      setTimeout(() => {
        setMessages(prev => prev.map(m =>
          m._id === message._id ? { ...m, status: 'sent' } : m
        ))
      }, 1000)

      // Update conversation's last message
      setConversations(prev => prev.map(conv =>
        conv._id === selectedConversation._id
          ? { ...conv, lastMessage: newMessage, lastMessageTime: new Date().toISOString() }
          : conv
      ))

    } catch (err) {
      alert('Failed to send message')
    } finally {
      setLoading(false)
    }
  }

  const markAsRead = async (conversationId) => {
    try {
      // Mock API call
      setConversations(prev => prev.map(conv =>
        conv._id === conversationId ? { ...conv, unreadCount: 0 } : conv
      ))
    } catch (err) {
      console.error('Failed to mark as read:', err)
    }
  }

  const archiveConversation = async (conversationId) => {
    try {
      // Mock API call
      setConversations(prev => prev.map(conv =>
        conv._id === conversationId ? { ...conv, status: 'archived' } : conv
      ))
      if (selectedConversation && selectedConversation._id === conversationId) {
        setSelectedConversation(null)
        setMessages([])
      }
    } catch (err) {
      console.error('Failed to archive conversation:', err)
    }
  }

  const unarchiveConversation = async (conversationId) => {
    try {
      // Mock API call
      setConversations(prev => prev.map(conv =>
        conv._id === conversationId ? { ...conv, status: 'active' } : conv
      ))
    } catch (err) {
      console.error('Failed to unarchive conversation:', err)
    }
  }

  // Filter conversations
  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         conv.contactNumber.includes(searchTerm) ||
                         conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = filter === 'all' ||
                         (filter === 'unread' && conv.unreadCount > 0) ||
                         (filter === 'archived' && conv.status === 'archived')

    return matchesSearch && matchesFilter
  })

  const formatTime = (timestamp) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now - date

    if (diff < 1000 * 60) return 'Just now'
    if (diff < 1000 * 60 * 60) return `${Math.floor(diff / (1000 * 60))}m ago`
    if (diff < 1000 * 60 * 60 * 24) return `${Math.floor(diff / (1000 * 60 * 60))}h ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center py-6 px-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Inbox</h1>
            <p className="mt-1 text-sm text-gray-600">Manage your WhatsApp conversations</p>
          </div>
          <button
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            ← Back to Dashboard
          </button>
        </div>

        <div className="flex h-[calc(100vh-200px)]">
          {/* Conversations List */}
          <div className="w-1/3 bg-white border-r border-gray-200 flex flex-col">
            {/* Search and Filters */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex space-x-2 mb-4">
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1 text-sm rounded-md ${
                    filter === 'all' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('unread')}
                  className={`px-3 py-1 text-sm rounded-md ${
                    filter === 'unread' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  Unread
                </button>
                <button
                  onClick={() => setFilter('archived')}
                  className={`px-3 py-1 text-sm rounded-md ${
                    filter === 'archived' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  Archived
                </button>
              </div>
            </div>

            {/* Conversations */}
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="text-center py-12">
                  <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-4xl">💬</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No conversations</h3>
                  <p className="text-gray-600">Your conversations will appear here</p>
                </div>
              ) : (
                filteredConversations.map((conversation) => (
                  <div
                    key={conversation._id}
                    onClick={() => {
                      setSelectedConversation(conversation)
                      markAsRead(conversation._id)
                    }}
                    className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 ${
                      selectedConversation && selectedConversation._id === conversation._id ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">
                            {conversation.contactName.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {conversation.contactName}
                          </p>
                          <p className="text-xs text-gray-500">
                            {formatTime(conversation.lastMessageTime)}
                          </p>
                        </div>
                        <p className="text-sm text-gray-600 truncate">
                          {conversation.lastMessage}
                        </p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-gray-400">
                            {conversation.contactNumber}
                          </p>
                          {conversation.unreadCount > 0 && (
                            <span className="inline-flex items-center justify-center w-5 h-5 bg-blue-600 text-white text-xs rounded-full">
                              {conversation.unreadCount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Message Thread */}
          <div className="flex-1 flex flex-col">
            {selectedConversation ? (
              <>
                {/* Conversation Header */}
                <div className="bg-white border-b border-gray-200 p-4 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">
                        {selectedConversation.contactName.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">
                        {selectedConversation.contactName}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {selectedConversation.contactNumber}
                      </p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    {selectedConversation.status === 'active' ? (
                      <button
                        onClick={() => archiveConversation(selectedConversation._id)}
                        className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                      >
                        Archive
                      </button>
                    ) : (
                      <button
                        onClick={() => unarchiveConversation(selectedConversation._id)}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded text-white bg-green-600 hover:bg-green-700"
                      >
                        Unarchive
                      </button>
                    )}
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message._id}
                      className={`flex ${message.sender === 'business' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.sender === 'business'
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender === 'business' ? 'text-blue-200' : 'text-gray-500'
                        }`}>
                          {formatTime(message.timestamp)}
                          {message.sender === 'business' && (
                            <span className="ml-2">
                              {message.status === 'sending' && '⏳'}
                              {message.status === 'sent' && '✓'}
                              {message.status === 'delivered' && '✓✓'}
                              {message.status === 'read' && '✓✓'}
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="bg-white border-t border-gray-200 p-4">
                  <form onSubmit={sendMessage} className="flex space-x-2">
                    <input
                      type="text"
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      disabled={loading}
                    />
                    <button
                      type="submit"
                      disabled={loading || !newMessage.trim()}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                    >
                      {loading ? 'Sending...' : 'Send'}
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="text-center">
                  <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-4xl">💬</span>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-600">Choose a conversation from the list to view messages</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function Templates() {
  const [templates, setTemplates] = useState([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const navigate = useNavigate()

  // Template form state
  const [form, setForm] = useState({
    name: '',
    category: 'MARKETING',
    language: 'English',
    headerType: 'NONE',
    headerText: '',
    body: '',
    footer: '',
    buttons: [],
    variables: []
  })

  // Button form state
  const [buttonForm, setButtonForm] = useState({
    type: 'QUICK_REPLY',
    text: '',
    url: '',
    phoneNumber: '',
    couponCode: ''
  })

  // Fetch templates on component mount
  useEffect(() => {
    fetchTemplates()
  }, [])

  const fetchTemplates = async () => {
    try {
      // Mock API call - in real app, this would call the backend
      const mockTemplates = [
        {
          _id: '1',
          name: 'Welcome Message',
          category: 'MARKETING',
          status: 'APPROVED',
          body: 'Welcome to {{company}}! How can we help you today?',
          variables: ['company'],
          createdAt: new Date().toISOString()
        },
        {
          _id: '2',
          name: 'Order Confirmation',
          category: 'UTILITY',
          status: 'PENDING',
          body: 'Your order #{{order_id}} has been confirmed. Expected delivery: {{date}}',
          variables: ['order_id', 'date'],
          createdAt: new Date().toISOString()
        }
      ]
      setTemplates(mockTemplates)
    } catch (err) {
      console.error('Failed to fetch templates:', err)
    }
  }

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleButtonChange = (e) => {
    setButtonForm({ ...buttonForm, [e.target.name]: e.target.value })
  }

  const addButton = () => {
    if (form.buttons.length >= 3) {
      alert('Maximum 3 buttons allowed')
      return
    }
    if (!buttonForm.text.trim()) {
      alert('Button text is required')
      return
    }

    const newButton = { ...buttonForm }
    setForm({
      ...form,
      buttons: [...form.buttons, newButton]
    })
    setButtonForm({
      type: 'QUICK_REPLY',
      text: '',
      url: '',
      phoneNumber: '',
      couponCode: ''
    })
  }

  const removeButton = (index) => {
    setForm({
      ...form,
      buttons: form.buttons.filter((_, i) => i !== index)
    })
  }

  const createTemplate = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Extract variables from body text ({{variable}} format)
      const variableRegex = /\{\{(\w+)\}\}/g
      const variables = []
      let match
      while ((match = variableRegex.exec(form.body)) !== null) {
        if (!variables.includes(match[1])) {
          variables.push(match[1])
        }
      }

      const templateData = {
        ...form,
        variables,
        status: 'PENDING' // New templates start as pending
      }

      // Mock API call - in real app, this would call backend
      const newTemplate = {
        ...templateData,
        _id: Date.now().toString(),
        createdAt: new Date().toISOString()
      }

      setTemplates([...templates, newTemplate])
      setForm({
        name: '',
        category: 'MARKETING',
        language: 'English',
        headerType: 'NONE',
        headerText: '',
        body: '',
        footer: '',
        buttons: [],
        variables: []
      })
      setShowCreateForm(false)
      alert('Template created successfully!')
    } catch (err) {
      alert('Failed to create template')
    } finally {
      setLoading(false)
    }
  }

  const deleteTemplate = async (templateId) => {
    if (!confirm('Are you sure you want to delete this template?')) return

    try {
      // Mock API call
      setTemplates(templates.filter(t => t._id !== templateId))
      alert('Template deleted successfully!')
    } catch (err) {
      alert('Failed to delete template')
    }
  }

  const renderPreview = () => {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-sm">
        <div className="text-xs text-green-600 mb-2">WhatsApp Preview</div>
        <div className="bg-white rounded-lg shadow-sm p-3">
          {/* Header */}
          {form.headerType !== 'NONE' && (
            <div className="mb-2">
              {form.headerType === 'TEXT' && (
                <div className="font-semibold text-gray-900">{form.headerText}</div>
              )}
              {form.headerType === 'IMAGE' && (
                <div className="w-full h-20 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
                  📷 Image Header
                </div>
              )}
            </div>
          )}

          {/* Body */}
          <div className="text-sm text-gray-800 mb-2">
            {form.body.split(/(\{\{\w+\}\})/).map((part, index) => {
              if (part.match(/\{\{\w+\}\}/)) {
                return (
                  <span key={index} className="bg-blue-100 text-blue-800 px-1 rounded">
                    {part}
                  </span>
                )
              }
              return part
            })}
          </div>

          {/* Footer */}
          {form.footer && (
            <div className="text-xs text-gray-500 mb-2">{form.footer}</div>
          )}

          {/* Buttons */}
          {form.buttons.length > 0 && (
            <div className="space-y-1">
              {form.buttons.map((button, index) => (
                <button
                  key={index}
                  className="w-full text-left bg-green-600 text-white text-sm py-2 px-3 rounded hover:bg-green-700"
                >
                  {button.text}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Message Templates</h1>
            <p className="mt-1 text-sm text-gray-600">Create and manage WhatsApp message templates</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              ← Back to Dashboard
            </button>
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              {showCreateForm ? 'Cancel' : '+ Create Template'}
            </button>
          </div>
        </div>

        {/* Create Template Form */}
        {showCreateForm && (
          <div className="bg-white shadow rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Create New Template</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Form */}
              <div className="space-y-6">
                <form onSubmit={createTemplate} className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Template Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleInputChange}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g., Welcome Message"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Category</label>
                      <select
                        name="category"
                        value={form.category}
                        onChange={handleInputChange}
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="MARKETING">Marketing</option>
                        <option value="UTILITY">Utility</option>
                        <option value="AUTHENTICATION">Authentication</option>
                      </select>
                    </div>
                  </div>

                  {/* Header */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Header</label>
                    <select
                      name="headerType"
                      value={form.headerType}
                      onChange={handleInputChange}
                      className="mb-2 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="NONE">No Header</option>
                      <option value="TEXT">Text Header</option>
                      <option value="IMAGE">Image Header</option>
                    </select>
                    {form.headerType === 'TEXT' && (
                      <input
                        type="text"
                        name="headerText"
                        value={form.headerText}
                        onChange={handleInputChange}
                        className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Header text"
                      />
                    )}
                  </div>

                  {/* Body */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Body *</label>
                    <textarea
                      name="body"
                      required
                      value={form.body}
                      onChange={handleInputChange}
                      rows={4}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Message body with {{variables}}"
                    />
                    <p className="mt-1 text-sm text-gray-500">
                      Use {'{variable}'} for dynamic content. Variables found: {form.variables.join(', ')}
                    </p>
                  </div>

                  {/* Footer */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Footer</label>
                    <input
                      type="text"
                      name="footer"
                      value={form.footer}
                      onChange={handleInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Optional footer text"
                    />
                  </div>

                  {/* Buttons */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Buttons (Max 3)</label>

                    {/* Add Button Form */}
                    <div className="border border-gray-200 rounded-md p-4 mb-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-700">Button Type</label>
                          <select
                            name="type"
                            value={buttonForm.type}
                            onChange={handleButtonChange}
                            className="mt-1 block w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                          >
                            <option value="QUICK_REPLY">Quick Reply</option>
                            <option value="URL">URL</option>
                            <option value="PHONE_NUMBER">Phone Number</option>
                            <option value="COPY_CODE">Copy Code</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700">Button Text</label>
                          <input
                            type="text"
                            name="text"
                            value={buttonForm.text}
                            onChange={handleButtonChange}
                            className="mt-1 block w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                            placeholder="Button text"
                          />
                        </div>
                      </div>

                      {/* Conditional fields based on button type */}
                      {buttonForm.type === 'URL' && (
                        <div className="mb-4">
                          <label className="block text-xs font-medium text-gray-700">URL</label>
                          <input
                            type="url"
                            name="url"
                            value={buttonForm.url}
                            onChange={handleButtonChange}
                            className="mt-1 block w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                            placeholder="https://example.com"
                          />
                        </div>
                      )}

                      {buttonForm.type === 'PHONE_NUMBER' && (
                        <div className="mb-4">
                          <label className="block text-xs font-medium text-gray-700">Phone Number</label>
                          <input
                            type="tel"
                            name="phoneNumber"
                            value={buttonForm.phoneNumber}
                            onChange={handleButtonChange}
                            className="mt-1 block w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                            placeholder="+1234567890"
                          />
                        </div>
                      )}

                      {buttonForm.type === 'COPY_CODE' && (
                        <div className="mb-4">
                          <label className="block text-xs font-medium text-gray-700">Coupon Code</label>
                          <input
                            type="text"
                            name="couponCode"
                            value={buttonForm.couponCode}
                            onChange={handleButtonChange}
                            className="mt-1 block w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-blue-500 focus:border-blue-500"
                            placeholder="SAVE20"
                          />
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={addButton}
                        className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded text-white bg-green-600 hover:bg-green-700"
                      >
                        + Add Button
                      </button>
                    </div>

                    {/* Current Buttons */}
                    {form.buttons.length > 0 && (
                      <div className="space-y-2">
                        <h4 className="text-sm font-medium text-gray-700">Current Buttons:</h4>
                        {form.buttons.map((button, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 p-2 rounded">
                            <span className="text-sm">{button.type}: {button.text}</span>
                            <button
                              type="button"
                              onClick={() => removeButton(index)}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                    >
                      {loading ? 'Creating...' : 'Create Template'}
                    </button>
                  </div>
                </form>
              </div>

              {/* Preview */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Preview</h3>
                {renderPreview()}
              </div>
            </div>
          </div>
        )}

        {/* Templates List */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Your Templates</h3>

            {templates.length === 0 ? (
              <div className="text-center py-12">
                <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-4xl">📝</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No templates yet</h3>
                <p className="text-gray-600 mb-6">Create your first message template to get started</p>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  + Create Template
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {templates.map((template) => (
                  <div key={template._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-lg font-medium text-gray-900">{template.name}</h4>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            template.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                            template.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {template.status}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {template.category}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-2">{template.body}</p>
                        {template.variables.length > 0 && (
                          <p className="text-sm text-gray-500 mb-2">
                            Variables: {template.variables.join(', ')}
                          </p>
                        )}
                        <p className="text-xs text-gray-400">
                          Created: {new Date(template.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <button
                          onClick={() => setSelectedTemplate(template)}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                        >
                          View
                        </button>
                        <button
                          onClick={() => deleteTemplate(template._id)}
                          className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded text-white bg-red-600 hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function Sequences() {
  const [sequences, setSequences] = useState([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  // Sequence form state
  const [form, setForm] = useState({
    name: '',
    type: 'ONE_TIME',
    fromNumber: '',
    activateRetries: false,
    enableWhatsappSwapping: false,
    sendFirstImmediately: false,
    steps: [],
    recipientType: 'CONTACT_LIST',
    contactListIds: [],
    manualRecipients: [],
    scheduleType: 'IMMEDIATELY',
    scheduledAt: ''
  })

  // Step form state
  const [stepForm, setStepForm] = useState({
    templateId: '',
    templateName: '',
    day: 0,
    sendTime: '09:00',
    timezone: 'Asia/Kolkata',
    active: true
  })

  // Manual recipient form
  const [recipientForm, setRecipientForm] = useState({
    name: '',
    whatsappNumber: ''
  })

  // Available templates (mock data)
  const [availableTemplates] = useState([
    { _id: '1', name: 'Welcome Message', category: 'MARKETING' },
    { _id: '2', name: 'Order Confirmation', category: 'UTILITY' },
    { _id: '3', name: 'Follow-up Message', category: 'MARKETING' }
  ])

  // Fetch sequences on component mount
  useEffect(() => {
    fetchSequences()
  }, [])

  const fetchSequences = async () => {
    try {
      // Mock API call
      const mockSequences = [
        {
          _id: '1',
          name: 'Welcome Campaign',
          type: 'ONE_TIME',
          status: 'DRAFT',
          steps: [
            { templateName: 'Welcome Message', day: 0, sendTime: '09:00' },
            { templateName: 'Follow-up Message', day: 2, sendTime: '10:00' }
          ],
          createdAt: new Date().toISOString()
        }
      ]
      setSequences(mockSequences)
    } catch (err) {
      console.error('Failed to fetch sequences:', err)
    }
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({
      ...form,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleStepChange = (e) => {
    const { name, value, type, checked } = e.target
    setStepForm({
      ...stepForm,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleRecipientChange = (e) => {
    const { name, value } = e.target
    setRecipientForm({
      ...recipientForm,
      [name]: value
    })
  }

  const addStep = () => {
    if (!stepForm.templateId) {
      alert('Please select a template')
      return
    }

    const selectedTemplate = availableTemplates.find(t => t._id === stepForm.templateId)
    const newStep = {
      ...stepForm,
      templateName: selectedTemplate.name
    }

    setForm({
      ...form,
      steps: [...form.steps, newStep]
    })

    setStepForm({
      templateId: '',
      templateName: '',
      day: 0,
      sendTime: '09:00',
      timezone: 'Asia/Kolkata',
      active: true
    })
  }

  const removeStep = (index) => {
    setForm({
      ...form,
      steps: form.steps.filter((_, i) => i !== index)
    })
  }

  const addRecipient = () => {
    if (!recipientForm.name.trim() || !recipientForm.whatsappNumber.trim()) {
      alert('Name and WhatsApp number are required')
      return
    }

    setForm({
      ...form,
      manualRecipients: [...form.manualRecipients, { ...recipientForm }]
    })

    setRecipientForm({
      name: '',
      whatsappNumber: ''
    })
  }

  const removeRecipient = (index) => {
    setForm({
      ...form,
      manualRecipients: form.manualRecipients.filter((_, i) => i !== index)
    })
  }

  const nextStep = () => {
    if (currentStep === 1 && !form.name.trim()) {
      alert('Sequence name is required')
      return
    }
    if (currentStep === 2 && form.steps.length === 0) {
      alert('At least one step is required')
      return
    }
    if (currentStep === 3 && form.recipientType === 'MANUAL' && form.manualRecipients.length === 0) {
      alert('At least one recipient is required')
      return
    }

    setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    setCurrentStep(currentStep - 1)
  }

  const createSequence = async () => {
    setLoading(true)
    try {
      // Mock API call
      const newSequence = {
        ...form,
        _id: Date.now().toString(),
        status: 'DRAFT',
        createdAt: new Date().toISOString()
      }

      setSequences([...sequences, newSequence])

      // Reset form
      setForm({
        name: '',
        type: 'ONE_TIME',
        fromNumber: '',
        activateRetries: false,
        enableWhatsappSwapping: false,
        sendFirstImmediately: false,
        steps: [],
        recipientType: 'CONTACT_LIST',
        contactListIds: [],
        manualRecipients: [],
        scheduleType: 'IMMEDIATELY',
        scheduledAt: ''
      })

      setCurrentStep(1)
      setShowCreateForm(false)
      alert('Sequence created successfully!')
    } catch (err) {
      alert('Failed to create sequence')
    } finally {
      setLoading(false)
    }
  }

  const deleteSequence = async (sequenceId) => {
    if (!confirm('Are you sure you want to delete this sequence?')) return

    try {
      // Mock API call
      setSequences(sequences.filter(s => s._id !== sequenceId))
      alert('Sequence deleted successfully!')
    } catch (err) {
      alert('Failed to delete sequence')
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Sequence Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="e.g., Welcome Campaign"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Type</label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="ONE_TIME">One-time Campaign</option>
                    <option value="ONGOING">Ongoing Sequence</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-md font-medium text-gray-900 mb-3">Advanced Settings</h4>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="activateRetries"
                    checked={form.activateRetries}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">Activate retries for failed messages</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="enableWhatsappSwapping"
                    checked={form.enableWhatsappSwapping}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">Enable WhatsApp number swapping</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="sendFirstImmediately"
                    checked={form.sendFirstImmediately}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-700">Send first message immediately</span>
                </label>
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Select Templates & Define Delays</h3>

              {/* Add Step Form */}
              <div className="border border-gray-200 rounded-md p-4 mb-6">
                <h4 className="text-md font-medium text-gray-900 mb-3">Add Sequence Step</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Template</label>
                    <select
                      name="templateId"
                      value={stepForm.templateId}
                      onChange={handleStepChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Template</option>
                      {availableTemplates.map(template => (
                        <option key={template._id} value={template._id}>
                          {template.name} ({template.category})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Day</label>
                    <input
                      type="number"
                      name="day"
                      min="0"
                      value={stepForm.day}
                      onChange={handleStepChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Time</label>
                    <input
                      type="time"
                      name="sendTime"
                      value={stepForm.sendTime}
                      onChange={handleStepChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Timezone</label>
                    <select
                      name="timezone"
                      value={stepForm.timezone}
                      onChange={handleStepChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                      <option value="America/New_York">America/New_York (EST)</option>
                      <option value="Europe/London">Europe/London (GMT)</option>
                    </select>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={addStep}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                >
                  + Add Step
                </button>
              </div>

              {/* Current Steps */}
              {form.steps.length > 0 && (
                <div>
                  <h4 className="text-md font-medium text-gray-900 mb-3">Sequence Steps</h4>
                  <div className="space-y-3">
                    {form.steps.map((step, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-md">
                        <div>
                          <span className="font-medium">{step.templateName}</span>
                          <span className="text-sm text-gray-600 ml-2">
                            Day {step.day} at {step.sendTime} ({step.timezone})
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeStep(index)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Add Recipients</h3>

              {/* Recipient Type Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">Recipient Type</label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="recipientType"
                      value="CONTACT_LIST"
                      checked={form.recipientType === 'CONTACT_LIST'}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="ml-2 text-sm text-gray-700">Use Contact Lists</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="recipientType"
                      value="MANUAL"
                      checked={form.recipientType === 'MANUAL'}
                      onChange={handleInputChange}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="ml-2 text-sm text-gray-700">Manual Recipients</span>
                  </label>
                </div>
              </div>

              {form.recipientType === 'CONTACT_LIST' ? (
                <div>
                  <p className="text-sm text-gray-600">Contact list selection would be implemented here</p>
                </div>
              ) : (
                <div>
                  {/* Add Manual Recipient Form */}
                  <div className="border border-gray-200 rounded-md p-4 mb-6">
                    <h4 className="text-md font-medium text-gray-900 mb-3">Add Manual Recipient</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Name</label>
                        <input
                          type="text"
                          name="name"
                          value={recipientForm.name}
                          onChange={handleRecipientChange}
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Recipient name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">WhatsApp Number</label>
                        <input
                          type="tel"
                          name="whatsappNumber"
                          value={recipientForm.whatsappNumber}
                          onChange={handleRecipientChange}
                          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                          placeholder="+1234567890"
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={addRecipient}
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                    >
                      + Add Recipient
                    </button>
                  </div>

                  {/* Current Recipients */}
                  {form.manualRecipients.length > 0 && (
                    <div>
                      <h4 className="text-md font-medium text-gray-900 mb-3">Recipients ({form.manualRecipients.length})</h4>
                      <div className="space-y-2">
                        {form.manualRecipients.map((recipient, index) => (
                          <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-md">
                            <div>
                              <span className="font-medium">{recipient.name}</span>
                              <span className="text-sm text-gray-600 ml-2">{recipient.whatsappNumber}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeRecipient(index)}
                              className="text-red-600 hover:text-red-800 text-sm"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Schedule Sequence</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Schedule Type</label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="scheduleType"
                        value="IMMEDIATELY"
                        checked={form.scheduleType === 'IMMEDIATELY'}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                      />
                      <span className="ml-2 text-sm text-gray-700">Start immediately</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="scheduleType"
                        value="CUSTOM"
                        checked={form.scheduleType === 'CUSTOM'}
                        onChange={handleInputChange}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                      />
                      <span className="ml-2 text-sm text-gray-700">Schedule for later</span>
                    </label>
                  </div>
                </div>

                {form.scheduleType === 'CUSTOM' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Start Date & Time</label>
                    <input
                      type="datetime-local"
                      name="scheduledAt"
                      value={form.scheduledAt}
                      onChange={handleInputChange}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="text-md font-medium text-gray-900 mb-3">Sequence Summary</h4>
              <div className="space-y-2 text-sm">
                <p><strong>Name:</strong> {form.name}</p>
                <p><strong>Type:</strong> {form.type}</p>
                <p><strong>Steps:</strong> {form.steps.length}</p>
                <p><strong>Recipients:</strong> {form.recipientType === 'MANUAL' ? form.manualRecipients.length : 'Contact Lists'}</p>
                <p><strong>Schedule:</strong> {form.scheduleType === 'IMMEDIATELY' ? 'Start immediately' : `Scheduled for ${form.scheduledAt}`}</p>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Automated Sequences</h1>
            <p className="mt-1 text-sm text-gray-600">Create and manage automated message campaigns</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              ← Back to Dashboard
            </button>
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              {showCreateForm ? 'Cancel' : '+ Create Sequence'}
            </button>
          </div>
        </div>

        {/* Create Sequence Form */}
        {showCreateForm && (
          <div className="bg-white shadow rounded-lg p-6 mb-8">
            <div className="mb-8">
              {/* Progress Steps */}
              <div className="flex justify-between mb-4">
                {['Basic Info', 'Select Templates', 'Add Recipients', 'Schedule'].map((step, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                      currentStep > index ? 'bg-green-600 text-white' :
                      currentStep === index + 1 ? 'bg-blue-600 text-white' :
                      'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {index + 1}
                  </div>
                ))}
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentStep - 1) / 3) * 100}%` }}
                ></div>
              </div>
              <div className="text-center">
                <h2 className="text-xl font-semibold text-gray-900">
                  Step {currentStep}: {['Basic Info', 'Select Templates', 'Add Recipients', 'Schedule'][currentStep - 1]}
                </h2>
              </div>
            </div>

            {/* Step Content */}
            <div className="mb-8">
              {renderStepContent()}
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>

              {currentStep < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  Next
                </button>
              ) : (
                <button
                  type="button"
                  onClick={createSequence}
                  disabled={loading}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Sequence'}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Sequences List */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Your Sequences</h3>

            {sequences.length === 0 ? (
              <div className="text-center py-12">
                <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-4xl">📊</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No sequences yet</h3>
                <p className="text-gray-600 mb-6">Create your first automated sequence to get started</p>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  + Create Sequence
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {sequences.map((sequence) => (
                  <div key={sequence._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-lg font-medium text-gray-900">{sequence.name}</h4>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            sequence.status === 'DRAFT' ? 'bg-gray-100 text-gray-800' :
                            sequence.status === 'SCHEDULED' ? 'bg-blue-100 text-blue-800' :
                            sequence.status === 'RUNNING' ? 'bg-green-100 text-green-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {sequence.status}
                          </span>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            {sequence.type}
                          </span>
                        </div>
                        <div className="mb-2">
                          <p className="text-sm text-gray-600">
                            <strong>Steps:</strong> {sequence.steps.length}
                          </p>
                          {sequence.steps.map((step, index) => (
                            <p key={index} className="text-sm text-gray-500 ml-4">
                              • {step.templateName} - Day {step.day} at {step.sendTime}
                            </p>
                          ))}
                        </div>
                        <p className="text-xs text-gray-400">
                          Created: {new Date(sequence.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        <button
                          onClick={() => alert('View functionality would be implemented here')}
                          className="inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-sm font-medium rounded text-gray-700 bg-white hover:bg-gray-50"
                        >
                          View
                        </button>
                        <button
                          onClick={() => deleteSequence(sequence._id)}
                          className="inline-flex items-center px-3 py-1 border border-transparent text-sm font-medium rounded text-white bg-red-600 hover:bg-red-700"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function Contacts() {
  const [contacts, setContacts] = useState([])
  const [contactLists, setContactLists] = useState([])
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showListForm, setShowListForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()

  // Contact form state
  const [form, setForm] = useState({
    name: '',
    phoneNumber: '',
    email: '',
    location: '',
    tags: []
  })

  // Contact list form state
  const [listForm, setListForm] = useState({
    name: '',
    source: 'Manual'
  })

  // Tag input state
  const [tagInput, setTagInput] = useState('')

  // Fetch contacts and lists on component mount
  useEffect(() => {
    fetchContacts()
    fetchContactLists()
  }, [])

  const fetchContacts = async () => {
    try {
      // Mock API call
      const mockContacts = [
        {
          _id: '1',
          name: 'John Doe',
          phoneNumber: '+1234567890',
          email: 'john@example.com',
          location: 'New York',
          tags: ['customer', 'vip'],
          status: 'Online',
          createdAt: new Date().toISOString()
        },
        {
          _id: '2',
          name: 'Jane Smith',
          phoneNumber: '+1987654321',
          email: 'jane@example.com',
          location: 'California',
          tags: ['lead'],
          status: 'Offline',
          createdAt: new Date().toISOString()
        }
      ]
      setContacts(mockContacts)
    } catch (err) {
      console.error('Failed to fetch contacts:', err)
    }
  }

  const fetchContactLists = async () => {
    try {
      // Mock API call
      const mockLists = [
        {
          _id: '1',
          name: 'VIP Customers',
          source: 'Manual',
          contactCount: 5,
          createdAt: new Date().toISOString()
        }
      ]
      setContactLists(mockLists)
    } catch (err) {
      console.error('Failed to fetch contact lists:', err)
    }
  }

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleListChange = (e) => {
    setListForm({ ...listForm, [e.target.name]: e.target.value })
  }

  const addTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm({
        ...form,
        tags: [...form.tags, tagInput.trim()]
      })
      setTagInput('')
    }
  }

  const removeTag = (tagToRemove) => {
    setForm({
      ...form,
      tags: form.tags.filter(tag => tag !== tagToRemove)
    })
  }

  const createContact = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Mock API call
      const newContact = {
        ...form,
        _id: Date.now().toString(),
        status: 'Offline',
        createdAt: new Date().toISOString()
      }

      setContacts([...contacts, newContact])
      setForm({
        name: '',
        phoneNumber: '',
        email: '',
        location: '',
        tags: []
      })
      setShowCreateForm(false)
      alert('Contact created successfully!')
    } catch (err) {
      alert('Failed to create contact')
    } finally {
      setLoading(false)
    }
  }

  const createContactList = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Mock API call
      const newList = {
        ...listForm,
        _id: Date.now().toString(),
        contactCount: 0,
        createdAt: new Date().toISOString()
      }

      setContactLists([...contactLists, newList])
      setListForm({
        name: '',
        source: 'Manual'
      })
      setShowListForm(false)
      alert('Contact list created successfully!')
    } catch (err) {
      alert('Failed to create contact list')
    } finally {
      setLoading(false)
    }
  }

  const deleteContact = async (contactId) => {
    if (!confirm('Are you sure you want to delete this contact?')) return

    try {
      // Mock API call
      setContacts(contacts.filter(c => c._id !== contactId))
      alert('Contact deleted successfully!')
    } catch (err) {
      alert('Failed to delete contact')
    }
  }

  const deleteContactList = async (listId) => {
    if (!confirm('Are you sure you want to delete this contact list?')) return

    try {
      // Mock API call
      setContactLists(contactLists.filter(l => l._id !== listId))
      alert('Contact list deleted successfully!')
    } catch (err) {
      alert('Failed to delete contact list')
    }
  }

  // Filter contacts based on search term
  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    contact.phoneNumber.includes(searchTerm) ||
    contact.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Contacts</h1>
            <p className="mt-1 text-sm text-gray-600">Manage your WhatsApp contacts and contact lists</p>
          </div>
          <div className="flex space-x-3">
            <button
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              ← Back to Dashboard
            </button>
            <button
              onClick={() => setShowListForm(!showListForm)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              {showListForm ? 'Cancel' : '+ New List'}
            </button>
            <button
              onClick={() => setShowCreateForm(!showCreateForm)}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              {showCreateForm ? 'Cancel' : '+ Add Contact'}
            </button>
          </div>
        </div>

        {/* Create Contact Form */}
        {showCreateForm && (
          <div className="bg-white shadow rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Add New Contact</h2>

            <form onSubmit={createContact} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone Number *</label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    required
                    value={form.phoneNumber}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="+1234567890"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleInputChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="New York, USA"
                  />
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {form.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="ml-1 text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Add a tag"
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create Contact'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Create Contact List Form */}
        {showListForm && (
          <div className="bg-white shadow rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Create Contact List</h2>

            <form onSubmit={createContactList} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">List Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={listForm.name}
                    onChange={handleListChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="VIP Customers"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Source</label>
                  <select
                    name="source"
                    value={listForm.source}
                    onChange={handleListChange}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Manual">Manual</option>
                    <option value="Import">Import</option>
                    <option value="API">API</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                >
                  {loading ? 'Creating...' : 'Create List'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Contact Lists Section */}
        {contactLists.length > 0 && (
          <div className="bg-white shadow rounded-lg mb-8">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">Contact Lists</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {contactLists.map((list) => (
                  <div key={list._id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-lg font-medium text-gray-900">{list.name}</h4>
                      <button
                        onClick={() => deleteContactList(list._id)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{list.contactCount} contacts</p>
                    <p className="text-xs text-gray-400">Source: {list.source}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Contacts List */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Contacts ({filteredContacts.length})</h3>
              <div className="flex items-center space-x-4">
                <input
                  type="text"
                  placeholder="Search contacts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {filteredContacts.length === 0 ? (
              <div className="text-center py-12">
                <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-4xl">👥</span>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No contacts yet</h3>
                <p className="text-gray-600 mb-6">Add your first contact to get started</p>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                >
                  + Add Contact
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Contact
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Phone
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Location
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Tags
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredContacts.map((contact) => (
                      <tr key={contact._id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="flex-shrink-0 h-10 w-10">
                              <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                                <span className="text-sm font-medium text-gray-700">
                                  {contact.name.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{contact.name}</div>
                              <div className="text-sm text-gray-500">{contact.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {contact.phoneNumber}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {contact.location || '-'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex flex-wrap gap-1">
                            {contact.tags.map((tag, index) => (
                              <span
                                key={index}
                                className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            contact.status === 'Online' ? 'bg-green-100 text-green-800' :
                            contact.status === 'Away' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'
                          }`}>
                            {contact.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button
                            onClick={() => alert('Edit functionality would be implemented here')}
                            className="text-blue-600 hover:text-blue-900 mr-4"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteContact(contact._id)}
                            className="text-red-600 hover:text-red-900"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

// ---------------- MAIN APP COMPONENT ----------------
// Root component that handles all application routing
// Uses React Router for client-side navigation
export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public routes - accessible without authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes - require authentication */}
        <Route path="/onboarding" element={
          <ProtectedRoute>
            <Onboarding />
          </ProtectedRoute>
        } />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        {/* Feature routes - protected and mostly placeholder */}
        <Route path="/whatsapp/connect" element={
          <ProtectedRoute>
            <WhatsAppConnect />
          </ProtectedRoute>
        } />

        <Route path="/inbox" element={
          <ProtectedRoute>
            <Inbox />
          </ProtectedRoute>
        } />

        <Route path="/templates" element={
          <ProtectedRoute>
            <Templates />
          </ProtectedRoute>
        } />

        <Route path="/sequences" element={
          <ProtectedRoute>
            <Sequences />
          </ProtectedRoute>
        } />

        <Route path="/contacts" element={
          <ProtectedRoute>
            <Contacts />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/login" />} />

      </Routes>
    </BrowserRouter>
  )
}