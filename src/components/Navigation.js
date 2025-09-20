import React, { useEffect, useState } from 'react';
import TeacherLoginModal from './TeacherLoginModal'; // Import the separate component

function Navigation(props) {
  const [isTeacherAuth, setIsTeacherAuth] = useState(() => {
    try { return localStorage.getItem('teacherAuth') === 'true'; }
    catch (e) { return false; }
  });

  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    // sync auth with storage (if changed elsewhere)
    const onStorage = () => setIsTeacherAuth(localStorage.getItem('teacherAuth') === 'true');
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const getDashboardClass = () =>
    props.currentView === 'dashboard' 
      ? 'px-4 py-2 rounded-lg bg-blue-800 text-white font-semibold shadow-md transform scale-105' 
      : 'px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200 hover:shadow-md hover:transform hover:scale-105';

  const getLessonsClass = () =>
    props.currentView === 'lessons' 
      ? 'px-4 py-2 rounded-lg bg-blue-800 text-white font-semibold shadow-md transform scale-105' 
      : 'px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200 hover:shadow-md hover:transform hover:scale-105';

  const getOfflineClass = () =>
    props.currentView === 'offline-downloads' 
      ? 'px-4 py-2 rounded-lg bg-blue-800 text-white font-semibold shadow-md transform scale-105' 
      : 'px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200 hover:shadow-md hover:transform hover:scale-105';

  const getTeacherClass = () =>
    props.currentView === 'teacher' 
      ? 'px-4 py-2 rounded-lg bg-blue-800 text-white font-semibold shadow-md transform scale-105' 
      : 'px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200 hover:shadow-md hover:transform hover:scale-105';

  const handleTeacherClick = () => {
    if (isTeacherAuth) {
      props.setCurrentView('teacher');
    } else {
      setShowLoginModal(true);
    }
  };

  const handleRoleSelect = (value) => {
    if (value === 'teacher') {
      if (isTeacherAuth) {
        props.setUserRole('teacher');
      } else {
        setShowLoginModal(true);
      }
    } else {
      try { localStorage.removeItem('teacherAuth'); } catch (e) {}
      setIsTeacherAuth(false);
      props.setUserRole(value);
    }
  };

  const handleLoginSuccess = () => {
    setIsTeacherAuth(true);
    props.setUserRole('teacher');
    props.setCurrentView('teacher');
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    try { localStorage.removeItem('teacherAuth'); } catch (e) {}
    setIsTeacherAuth(false);
    if (typeof props.onLogout === 'function') props.onLogout();
  };

  return (
    <>
      <div className="bg-blue-600 text-white p-6 shadow-lg" style={{
        background: 'linear-gradient(135deg, #3b82f6 0%, #6366f1 50%, #8b5cf6 100%)'
      }}>
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div style={{
                width: 50, 
                height: 50, 
                backgroundColor: '#ffffff', 
                borderRadius: '12px',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                flexShrink: 0,
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
              }}>
                <span style={{ fontSize: 24 }}>📚</span>
              </div>
              {props.isOnline && (
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
              )}
            </div>
            <div>
              <h1 className="text-3xl font-bold leading-tight">
                {props.currentLanguage === 'punjabi' ? 'ਡਿਜੀਟਲ ਸਿੱਖਿਆ' : 'DigitalShiksha'}
              </h1>
              <p className="text-blue-100 leading-tight font-medium">
                {props.currentLanguage === 'punjabi' ? 'ਡਿਜੀਟਲ ਸਿੱਖਣ ਪਲੇਟਫਾਰਮ' : 'Digital Learning Platform'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Online Status */}
            <div className="flex items-center gap-2 bg-black bg-opacity-20 rounded-lg px-3 py-2">
              <div 
                className="w-2 h-2 rounded-full" 
                style={{ backgroundColor: props.isOnline ? '#10b981' : '#ef4444' }}
              ></div>
              <span className="text-sm font-medium">
                {props.isOnline ? (props.currentLanguage === 'punjabi' ? 'ਔਨਲਾਈਨ' : 'Online') :
                  (props.currentLanguage === 'punjabi' ? 'ਔਫਲਾਈਨ' : 'Offline')}
              </span>
            </div>

            {/* Language Selector */}
            <select
              value={props.currentLanguage}
              onChange={(e) => props.setCurrentLanguage(e.target.value)}
              className="bg-blue-500 text-white border border-blue-400 rounded-lg px-3 py-2 cursor-pointer hover:bg-blue-400 transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            >
              <option value="punjabi">ਪੰਜਾਬੀ</option>
              <option value="english">English</option>
            </select>

            {/* Role Selector */}
            <select
              value={props.userRole}
              onChange={(e) => handleRoleSelect(e.target.value)}
              className="bg-blue-500 text-white border border-blue-400 rounded-lg px-3 py-2 cursor-pointer hover:bg-blue-400 transition-colors duration-200 font-medium focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            >
              <option value="student">{props.currentLanguage === 'punjabi' ? 'ਵਿਦਿਆਰਥੀ' : 'Student'}</option>
              <option value="teacher">{props.currentLanguage === 'punjabi' ? 'ਅਧਿਆਪਕ' : 'Teacher'}</option>
            </select>

            {/* Logout Button */}
            <button 
              onClick={handleLogout} 
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all duration-200 hover:transform hover:scale-105"
            >
              {props.currentLanguage === 'punjabi' ? 'ਲਾਗਆਉਟ' : 'Logout'}
            </button>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-3 flex-wrap">
          <button 
            onClick={() => props.setCurrentView('dashboard')} 
            className={getDashboardClass()}
          >
            🏠 {props.currentLanguage === 'punjabi' ? 'ਮੁੱਖ ਪੰਨਾ' : 'Dashboard'}
          </button>
          
          <button 
            onClick={() => props.setCurrentView('lessons')} 
            className={getLessonsClass()}
          >
            📖 {props.currentLanguage === 'punjabi' ? 'ਸਬਕ' : 'Lessons'}
          </button>

          <button 
            onClick={() => props.setCurrentView('offline-downloads')} 
            className={getOfflineClass()}
          >
            ⬇ {props.currentLanguage === 'punjabi' ? 'ਆਫਲਾਈਨ' : 'Offline'}
          </button>

          {props.userRole === 'teacher' && (
            <button 
              onClick={handleTeacherClick} 
              className={getTeacherClass()}
            >
              👨‍🏫 {props.currentLanguage === 'punjabi' ? 'ਅਧਿਆਪਕ ਪੈਨਲ' : 'Teacher Panel'}
            </button>
          )}
        </div>
      </div>

      {/* Separate Teacher Login Modal - Guaranteed to be centered */}
      <TeacherLoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLoginSuccess={handleLoginSuccess}
        currentLanguage={props.currentLanguage}
      />
    </>
  );
}

export default Navigation;