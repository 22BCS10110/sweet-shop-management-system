import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'

const CustomerLogin = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [phone, setPhone] = useState('')
  const [name, setName] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      // For customer login, we'll use a simplified approach
      // In production, you might want to implement customer authentication
      // For now, we'll just store customer info in localStorage
      if (!phone || !name) {
        setError('Please enter both name and phone number')
        setLoading(false)
        return
      }

      // Store customer info (simplified - in production, verify with backend)
      localStorage.setItem('customerToken', 'customer_' + Date.now())
      localStorage.setItem('customerInfo', JSON.stringify({ name, phone }))
      
      // Redirect to customer dashboard or order page
      window.location.href = '/customer/dashboard'
    } catch (err) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>🍭 Sweet Shop</h1>
          <p>Customer Login</p>
        </div>
        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="form-input"
              required
            />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              className="form-input"
              required
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login as Customer'}
          </button>
          <div className="login-footer">
            <Link to="/admin/login" className="switch-link">
              Admin Login →
            </Link>
            <Link to="/" className="switch-link">
              ← Back to Home
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CustomerLogin

