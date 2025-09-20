import React from 'react';

function TeacherPanel(props) {
  // Guard: ensure teacherAuth is present in localStorage
  let isAuth = false;
  try {
    isAuth = localStorage.getItem('teacherAuth') === 'true';
  } catch (e) {
    isAuth = false;
  }

  if (!isAuth) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">
          {props.currentLanguage === 'punjabi' ? 'ਪਹੁੰਚ ਰੱਦ' : 'Access Denied'}
        </h2>
        <p className="mb-4">
          {props.currentLanguage === 'punjabi'
            ? 'ਤੁਹਾਡੇ ਕੋਲ ਅਧਿਆਪਕ ਪੈਨਲ ਦੇਖਣ ਦੀ ਆਗਿਆ ਨਹੀਂ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਲੌਗਿਨ ਕਰੋ।'
            : 'You do not have permission to view the Teacher Panel. Please login.'}
        </p>
        {typeof props.setCurrentView === 'function' ? (
          <button
            onClick={() => props.setCurrentView('teacher-login' || 'dashboard')}
            className="px-3 py-1 rounded bg-blue-600 text-white"
          >
            {props.currentLanguage === 'punjabi' ? 'ਲੌਗਿਨ ਪੇਜ' : 'Go to Login'}
          </button>
        ) : (
          <div className="text-sm text-gray-500">
            {props.currentLanguage === 'punjabi' ? 'ਲੌਗਿਨ ਕਰਨ ਲਈ ਸਿਰਲੇਖ ' : 'Use the Teacher Login in the top nav to authenticate.'}
          </div>
        )}
      </div>
    );
  }

  const activities = [
    {
      student: 'Raj Singh',
      action: 'completed',
      lesson: props.currentLanguage === 'punjabi' ? 'ਕੰਪਿਊਟਰ ਦਾ ਪਰਿਚਯ' : 'Introduction to Computers'
    },
    {
      student: 'Preet Kaur',
      action: 'started',
      lesson: props.currentLanguage === 'punjabi' ? 'ਇੰਟਰਨੈੱਟ ਦੀ ਸੁਰੱਖਿਆ' : 'Internet Safety'
    },
    {
      student: 'Aman Preet',
      action: 'completed',
      lesson: props.currentLanguage === 'punjabi' ? 'ਅੰਗਰੇਜ਼ੀ ਅੱਖਰ' : 'English Alphabet'
    }
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">
        {props.currentLanguage === 'punjabi' ? 'ਅਧਿਆਪਕ ਪੈਨਲ' : 'Teacher Dashboard'}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4">
            <span style={{ fontSize: '24px' }}>👥</span>
            <h3 className="font-semibold">
              {props.currentLanguage === 'punjabi' ? 'ਵਿਦਿਆਰਥੀ ਦੀ ਪ੍ਰਗਤੀ' : 'Student Progress'}
            </h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>{props.currentLanguage === 'punjabi' ? 'ਕੁੱਲ ਵਿਦਿਆਰਥੀ:' : 'Total Students:'}</span>
              <span className="font-semibold">45</span>
            </div>
            <div className="flex justify-between">
              <span>{props.currentLanguage === 'punjabi' ? 'ਸਰਗਰਮ ਅੱਜ:' : 'Active Today:'}</span>
              <span className="font-semibold text-green-600">23</span>
            </div>
            <div className="flex justify-between">
              <span>{props.currentLanguage === 'punjabi' ? 'ਔਸਤ ਪ੍ਰਗਤੀ:' : 'Avg Progress:'}</span>
              <span className="font-semibold">67%</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-4">
            <span style={{ fontSize: '24px' }}>📊</span>
            <h3 className="font-semibold">
              {props.currentLanguage === 'punjabi' ? 'ਕਲਾਸ ਪ੍ਰਦਰਸ਼ਨ' : 'Class Performance'}
            </h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>{props.currentLanguage === 'punjabi' ? 'ਗਣਿਤ:' : 'Mathematics:'}</span>
              <span className="font-semibold text-blue-600">78%</span>
            </div>
            <div className="flex justify-between">
              <span>{props.currentLanguage === 'punjabi' ? 'ਭਾਸ਼ਾ:' : 'Language:'}</span>
              <span className="font-semibold text-blue-600">82%</span>
            </div>
            <div className="flex justify-between">
              <span>{props.currentLanguage === 'punjabi' ? 'ਡਿਜੀਟਲ:' : 'Digital:'}</span>
              <span className="font-semibold text-blue-600">65%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h3 className="font-semibold mb-4">
          {props.currentLanguage === 'punjabi' ? 'ਤਾਜ਼ਾ ਗਤੀਵਿਧੀ' : 'Recent Activity'}
        </h3>
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
              <div className="flex items-center gap-3">
                <span style={{ fontSize: '20px' }}>👤</span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-800">{activity.student}</span>
                    <span className="text-gray-600">
                      {activity.action === 'completed' ?
                        (props.currentLanguage === 'punjabi' ? 'ਨੇ ਪੂਰਾ ਕੀਤਾ' : 'completed') :
                        (props.currentLanguage === 'punjabi' ? 'ਨੇ ਸ਼ੁਰੂ ਕੀਤਾ' : 'started')
                      }
                    </span>
                  </div>
                  <div className="text-blue-600 font-medium text-sm">
                    {activity.lesson}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    2 hours ago
                  </div>
                </div>
              </div>
              <div
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{
                  backgroundColor: activity.action === 'completed' ? '#dcfce7' : '#fef3c7',
                  color: activity.action === 'completed' ? '#166534' : '#92400e'
                }}
              >
                {activity.action === 'completed' ?
                  (props.currentLanguage === 'punjabi' ? 'ਪੂਰਾ' : 'Done') :
                  (props.currentLanguage === 'punjabi' ? 'ਜਾਰੀ' : 'In Progress')
                }
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TeacherPanel;