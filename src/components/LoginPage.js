import React, { useState, useEffect } from 'react';

function LoginPage(props) {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [sentOtp, setSentOtp] = useState('');
  const [step, setStep] = useState('email');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [otpTimer, setOtpTimer] = useState(0);

  const GOOGLE_CLIENT_ID = "399103437929-8pdbnes7kefb9d0snqdniu6v9uie899t.apps.googleusercontent.com";

  // EmailJS configuration
  const EMAIL_SERVICE_ID = 'gmail_service';
  const EMAIL_TEMPLATE_ID = 'template_7s7h0jk';
  const EMAIL_PUBLIC_KEY = 'ATCiOqP42-xNFfjcP';

  // Load EmailJS
  useEffect(() => {
    if (!window.emailjs) {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js';
      script.onload = () => window.emailjs.init(EMAIL_PUBLIC_KEY);
      document.head.appendChild(script);
    } else {
      window.emailjs.init(EMAIL_PUBLIC_KEY);
    }

    // Google login setup
    const initializeGoogleAuth = () => {
      if (window.google && window.google.accounts) {
        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleGoogleCallback,
          auto_select: false,
          cancel_on_tap_outside: true
        });
        const googleDiv = document.getElementById("googleSignInDiv");
        if (googleDiv) {
          window.google.accounts.id.renderButton(googleDiv, {
            theme: "outline",
            size: "large",
            width: "100%",
            text: "continue_with",
            shape: "rectangular"
          });
        }
      }
    };

    if (window.google) {
      initializeGoogleAuth();
    } else {
      const checkGoogle = setInterval(() => {
        if (window.google) {
          clearInterval(checkGoogle);
          initializeGoogleAuth();
        }
      }, 100);
      setTimeout(() => clearInterval(checkGoogle), 10000);
    }
  }, []);

  // OTP Timer
  useEffect(() => {
    if (otpTimer > 0) {
      const timer = setTimeout(() => setOtpTimer(otpTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [otpTimer]);

  const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

  const sendOTPEmail = async (email, otpCode) => {
    const templateParams = {
      to_email: email,
      otp_code: otpCode,
      from_name: 'DigitalShiksha Platform'
    };

    const result = await window.emailjs.send(
      EMAIL_SERVICE_ID,
      EMAIL_TEMPLATE_ID,
      templateParams,
      EMAIL_PUBLIC_KEY
    );

    return result.status === 200;
  };

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsLoading(true);
    try {
      const otpCode = generateOTP();
      const emailSent = await sendOTPEmail(email, otpCode);

      if (emailSent) {
        setSentOtp(otpCode);
        setStep('otp');
        setOtpTimer(300); // 5 minutes
      } else {
        setError('Failed to send OTP. Please try again.');
      }
    } catch (error) {
      console.error('Error sending OTP:', error);
      setError('Unable to send OTP. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleOTPVerification = async (e) => {
    e.preventDefault();
    setError('');

    if (otp !== sentOtp) {
      setError('Invalid OTP code. Please try again.');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const userRole = email.includes('teacher') ||
      email.includes('admin') ||
      email.endsWith('@school.edu') ? 'teacher' : 'student';

    props.onLogin(userRole, {
      email: email,
      name: email.split('@')[0],
      verified: true
    });
  };

  const handleResendOTP = async () => {
    if (otpTimer > 0) return;

    setIsLoading(true);
    setError('');

    try {
      const otpCode = generateOTP();
      const emailSent = await sendOTPEmail(email, otpCode);

      if (emailSent) {
        setSentOtp(otpCode);
        setOtpTimer(300);
      } else {
        setError('Failed to resend OTP. Please try again.');
      }
    } catch (error) {
      setError('Unable to resend OTP. Please try again later.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleCallback = (response) => {
    try {
      const responsePayload = decodeJwtResponse(response.credential);
      const userRole = responsePayload.email.includes('teacher') ||
        responsePayload.email.includes('admin') ||
        responsePayload.email.endsWith('@school.edu') ? 'teacher' : 'student';

      props.onLogin(userRole, {
        name: responsePayload.name,
        email: responsePayload.email,
        picture: responsePayload.picture
      });
    } catch (error) {
      setError('Google login failed. Please try again.');
    }
  };

  const decodeJwtResponse = (token) => {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  };

  const handleDemoLogin = (role) => props.onLogin(role);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f3f4f6', padding: '20px' }}>
      <div style={{ width: '100%', maxWidth: '420px', backgroundColor: 'white', borderRadius: '24px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)', padding: '48px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <div style={{ width: '88px', height: '88px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto', boxShadow: '0 8px 32px rgba(102, 126, 234, 0.37)' }}>
            <span style={{ fontSize: '40px' }}>📚</span>
          </div>
          <h1 style={{ fontSize: '32px', fontWeight: '700', color: '#1f2937', margin: '0 0 8px 0', letterSpacing: '-0.025em' }}>Welcome to DigitalShiksha</h1>
          <p style={{ color: '#6b7280', margin: '0', fontSize: '16px', fontWeight: '500', marginBottom: '32px' }}>Digital Learning Platform</p>
        </div>

        {/* Google Sign-In */}
        <div style={{ marginBottom: '8px' }}>
          <div id="googleSignInDiv" style={{ display: 'flex', justifyContent: 'center', width: '100%' }}></div>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <p style={{ color: '#9ca3af', margin: '0', fontSize: '14px', lineHeight: '1.5' }}>Sign in to continue</p>
        </div>

        {/* OR Divider */}
        <div style={{ position: 'relative', marginBottom: '32px', textAlign: 'center' }}>
          <div style={{ position: 'absolute', top: '50%', left: '0', right: '0', height: '1px', backgroundColor: '#e5e7eb' }}></div>
          <div style={{ position: 'relative', display: 'inline-block', backgroundColor: 'white', padding: '0 16px', color: '#9ca3af', fontSize: '14px', fontWeight: '500' }}>OR</div>
        </div>

        {/* Error Message */}
        {error && (
          <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '12px 16px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px' }}>
            {error}
          </div>
        )}

        {/* Email Step */}
        {step === 'email' && (
          <form onSubmit={handleEmailSubmit}>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px', textAlign: 'center' }}>Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email address" disabled={isLoading} style={{ width: '100%', padding: '14px 16px', border: '1px solid #d1d5db', borderRadius: '12px', fontSize: '16px', backgroundColor: '#f9fafb' }} />
            </div>
            <button type="submit" disabled={isLoading} style={{ width: '100%', backgroundColor: isLoading ? '#9ca3af' : '#1e40af', color: 'white', padding: '16px 24px', borderRadius: '12px', border: 'none', fontSize: '16px', fontWeight: '600', cursor: isLoading ? 'not-allowed' : 'pointer' }}>
              {isLoading ? 'Sending OTP...' : 'Send OTP'}
            </button>
          </form>
        )}

        {/* OTP Step */}
        {step === 'otp' && (
          <div>
            <p style={{ textAlign: 'center', marginBottom: '16px' }}>OTP sent to <b>{email}</b></p>
            <form onSubmit={handleOTPVerification}>
              <input type="text" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))} placeholder="000000" maxLength="6" style={{ width: '100%', padding: '16px', border: '1px solid #d1d5db', borderRadius: '12px', fontSize: '24px', textAlign: 'center', letterSpacing: '8px', marginBottom: '16px' }} />
              <button type="submit" disabled={isLoading || otp.length !== 6} style={{ width: '100%', backgroundColor: (isLoading || otp.length !== 6) ? '#9ca3af' : '#10b981', color: 'white', padding: '16px 24px', borderRadius: '12px', border: 'none', fontSize: '16px', fontWeight: '600', cursor: (isLoading || otp.length !== 6) ? 'not-allowed' : 'pointer' }}>
                {isLoading ? 'Verifying...' : 'Verify OTP'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              {otpTimer > 0 ? (
                <p>Resend OTP in {Math.floor(otpTimer / 60)}:{(otpTimer % 60).toString().padStart(2, '0')}</p>
              ) : (
                <button onClick={handleResendOTP} disabled={isLoading} style={{ background: 'none', border: 'none', color: '#3b82f6', cursor: 'pointer', textDecoration: 'underline', marginRight: '16px' }}>
                  Resend OTP
                </button>
              )}

              {/* Back Button */}
              <button onClick={() => { setStep('email'); setOtp(''); setSentOtp(''); setOtpTimer(0); }} style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', textDecoration: 'underline' }}>
                Change Email
              </button>
            </div>
          </div>
        )}

        {/* Demo Login Section */}
        <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '24px' }}>
          <p style={{ textAlign: 'center', fontSize: '14px', color: '#6b7280', marginBottom: '16px', fontWeight: '500' }}>Quick Demo Login</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <button onClick={() => handleDemoLogin('student')} style={{ backgroundColor: '#10b981', color: 'white', padding: '10px 16px', borderRadius: '8px', border: 'none', fontSize: '13px', fontWeight: '600' }}>Demo Student</button>
            <button onClick={() => handleDemoLogin('teacher')} style={{ backgroundColor: '#8b5cf6', color: 'white', padding: '10px 16px', borderRadius: '8px', border: 'none', fontSize: '13px', fontWeight: '600' }}>Demo Teacher</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;