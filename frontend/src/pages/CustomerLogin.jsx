import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { customerAPI } from '../services/api'
import './Login.css'

const CustomerLogin = () => {
  const [activeTab, setActiveTab] = useState('login') // 'login' or 'register'
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
  // Login form state
  const [loginPhone, setLoginPhone] = useState('')
  const [loginName, setLoginName] = useState('')
  
  // Registration form state
  const [regName, setRegName] = useState('')
  const [regPhone, setRegPhone] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regAddress, setRegAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: ''
  })

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      if (!loginPhone || !loginName) {
        setError('Please enter both name and phone number')
        setLoading(false)
        return
      }

      const response = await customerAPI.login({
        phone: loginPhone,
        name: loginName
      })

      if (response.ok) {
        const data = await response.json()
        const customerData = data.data
        
        // Store customer info
        localStorage.setItem('customerToken', 'customer_' + Date.now())
        localStorage.setItem('customerInfo', JSON.stringify(customerData))
        
        // Redirect to customer dashboard
        window.location.href = '/customer/dashboard'
      } else {
        const errorData = await response.json()
        setError(errorData.message || 'Login failed. Please check your details.')
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      if (!regName || !regPhone) {
        setError('Name and phone number are required')
        setLoading(false)
        return
      }

      const registrationData = {
        name: regName.trim(),
        phone: regPhone.trim(),
        address: (regAddress.street || regAddress.city || regAddress.state || regAddress.zipCode) 
          ? regAddress 
          : undefined
      }

      // Only include email if provided and not empty
      if (regEmail && regEmail.trim()) {
        registrationData.email = regEmail.trim()
      }

      const response = await customerAPI.register(registrationData)

      if (response.ok) {
        const data = await response.json()
        const customerData = data.data
        
        setSuccess('Registration successful! Logging you in...')
        
        // Store customer info
        localStorage.setItem('customerToken', 'customer_' + Date.now())
        localStorage.setItem('customerInfo', JSON.stringify(customerData))
        
        // Redirect to customer dashboard after a short delay
        setTimeout(() => {
          window.location.href = '/customer/dashboard'
        }, 1000)
      } else {
        const errorData = await response.json()
        setError(errorData.message || 'Registration failed. Please try again.')
      }
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🍭 Sweet Shop</h1>
          <p>Customer Portal</p>
        </div>

        {/* Tabs */}
        <div className="tabs-container">
          <button
            className={`tab-button ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('login')
              setError('')
              setSuccess('')
            }}
          >
            Login
          </button>
          <button
            className={`tab-button ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('register')
              setError('')
              setSuccess('')
            }}
          >
            Register
          </button>
        </div>

        {/* Login Form */}
        {activeTab === 'login' && (
          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder="Enter your name"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                value={loginPhone}
                onChange={(e) => setLoginPhone(e.target.value)}
                placeholder="Enter phone number"
                className="form-input"
                required
              />
            </div>
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        )}

        {/* Registration Form */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegister} className="login-form">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="Enter your full name"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                placeholder="Enter phone number"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>Email (Optional)</label>
              <input
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="Enter your email"
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Street Address (Optional)</label>
              <input
                type="text"
                value={regAddress.street}
                onChange={(e) => setRegAddress({ ...regAddress, street: e.target.value })}
                placeholder="Street address"
                className="form-input"
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>City (Optional)</label>
                <input
                  type="text"
                  value={regAddress.city}
                  onChange={(e) => setRegAddress({ ...regAddress, city: e.target.value })}
                  placeholder="City"
                  className="form-input"
                />
              </div>
              <div className="form-group">
                <label>State (Optional)</label>
                <input
                  type="text"
                  value={regAddress.state}
                  onChange={(e) => setRegAddress({ ...regAddress, state: e.target.value })}
                  placeholder="State"
                  className="form-input"
                />
              </div>
            </div>
            <div className="form-group">
              <label>Zip Code (Optional)</label>
              <input
                type="text"
                value={regAddress.zipCode}
                onChange={(e) => setRegAddress({ ...regAddress, zipCode: e.target.value })}
                placeholder="Zip code"
                className="form-input"
              />
            </div>
            {error && <div className="error-message">{error}</div>}
            {success && <div className="success-message">{success}</div>}
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? 'Registering...' : 'Register'}
            </button>
          </form>
        )}

        <div className="login-footer">
          <Link to="/admin/login" className="switch-link">
            Admin Login →
          </Link>
          <Link to="/" className="switch-link">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CustomerLogin

