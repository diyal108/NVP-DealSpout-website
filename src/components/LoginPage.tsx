import React, { useState } from 'react';
import './LoginPage.css';

interface User {
  email: string;
  isPremium: boolean;
}

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const users = [
    { email: 'user888@gmail.com', password: 'password123', isPremium: false },
    { email: 'premium999@gmail.com', password: 'premium123', isPremium: true }
  ];

  const [isLogin, setIsLogin] = useState(true);
  const [isBusinessInfo, setIsBusinessInfo] = useState(false);
  const [email, setEmail] = useState('user888@gmail.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      const matchedUser = users.find(u => u.email === email && u.password === password);
      
      if (matchedUser) {
        setError('');
        onLogin({ email: matchedUser.email, isPremium: matchedUser.isPremium });
      } else {
        setError('Invalid email or password');
        setPassword('');
      }
    } else {
      // Handle Signup
      if (email && password && phoneNumber) {
        setError('');
        // For now, just simulate a successful signup by logging in
        onLogin({ email, isPremium: false });
      } else {
        setError('Please fill in all fields');
      }
    }
  };

  const toggleMode = (e: React.MouseEvent) => {
    e.preventDefault();
    const nextIsLogin = !isLogin;
    setIsLogin(nextIsLogin);
    setIsBusinessInfo(false);
    setError('');
    if (nextIsLogin) {
      setEmail('user888@gmail.com');
      setPassword('password123');
    } else {
      setEmail('');
      setPassword('');
    }
    setPhoneNumber('');
    setShowPassword(false);
  };

  const showBusinessInfo = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsBusinessInfo(true);
  };

  if (isBusinessInfo) {
    return (
      <div className="login-container">
        <div className="login-card business-card">
          <div className="login-header">
            <h1 className="logo-text">Partner With Us</h1>
            <p>We are committed to helping your business grow, increase visibility, and connect with more customers in meaningful ways.</p>
          </div>
          <div className="business-content">
            <p>Whether you're just starting out or expanding at scale, we have a solution tailored for you. Choose a plan that best fits your business needs and growth goals:</p>
            
            <div className="plan-item">
              <h4>Starter — R599/month</h4>
              <ul>
                <li>Business listing on the platform</li>
                <li>Ability to post basic specials</li>
                <li>1 branch included</li>
              </ul>
            </div>
            
            <div className="plan-divider"></div>
            
            <div className="plan-item">
              <h4>Growth — R1,999/month</h4>
              <ul>
                <li>Featured placement on the platform</li>
                <li>Access to an analytics dashboard</li>
                <li>Push notifications to reach customers directly</li>
                <li>Up to 5 branches</li>
              </ul>
            </div>
            
            <div className="plan-divider"></div>
            
            <div className="plan-item">
              <h4>Enterprise — From R8,999/month</h4>
              <ul>
                <li>Premium placement for maximum exposure</li>
                <li>Dedicated account manager</li>
                <li>Unlimited branches</li>
                <li>API access for integrations</li>
                <li>Custom pricing available for major chains</li>
              </ul>
            </div>

            <div className="contact-info-section">
              <h3>Contact Us</h3>
              <p>We'd love to hear from you and help you get started:</p>
              <ul>
                <li><strong>Email:</strong> dealsproutcapetown@gmail.com</li>
                <li><strong>Phone:</strong> +27 81 8181 8181</li>
                <li><strong>Location:</strong> Cape Town, South Africa</li>
              </ul>
            </div>
          </div>
          <button 
            className="login-button" 
            onClick={() => {
              setIsBusinessInfo(false);
              setIsLogin(true);
              setEmail('user888@gmail.com');
              setPassword('password123');
            }}
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <img src="/images/logo2.png" alt="DealSprout Logo" className="login-logo" />
          <h1 className="logo-text">DealSprout</h1>
          <p>
            {isLogin 
              ? 'Welcome back! Please login to your account.' 
              : 'Join DealSprout! Create your account below.'}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          {error && <div className="error-message">{error}</div>}
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </button>
            </div>
          </div>
          {!isLogin && (
            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter your phone number"
                required={!isLogin}
              />
            </div>
          )}
          <button type="submit" className="login-button">
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>
        <div className="login-footer">
          <p>
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <a href="#" onClick={toggleMode}>
              {isLogin ? 'Sign up' : 'Login'}
            </a>
          </p>
          <p className="business-inquiry">
            Are you a business? <a href="#" onClick={showBusinessInfo}>Get more info</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
