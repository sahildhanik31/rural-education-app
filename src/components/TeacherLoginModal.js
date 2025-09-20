import React, { useState, useEffect } from 'react';

const TeacherLoginModal = ({ 
  isOpen, 
  onClose, 
  onLoginSuccess, 
  currentLanguage = 'english' 
}) => {
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setLoginUser('');
      setLoginPass('');
      setLoginError('');
      setShowPassword(false);
      setIsLoading(false);
    }
  }, [isOpen]);

  // Handle keyboard events
  useEffect(() => {
    if (!isOpen) return;
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Enter') {
        handleLogin();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, loginUser, loginPass]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleLogin = async () => {
    if (!loginUser.trim() || !loginPass.trim()) {
      setLoginError(currentLanguage === 'punjabi' ? 'ਕਿਰਪਾ ਕਰਕੇ ਸਭੀ ਫੀਲਡ ਭਰੋ' : 'Please fill in all fields');
      return;
    }

    setIsLoading(true);
    setLoginError('');

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Demo credentials - replace with actual API call
    if (loginUser === 'teacher' && loginPass === 'password123') {
      try {
        localStorage.setItem('teacherAuth', 'true');
        onLoginSuccess();
        onClose();
      } catch (error) {
        setLoginError(currentLanguage === 'punjabi' ? 'ਲੌਗਇਨ ਵਿੱਚ ਸਮੱਸਿਆ' : 'Login failed');
      }
    } else {
      setLoginError(currentLanguage === 'punjabi' ? 'ਗਲਤ ਯੂਜ਼ਰਨੇਮ ਜਾਂ ਪਾਸਵਰਡ' : 'Invalid username or password');
    }

    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div>
      {/* Simple Full Screen Overlay - GUARANTEED CENTER */}
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          zIndex: 10000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          boxSizing: 'border-box'
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        {/* Modal Card - PERFECTLY CENTERED */}
        <div 
          style={{
            backgroundColor: 'white',
            borderRadius: '20px',
            width: '100%',
            maxWidth: '400px',
            maxHeight: '90vh',
            overflow: 'auto',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.5)',
            animation: 'slideUp 0.3s ease-out',
            position: 'relative'
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 0, 0, 0.1)',
              border: 'none',
              cursor: 'pointer',
              fontSize: '18px',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 1
            }}
          >
            ×
          </button>

          {/* Header */}
          <div 
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              padding: '40px 30px',
              textAlign: 'center',
              borderRadius: '20px 20px 0 0',
              color: 'white'
            }}
          >
            <div 
              style={{
                width: '80px',
                height: '80px',
                backgroundColor: 'white',
                borderRadius: '50%',
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px',
                boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
              }}
            >
              🎓
            </div>
            <h2 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
              {currentLanguage === 'punjabi' ? 'ਅਧਿਆਪਕ ਪੋਰਟਲ' : 'Teacher Portal'}
            </h2>
            <p style={{ margin: '10px 0 0', opacity: 0.9 }}>
              {currentLanguage === 'punjabi' ? 'ਸਿਕਿਊਰ ਐਕਸੈਸ' : 'Secure Access'}
            </p>
          </div>

          {/* Content */}
          <div style={{ padding: '40px 30px' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <h3 style={{ margin: '0 0 10px', fontSize: '28px', fontWeight: 'bold', color: '#333' }}>
                {currentLanguage === 'punjabi' ? 'ਵਾਪਸ ਆਉਣ ਦਾ ਸਵਾਗਤ' : 'Welcome Back'}
              </h3>
              <p style={{ margin: 0, color: '#666', fontSize: '16px' }}>
                {currentLanguage === 'punjabi' 
                  ? 'ਆਪਣੀ ਟੀਚਰ ਖਾਤਾ ਵਿੱਚ ਸਾਈਨ ਇਨ ਕਰੋ'
                  : 'Please sign in to your teacher account'
                }
              </p>
            </div>

            {/* Username Field */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>
                {currentLanguage === 'punjabi' ? 'ਯੂਜ਼ਰਨੇਮ' : 'Username'}
              </label>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                placeholder={currentLanguage === 'punjabi' ? 'ਆਪਣਾ ਯੂਜ਼ਰਨੇਮ ਦਾਖਲ ਕਰੋ' : 'Enter your username'}
                style={{
                  width: '100%',
                  padding: '15px',
                  border: '2px solid #e1e5e9',
                  borderRadius: '12px',
                  fontSize: '16px',
                  outline: 'none',
                  boxSizing: 'border-box',
                  backgroundColor: '#f8f9fa',
                  transition: 'all 0.3s ease'
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = '#667eea';
                  e.target.style.backgroundColor = 'white';
                  e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#e1e5e9';
                  e.target.style.backgroundColor = '#f8f9fa';
                  e.target.style.boxShadow = 'none';
                }}
                autoFocus
                disabled={isLoading}
              />
            </div>

            {/* Password Field */}
            <div style={{ marginBottom: '25px' }}>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '600', color: '#333' }}>
                {currentLanguage === 'punjabi' ? 'ਪਾਸਵਰਡ' : 'Password'}
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                  placeholder={currentLanguage === 'punjabi' ? 'ਆਪਣਾ ਪਾਸਵਰਡ ਦਾਖਲ ਕਰੋ' : 'Enter your password'}
                  style={{
                    width: '100%',
                    padding: '15px 50px 15px 15px',
                    border: '2px solid #e1e5e9',
                    borderRadius: '12px',
                    fontSize: '16px',
                    outline: 'none',
                    boxSizing: 'border-box',
                    backgroundColor: '#f8f9fa',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#667eea';
                    e.target.style.backgroundColor = 'white';
                    e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#e1e5e9';
                    e.target.style.backgroundColor = '#f8f9fa';
                    e.target.style.boxShadow = 'none';
                  }}
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '15px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '20px',
                    color: '#666'
                  }}
                  disabled={isLoading}
                >
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {loginError && (
              <div style={{
                backgroundColor: '#fee',
                border: '2px solid #fcc',
                borderRadius: '12px',
                padding: '15px',
                marginBottom: '25px',
                color: '#c33',
                textAlign: 'center',
                fontSize: '14px',
                fontWeight: '500'
              }}>
                ⚠ {loginError}
              </div>
            )}

            {/* Login Button */}
            <button
              onClick={handleLogin}
              disabled={isLoading}
              style={{
                width: '100%',
                padding: '18px',
                background: isLoading 
                  ? 'linear-gradient(135deg, #ccc 0%, #999 100%)'
                  : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '18px',
                fontWeight: 'bold',
                cursor: isLoading ? 'not-allowed' : 'pointer',
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s ease',
                marginBottom: '25px'
              }}
              onMouseOver={(e) => {
                if (!isLoading) {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(102, 126, 234, 0.6)';
                }
              }}
              onMouseOut={(e) => {
                if (!isLoading) {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                }
              }}
            >
              {isLoading ? (
                <span>🔄 {currentLanguage === 'punjabi' ? 'ਸਾਈਨ ਇਨ ਹੋ ਰਿਹਾ ਹੈ...' : 'Signing In...'}</span>
              ) : (
                <span>🔓 {currentLanguage === 'punjabi' ? 'ਸਾਈਨ ਇਨ' : 'Sign In'}</span>
              )}
            </button>

            {/* Footer Links */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              fontSize: '14px'
            }}>
              <button 
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#667eea',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  fontWeight: '500'
                }}
                onClick={() => alert(currentLanguage === 'punjabi' ? 'ਸਪੋਰਟ ਨਾਲ ਸੰਪਰਕ ਕਰੋ' : 'Contact support for help')}
              >
                {currentLanguage === 'punjabi' ? 'ਪਾਸਵਰਡ ਭੁੱਲ ਗਏ?' : 'Forgot Password?'}
              </button>
              <div style={{
                backgroundColor: '#fff3cd',
                color: '#856404',
                padding: '5px 10px',
                borderRadius: '15px',
                fontSize: '12px',
                border: '1px solid #ffeaa7'
              }}>
                💡 {currentLanguage === 'punjabi' ? 'teacher/password123' : 'teacher/password123'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animation */}
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default TeacherLoginModal;