import React from 'react';

function LessonDetail(props) {
  if (!props.selectedLesson) return null;

  const getCompleteButtonClass = () => {
    return props.completedLessons.includes(props.selectedLesson.id) 
      ? 'px-6 py-3 rounded-lg bg-gray-400 cursor-not-allowed text-white'
      : 'px-6 py-3 rounded-lg bg-green-600 hover:bg-green-700 text-white';
  };

  return (
    <div className="p-6">
      <div style={{maxWidth: '800px', margin: '0 auto'}}>
        <button 
          onClick={() => props.setCurrentView('lessons')}
          className="mb-4 text-blue-600 hover:text-blue-800"
        >
          ← {props.currentLanguage === 'punjabi' ? 'ਵਾਪਸ' : 'Back'}
        </button>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="mb-6">
            <h1 className="text-2xl font-bold mb-2">{props.selectedLesson.title}</h1>
            <p className="text-gray-600 mb-4">{props.selectedLesson.description}</p>
            <div className="flex gap-2">
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm">
                {props.selectedLesson.category}
              </span>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm">
                {props.selectedLesson.level}
              </span>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-sm">
                {props.selectedLesson.duration}
              </span>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-8 text-center mb-6">
            <div style={{fontSize: '64px', marginBottom: '16px'}}>▶</div>
            <p className="text-gray-600 mb-4">
              {props.currentLanguage === 'punjabi' ? 
                'ਇਹ ਸਬਕ ਦੀ ਸਮੱਗਰੀ ਇੱਥੇ ਦਿਖਾਈ ਜਾਵੇਗੀ' : 
                'Lesson content would be displayed here'}
            </p>
            <p className="text-sm text-gray-500">
              {props.currentLanguage === 'punjabi' ? 
                'ਵੀਡੀਓ, ਇੰਟਰੈਕਟਿਵ ਕਵਾਇਦਾਂ, ਅਤੇ ਪ੍ਰਸ਼ਨ' : 
                'Videos, interactive exercises, and quizzes'}
            </p>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => props.markLessonComplete(props.selectedLesson.id)}
              className={getCompleteButtonClass()}
              disabled={props.completedLessons.includes(props.selectedLesson.id)}
            >
              {props.completedLessons.includes(props.selectedLesson.id) ? 
                (props.currentLanguage === 'punjabi' ? 'ਪੂਰਾ ਹੋਇਆ' : 'Completed') :
                (props.currentLanguage === 'punjabi' ? 'ਪੂਰਾ ਕਰੋ' : 'Mark Complete')
              }
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              📥 {props.currentLanguage === 'punjabi' ? 'ਡਾਊਨਲੋਡ ਕਰੋ' : 'Download'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LessonDetail;