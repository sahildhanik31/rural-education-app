import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Lessons from './components/Lessons';
import LessonDetail from './components/LessonDetail';
import TeacherPanel from './components/TeacherPanel';
import LoginPage from './components/LoginPage';
import OfflineDownloads from './components/OfflineDownloads'; // Add this import
import { getLessons } from './data/lessonsData';

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [userRole, setUserRole] = useState('student');
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [currentLanguage, setCurrentLanguage] = useState('english');

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const lessons = getLessons(currentLanguage);

  const studentProgress = {
    totalLessons: lessons.length,
    completed: completedLessons.length,
    inProgress: 1,
    certificates: Math.floor(completedLessons.length / 2)
  };

  const markLessonComplete = (lessonId) => {
    if (!completedLessons.includes(lessonId)) {
      setCompletedLessons([...completedLessons, lessonId]);
    }
  };

  const handleLogin = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentView('dashboard');
    setUserRole('student');
    setCompletedLessons([]);
    setSelectedLesson(null);
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Show main app if logged in
  return (
    <div className="min-h-screen bg-gray-100">
      <Navigation 
        currentView={currentView}
        setCurrentView={setCurrentView}
        currentLanguage={currentLanguage}
        setCurrentLanguage={setCurrentLanguage}
        userRole={userRole}
        setUserRole={setUserRole}
        isOnline={isOnline}
        onLogout={handleLogout}
      />
      
      <main>
        {currentView === 'dashboard' && (
          <Dashboard 
            currentLanguage={currentLanguage}
            studentProgress={studentProgress}
            lessons={lessons}
            setSelectedLesson={setSelectedLesson}
            setCurrentView={setCurrentView}
          />
        )}

        {currentView === 'lessons' && (
          <Lessons 
            currentLanguage={currentLanguage}
            lessons={lessons}
            completedLessons={completedLessons}
            setSelectedLesson={setSelectedLesson}
            setCurrentView={setCurrentView}
          />
        )}

        {currentView === 'lesson-detail' && (
          <LessonDetail 
            selectedLesson={selectedLesson}
            currentLanguage={currentLanguage}
            completedLessons={completedLessons}
            markLessonComplete={markLessonComplete}
            setCurrentView={setCurrentView}
          />
        )}

        {currentView === 'teacher' && (
          <TeacherPanel 
            currentLanguage={currentLanguage}
          />
        )}

        {/* Add the OfflineDownloads view */}
        {currentView === 'offline-downloads' && (
          <OfflineDownloads 
            currentLanguage={currentLanguage}
            setCurrentView={setCurrentView}
          />
        )}

        {/* Add other views that might be accessed from Quick Actions */}
        {currentView === 'new-lesson' && (
          <Lessons 
            currentLanguage={currentLanguage}
            lessons={lessons}
            completedLessons={completedLessons}
            setSelectedLesson={setSelectedLesson}
            setCurrentView={setCurrentView}
          />
        )}

        {currentView === 'student-management' && userRole === 'teacher' && (
          <TeacherPanel 
            currentLanguage={currentLanguage}
          />
        )}

        {currentView === 'view-progress' && (
          <Dashboard 
            currentLanguage={currentLanguage}
            studentProgress={studentProgress}
            lessons={lessons}
            setSelectedLesson={setSelectedLesson}
            setCurrentView={setCurrentView}
          />
        )}
      </main>
      
      {!isOnline && (
        <div className="fixed bottom-4 right-4 bg-red-500 text-white px-4 py-2 rounded-lg shadow">
          📵 {currentLanguage === 'punjabi' ? 'ਔਫਲਾਈਨ ਮੋਡ' : 'Offline Mode'}
        </div>
      )}
    </div>
  );
};

export default App;