import React from 'react';

function Dashboard(props) {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">
          {props.currentLanguage === 'punjabi' ? 'ਸੁਆਗਤ ਹੈ!' : 'Welcome!'}
        </h2>
        <p className="text-gray-600">
          {props.currentLanguage === 'punjabi' ? 
            'ਅੱਜ ਤੁਸੀਂ ਕੀ ਸਿੱਖਣਾ ਚਾਹੁੰਦੇ ਹੋ?' : 
            'What would you like to learn today?'}
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-green-100 p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <span style={{fontSize: '24px'}}>✅</span>
            <div>
              <p className="text-2xl font-bold text-green-600">{props.studentProgress?.completed || 0}</p>
              <p className="text-sm text-gray-600">
                {props.currentLanguage === 'punjabi' ? 'ਪੂਰੇ ਕੀਤੇ' : 'Completed'}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-yellow-100 p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <span style={{fontSize: '24px'}}>▶</span>
            <div>
              <p className="text-2xl font-bold text-yellow-600">{props.studentProgress?.inProgress || 0}</p>
              <p className="text-sm text-gray-600">
                {props.currentLanguage === 'punjabi' ? 'ਜਾਰੀ' : 'In Progress'}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-blue-100 p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <span style={{fontSize: '24px'}}>📚</span>
            <div>
              <p className="text-2xl font-bold text-blue-600">{props.studentProgress?.totalLessons || 0}</p>
              <p className="text-sm text-gray-600">
                {props.currentLanguage === 'punjabi' ? 'ਕੁੱਲ ਸਬਕ' : 'Total Lessons'}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-purple-100 p-4 rounded-lg">
          <div className="flex items-center gap-2">
            <span style={{fontSize: '24px'}}>🏆</span>
            <div>
              <p className="text-2xl font-bold text-purple-600">{props.studentProgress?.certificates || 0}</p>
              <p className="text-sm text-gray-600">
                {props.currentLanguage === 'punjabi' ? 'ਸਰਟੀਫਿਕੇਟ' : 'Certificates'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Section */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h3 className="text-xl font-semibold mb-4">
          {props.currentLanguage === 'punjabi' ? 'ਤੁਰੰਤ ਕਾਰਵਾਈਆਂ' : 'Quick Actions'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={() => {
              if (props.setCurrentView) props.setCurrentView('new-lesson');
            }}
            className="flex items-center gap-2 p-4 bg-white border-2 border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
          >
            <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
              <span style={{fontSize: '18px'}}>➕</span>
            </div>
            <div className="text-left flex-1">
              <div className="font-semibold">
                {props.currentLanguage === 'punjabi' ? 'ਨਵਾਂ ਸਬਕ ਸ਼ੁਰੂ ਕਰੋ' : 'Start New Lesson'}
              </div>
            </div>
          </button>

          <button 
            onClick={() => {
              if (props.setCurrentView) props.setCurrentView('student-management');
            }}
            className="flex items-center gap-2 p-4 bg-white border-2 border-green-200 text-green-600 rounded-lg hover:bg-green-50 transition-colors"
          >
            <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
              <span style={{fontSize: '18px'}}>👥</span>
            </div>
            <div className="text-left flex-1">
              <div className="font-semibold">
                {props.currentLanguage === 'punjabi' ? 'ਵਿਦਿਆਰਥੀ ਪ੍ਰਬੰਧਨ' : 'Student Management'}
              </div>
            </div>
          </button>

          <button 
            onClick={() => {
              if (props.setCurrentView) props.setCurrentView('view-progress');
            }}
            className="flex items-center gap-2 p-4 bg-white border-2 border-orange-200 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors"
          >
            <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
              <span style={{fontSize: '18px'}}>📊</span>
            </div>
            <div className="text-left flex-1">
              <div className="font-semibold">
                {props.currentLanguage === 'punjabi' ? 'ਤਰੱਕੀ ਵੇਖੋ' : 'View Progress'}
              </div>
            </div>
          </button>

          <button 
            onClick={() => {
              if (props.setCurrentView) props.setCurrentView('offline-downloads');
            }}
            className="flex items-center gap-2 p-4 bg-white border-2 border-purple-200 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors"
          >
            <div className="flex-shrink-0 w-5 h-5 flex items-center justify-center">
              <span style={{fontSize: '18px'}}>⬇</span>
            </div>
            <div className="text-left flex-1">
              <div className="font-semibold">
                {props.currentLanguage === 'punjabi' ? 'ਆਫਲਾਈਨ ਡਾਊਨਲੋਡ' : 'Offline Downloads'}
              </div>
            </div>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-semibold mb-4">
          {props.currentLanguage === 'punjabi' ? 'ਅੱਜ ਦੇ ਸਬਕ' : "Today's Lessons"}
        </h3>
        <div className="space-y-3">
          {(props.lessons || []).slice(0, 3).map((lesson, index) => (
            <div key={lesson.id || index} className="flex items-center justify-between p-3 border rounded">
              <div>
                <h4 className="font-medium">{lesson.title}</h4>
                <p className="text-sm text-gray-600">{lesson.description}</p>
                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                  {lesson.category}
                </span>
              </div>
              <button 
                onClick={() => {
                  if (props.setSelectedLesson) props.setSelectedLesson(lesson);
                  if (props.setCurrentView) props.setCurrentView('lesson-detail');
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                {props.currentLanguage === 'punjabi' ? 'ਸ਼ੁਰੂ ਕਰੋ' : 'Start'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;